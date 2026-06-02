import { useEffect } from 'react';

const TypingArea = ({
  originalText,
  typedText,
  onTyping,
  onKeyDown,
  inputRef,
  testStarted,
  timeRemaining,
}) => {
  useEffect(() => {
    inputRef.current?.focus();
  }, [originalText, inputRef]);

  // Render text with character-by-character highlighting
  const renderText = () => {
    return originalText.split('').map((char, idx) => {
      let className = 'relative';
      
      if (idx < typedText.length) {
        if (typedText[idx] === char) {
          className += ' text-green-600 dark:text-green-400 font-semibold';
        } else {
          className += ' text-red-600 dark:text-red-400 font-semibold bg-red-100 dark:bg-red-900 bg-opacity-30';
        }
      } else if (idx === typedText.length) {
        // Current character with cursor
        className += ' text-gray-900 dark:text-gray-100 bg-blue-400 dark:bg-blue-600 animate-cursor-blink px-0.5';
      } else {
        className += ' text-gray-600 dark:text-gray-400';
      }

      return (
        <span key={idx} className={className}>
          {char === ' ' ? '·' : char}
        </span>
      );
    });
  };

  // Characters not in the original text
  const extraCharacters = typedText.length > originalText.length 
    ? typedText.slice(originalText.length).split('')
    : [];

  return (
    <div className="glass rounded-2xl p-8 md:p-10 space-y-6 animate-slide-up">
      {/* Instructions */}
      {!testStarted && typedText.length === 0 && (
        <div className="text-center space-y-2 animate-fade-in">
          <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold">
            👉 Start typing to begin the test
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Green = correct, Red = incorrect, Blue = current position
          </p>
        </div>
      )}

      {/* Main Text Display */}
      <div className="relative">
        <div className="min-h-40 md:min-h-32 text-xl md:text-2xl leading-relaxed text-center md:text-left font-mono space-y-4 p-4 rounded-xl bg-black bg-opacity-5 dark:bg-white dark:bg-opacity-5">
          <div className="break-words whitespace-pre-wrap">
            {renderText()}
            {/* Extra typed characters */}
            {extraCharacters.length > 0 && (
              <div className="inline">
                {extraCharacters.map((char, idx) => (
                  <span
                    key={`extra-${idx}`}
                    className="text-red-600 dark:text-red-400 font-semibold bg-red-100 dark:bg-red-900 bg-opacity-30 px-0.5"
                  >
                    {char}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="text"
        value={typedText}
        onChange={onTyping}
        onKeyDown={onKeyDown}
        placeholder="Click here and start typing..."
        disabled={timeRemaining === 0}
        className="absolute opacity-0 pointer-events-none"
        autoFocus
        autoComplete="off"
        spellCheck="false"
      />

      {/* Visible Input Area */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="cursor-text glass-sm rounded-xl p-4 min-h-12 flex items-center hover:bg-opacity-60 dark:hover:bg-opacity-60 transition-all"
      >
        <span className="text-gray-500 dark:text-gray-500 text-sm">
          {typedText.length === 0 ? 'Click here to start typing...' : ''}
        </span>
      </div>

      {/* Test Status */}
      <div className="flex justify-between items-center text-sm">
        <div className="flex gap-4 text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-1">
            {typedText.length > 0 ? '✓' : '○'} {typedText.length} / {originalText.length} characters
          </span>
        </div>
        {testStarted && (
          <span className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold animate-pulse">
            <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
            Test in progress...
          </span>
        )}
      </div>
    </div>
  );
};

export default TypingArea;
