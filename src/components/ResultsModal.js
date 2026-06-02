
const ResultsModal = ({ stats, timeLimit, difficulty, onReset, onClose }) => {
  const getPerformanceLevel = (wpm) => {
    if (wpm >= 80) return { level: 'Outstanding', color: 'text-green-600 dark:text-green-400', emoji: '🌟' };
    if (wpm >= 60) return { level: 'Excellent', color: 'text-blue-600 dark:text-blue-400', emoji: '⭐' };
    if (wpm >= 40) return { level: 'Good', color: 'text-purple-600 dark:text-purple-400', emoji: '👍' };
    if (wpm >= 20) return { level: 'Fair', color: 'text-yellow-600 dark:text-yellow-400', emoji: '📈' };
    return { level: 'Keep Practicing', color: 'text-orange-600 dark:text-orange-400', emoji: '💪' };
  };

  // Generate 3-5 personalized tips based on performance
  const generateTips = () => {
    const tips = [];
    
    // Tip 1: Based on accuracy
    if (stats.accuracy < 90) {
      tips.push({
        icon: '🎯',
        title: 'Focus on Accuracy',
        text: `Your accuracy is ${stats.accuracy.toFixed(1)}%. Slow down and focus on typing correctly. Speed will naturally increase as accuracy improves.`
      });
    } else {
      tips.push({
        icon: '✨',
        title: 'Excellent Accuracy',
        text: `Your accuracy of ${stats.accuracy.toFixed(1)}% is impressive! Now focus on increasing your WPM by practicing regularly.`
      });
    }

    // Tip 2: Based on WPM
    if (stats.wpm < 40) {
      tips.push({
        icon: '⚡',
        title: 'Increase Your Speed',
        text: `Your WPM is ${Math.round(stats.wpm)}. With consistent practice, you can double your typing speed within weeks.`
      });
    } else if (stats.wpm < 60) {
      tips.push({
        icon: '🚀',
        title: 'Build Momentum',
        text: `You're at ${Math.round(stats.wpm)} WPM! Try the Hard difficulty to challenge yourself and increase your speed further.`
      });
    } else {
      tips.push({
        icon: '🏆',
        title: 'You\'re Fast!',
        text: `Impressive ${Math.round(stats.wpm)} WPM! Challenge yourself with longer sessions or harder content to keep improving.`
      });
    }

    // Tip 3: Based on mistakes
    if (stats.wrongChars > 5) {
      tips.push({
        icon: '👁️',
        title: 'Reduce Typing Errors',
        text: `You made ${stats.wrongChars} mistakes. Practice touch typing to reduce errors and improve muscle memory.`
      });
    } else if (stats.wrongChars > 0) {
      tips.push({
        icon: '💯',
        title: 'Nearly Perfect',
        text: `Only ${stats.wrongChars} mistake(s)! You're on the right track. Consistency is key to maintaining this performance.`
      });
    } else {
      tips.push({
        icon: '⭐',
        title: 'Perfect Score',
        text: `Zero mistakes! You have excellent precision. Try longer sessions or harder difficulty to challenge yourself further.`
      });
    }

    // Tip 4: Difficulty-based advice
    if (difficulty === 'easy') {
      tips.push({
        icon: '📚',
        title: 'Level Up Your Challenge',
        text: 'You\'ve mastered the Easy level. Progress to Medium or Hard difficulty to enhance your skills and speed.'
      });
    } else if (difficulty === 'medium') {
      tips.push({
        icon: '🎪',
        title: 'Challenge Yourself',
        text: 'Medium difficulty is a great balance. Try Hard difficulty to push your limits and discover your true potential.'
      });
    } else {
      tips.push({
        icon: '💪',
        title: 'Master the Challenge',
        text: 'You\'re taking on Hard difficulty! Consistency with challenging content builds lasting typing skills.'
      });
    }

    // Tip 5: Time-based advice
    if (timeLimit === 15) {
      tips.push({
        icon: '⏱️',
        title: 'Try Longer Sessions',
        text: 'Push yourself with 30s or 60s tests to build endurance and discover your sustained typing speed.'
      });
    } else if (timeLimit === 60 || timeLimit === 120) {
      tips.push({
        icon: '🔥',
        title: 'Maintain Consistency',
        text: 'Regular daily practice is more effective than occasional long sessions. Try to practice at least 15 minutes daily.'
      });
    }

    return tips;
  };

  const performance = getPerformanceLevel(stats.wpm);
  const tips = generateTips();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      {/* Modal Container with Flexbox for proper scrolling */}
      <div className="glass rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col transform scale-100 hover:scale-[1.02] transition-transform duration-300 animate-slide-up overflow-hidden">
        
        {/* Fixed Header Section */}
        <div className="flex-shrink-0 px-8 md:px-12 pt-8 md:pt-12 pb-6 md:pb-8 border-b border-white border-opacity-10 dark:border-gray-700">
          <div className="text-center space-y-3">
            <div className="text-6xl">{performance.emoji}</div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Test Completed!
            </h2>
            <p className={`text-2xl font-bold ${performance.color}`}>
              {performance.level}
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Difficulty: <span className="font-semibold capitalize">{difficulty}</span> | 
              Time: <span className="font-semibold">{timeLimit}s</span>
            </p>
          </div>
        </div>

        {/* Scrollable Content Section */}
        <div className="flex-1 overflow-y-auto px-8 md:px-12 py-6 md:py-8 space-y-8">
          {/* Main Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* WPM */}
            <div className="glass-sm rounded-2xl p-6 text-center space-y-2 hover:scale-110 transition-transform">
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {Math.round(stats.wpm)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">WPM</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">Words/Min</p>
            </div>

            {/* CPM */}
            <div className="glass-sm rounded-2xl p-6 text-center space-y-2 hover:scale-110 transition-transform">
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {Math.round(stats.cpm)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">CPM</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">Chars/Min</p>
            </div>

            {/* Accuracy */}
            <div className="glass-sm rounded-2xl p-6 text-center space-y-2 hover:scale-110 transition-transform">
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {stats.accuracy.toFixed(1)}%
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Accuracy</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">Correct Rate</p>
            </div>

            {/* Mistakes */}
            <div className="glass-sm rounded-2xl p-6 text-center space-y-2 hover:scale-110 transition-transform">
              <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                {stats.wrongChars}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Mistakes</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">Errors</p>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="space-y-3 bg-black bg-opacity-10 dark:bg-white dark:bg-opacity-5 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Detailed Statistics</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Characters Typed:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{stats.totalChars}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Correct Characters:</span>
                <span className="font-semibold text-green-600 dark:text-green-400">{stats.correctChars}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Words Typed:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{stats.totalWords}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Correct Words:</span>
                <span className="font-semibold text-green-600 dark:text-green-400">{stats.correctWords}</span>
              </div>
            </div>

            {/* Performance Graph */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>Accuracy</span>
                <span>{stats.accuracy.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    stats.accuracy >= 95 ? 'bg-green-500' :
                    stats.accuracy >= 85 ? 'bg-blue-500' :
                    stats.accuracy >= 70 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${stats.accuracy}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="space-y-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:from-opacity-20 dark:to-purple-900 dark:to-opacity-20 rounded-xl p-6 border border-blue-200 dark:border-blue-800 dark:border-opacity-30">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💡</span>
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300">Tips to Improve</h3>
            </div>
            
            <div className="space-y-3">
              {tips.map((tip, idx) => (
                <div key={idx} className="glass-sm rounded-lg p-4 hover:scale-102 transition-transform">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl min-w-fit">{tip.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 dark:text-gray-100 mb-1">
                        {tip.title}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {tip.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Footer Section */}
        <div className="flex-shrink-0 px-8 md:px-12 py-6 md:py-8 border-t border-white border-opacity-10 dark:border-gray-700">
          <div className="flex gap-4 flex-col md:flex-row">
            <button
              onClick={onReset}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              🔄 Try Again
            </button>
            <button
              onClick={onClose}
              className="flex-1 glass text-gray-700 dark:text-gray-200 hover:bg-opacity-50 dark:hover:bg-opacity-50 font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsModal;
