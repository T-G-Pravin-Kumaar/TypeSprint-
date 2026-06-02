import { useMemo } from 'react';
import { calculateStats } from '../utils';

const Stats = ({ timeElapsed, timeLimit, typedText, originalText }) => {
  const stats = useMemo(() => {
    if (typedText.length === 0) {
      return {
        wpm: 0,
        cpm: 0,
        accuracy: 100,
        wrongChars: 0,
      };
    }
    return calculateStats(typedText, originalText, Math.max(1, timeElapsed));
  }, [typedText, originalText, timeElapsed]);

  const timeRemaining = Math.max(0, timeLimit - timeElapsed);
  const progressPercent = (timeElapsed / timeLimit) * 100;

  return (
    <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
      {/* Timer and Progress */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <span className="text-xl">⏱️</span> Time
          </h2>
          <span className={`text-3xl font-bold ${
            timeRemaining <= 10 && timeRemaining > 0
              ? 'text-orange-500 animate-pulse'
              : timeRemaining === 0
              ? 'text-red-500'
              : 'text-blue-600 dark:text-blue-400'
          }`}>
            {timeRemaining.toString().padStart(2, '0')}s
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* WPM */}
        <div className="glass-sm rounded-xl p-4 text-center space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">WPM</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            {Math.round(stats.wpm)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Words/Min</p>
        </div>

        {/* CPM */}
        <div className="glass-sm rounded-xl p-4 text-center space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">CPM</p>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            {Math.round(stats.cpm)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Chars/Min</p>
        </div>

        {/* Accuracy */}
        <div className="glass-sm rounded-xl p-4 text-center space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Accuracy</p>
          <p className={`text-3xl font-bold ${
            stats.accuracy >= 95 ? 'text-green-600 dark:text-green-400' :
            stats.accuracy >= 85 ? 'text-yellow-600 dark:text-yellow-400' :
            'text-red-600 dark:text-red-400'
          }`}>
            {stats.accuracy.toFixed(1)}%
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Correct</p>
        </div>

        {/* Mistakes */}
        <div className="glass-sm rounded-xl p-4 text-center space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Mistakes</p>
          <p className={`text-3xl font-bold ${
            stats.wrongChars === 0 ? 'text-green-600 dark:text-green-400' :
            stats.wrongChars <= 5 ? 'text-yellow-600 dark:text-yellow-400' :
            'text-red-600 dark:text-red-400'
          }`}>
            {stats.wrongChars}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Errors</p>
        </div>
      </div>

      {/* Character Count */}
      <div className="flex justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
        <div className="text-center">
          <p className="font-semibold">{stats.totalChars}</p>
          <p className="text-xs">Characters typed</p>
        </div>
        <div className="w-px bg-gray-300 dark:bg-gray-600" />
        <div className="text-center">
          <p className="font-semibold">{originalText.length}</p>
          <p className="text-xs">Total characters</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
