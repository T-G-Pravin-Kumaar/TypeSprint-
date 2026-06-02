
const Header = ({ darkMode, onToggleDarkMode }) => {
  return (
    <header className="glass sticky top-0 z-50 border-b border-white dark:border-gray-700 border-opacity-20">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-3xl">⌨️</div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Typing Test
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Improve your typing speed and accuracy
            </p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="glass-sm px-4 py-2 rounded-lg hover:bg-opacity-50 dark:hover:bg-opacity-50 transform hover:scale-110 transition-all duration-200 text-xl"
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default Header;
