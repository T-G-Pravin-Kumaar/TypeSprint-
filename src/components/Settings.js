
const Settings = ({ timeLimit, difficulty, onTimeChange, onDifficultyChange, testStarted }) => {
  const timeLimits = [15, 30, 60, 120];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  return (
    <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
      {/* Time Limit Selection */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <span className="text-xl">⏱️</span> Time Limit
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {timeLimits.map(time => (
            <button
              key={time}
              onClick={() => onTimeChange(time)}
              disabled={testStarted}
              className={`py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                timeLimit === time
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'glass text-gray-700 dark:text-gray-300 hover:bg-opacity-50'
              } ${testStarted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {time}s
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Selection */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <span className="text-xl">📚</span> Difficulty
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {difficulties.map(diff => (
            <button
              key={diff}
              onClick={() => onDifficultyChange(diff.toLowerCase())}
              disabled={testStarted}
              className={`py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                difficulty === diff.toLowerCase()
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                  : 'glass text-gray-700 dark:text-gray-300 hover:bg-opacity-50'
              } ${testStarted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {diff}
              <div className={`text-xs mt-1 ${difficulty === diff.toLowerCase() ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                {diff === 'Easy' && '✓ Common words'}
                {diff === 'Medium' && '✓ Mixed content'}
                {diff === 'Hard' && '✓ Complex words'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;
