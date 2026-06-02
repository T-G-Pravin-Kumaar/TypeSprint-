import { useEffect, useRef, useState } from 'react';
import './App.css';
import Header from './components/Header';
import ResultsModal from './components/ResultsModal';
import Settings from './components/Settings';
import Stats from './components/Stats';
import TypingArea from './components/TypingArea';
import { calculateStats, getRandomParagraph } from './utils';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [timeLimit, setTimeLimit] = useState(60);
  const [difficulty, setDifficulty] = useState('medium');
  const [testStarted, setTestStarted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [originalText, setOriginalText] = useState(getRandomParagraph(difficulty));
  const [typedText, setTypedText] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [stats, setStats] = useState(null);
  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const startTimeRef = useRef(null);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    updateDarkMode(savedDarkMode);
  }, []);

  // Update dark mode
  const updateDarkMode = (isDark) => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDark);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    updateDarkMode(newDarkMode);
  };

  // Handle timer with reliable background updates
  useEffect(() => {
    if (testStarted && timeElapsed < timeLimit) {
      // Set start time on first run
      if (startTimeRef.current === null) {
        startTimeRef.current = Date.now() - (timeElapsed * 1000);
      }

      const currentTypedText = typedText;
      const currentOriginalText = originalText;
      const currentTimeLimit = timeLimit;

      timerRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        
        if (elapsed >= currentTimeLimit) {
          clearInterval(timerRef.current);
          setTestStarted(false);
          const finalStats = calculateStats(currentTypedText, currentOriginalText, currentTimeLimit);
          setStats(finalStats);
          setShowResults(true);
        } else {
          setTimeElapsed(elapsed);
        }
      }, 100); // Check more frequently for accuracy
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testStarted, timeLimit]);

  const handleStartTest = (e) => {
    if (!testStarted && e.key) {
      setTestStarted(true);
    }
  };

  const handleTyping = (e) => {
    const newText = e.target.value;
    setTypedText(newText);

    if (!testStarted && newText.length > 0) {
      setTestStarted(true);
    }
  };

  const resetTest = () => {
    clearInterval(timerRef.current);
    setTestStarted(false);
    setTimeElapsed(0);
    setTypedText('');
    setShowResults(false);
    setStats(null);
    setOriginalText(getRandomParagraph(difficulty));
    startTimeRef.current = null;
    inputRef.current?.focus();
  };

  const handleDifficultyChange = (newDifficulty) => {
    if (!testStarted) {
      setDifficulty(newDifficulty);
      setOriginalText(getRandomParagraph(newDifficulty));
      resetTest();
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-purple-950 dark:to-gray-900 transition-colors">
        <Header darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />

        <main className="container mx-auto px-4 py-8 md:py-12">
          {/* Main Content */}
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Settings Section */}
            <Settings
              timeLimit={timeLimit}
              difficulty={difficulty}
              onTimeChange={setTimeLimit}
              onDifficultyChange={handleDifficultyChange}
              testStarted={testStarted}
            />

            {/* Stats Section */}
            <Stats
              timeElapsed={timeElapsed}
              timeLimit={timeLimit}
              typedText={typedText}
              originalText={originalText}
            />

            {/* Typing Area */}
            <TypingArea
              originalText={originalText}
              typedText={typedText}
              onTyping={handleTyping}
              onKeyDown={handleStartTest}
              inputRef={inputRef}
              testStarted={testStarted}
              timeRemaining={timeLimit - timeElapsed}
            />

            {/* Reset Button */}
            {!testStarted && typedText.length > 0 && (
              <div className="flex justify-center">
                <button
                  onClick={resetTest}
                  className="glass px-8 py-3 rounded-lg font-semibold text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transform hover:scale-105 transition-all duration-200"
                >
                  Reset Test
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Results Modal */}
        {showResults && stats && (
          <ResultsModal
            stats={stats}
            timeLimit={timeLimit}
            difficulty={difficulty}
            onReset={resetTest}
            onClose={() => setShowResults(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
