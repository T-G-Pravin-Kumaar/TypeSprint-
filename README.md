# ⌨️ Typing Speed Test Web App

A modern, responsive typing speed test application built with React.js and Tailwind CSS. Test your typing speed, accuracy, and improve your skills with a beautiful, glassmorphism-designed interface.

Link: https://type-sprint-ten.vercel.app/

## ✨ Features

### Core Functionality
- **Real-time Typing Test**: Type a random paragraph and measure your performance
- **Multiple Timer Options**: 15s, 30s, 60s, and 120s test durations
- **Three Difficulty Levels**: 
  - Easy (common words)
  - Medium (mixed content)
  - Hard (complex vocabulary)
- **Auto-start Timer**: Timer automatically starts on first key press
- **Real-time Statistics**:
  - WPM (Words Per Minute)
  - CPM (Characters Per Minute)
  - Accuracy percentage
  - Mistake count

### Display Features
- **Character Highlighting**:
  - 🟢 Green: Correct characters
  - 🔴 Red: Incorrect characters
  - 🔵 Blue: Current character with blinking cursor effect
- **Visual Feedback**: Space character shown as "·" for visibility
- **Progress Bar**: Visual time countdown indicator
- **Real-time Stats**: Live display of typing metrics
- **Responsive Design**: Optimized for mobile and desktop

### Additional Features
- **Light/Dark Mode Toggle**: Seamless theme switching with persistence
- **Results Modal**: Detailed final results with performance level assessment
- **Performance Tips**: Context-aware tips based on your performance
- **Smooth Animations**: Glassmorphism design with modern animations
- **Restart Functionality**: Easy test restart with new random paragraph
- **Production Quality**: Clean, reusable component structure

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd typing-speed-test
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

The app will open automatically in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` directory.

## 📱 Project Structure

```
typing-speed-test/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # App header with title and theme toggle
│   │   ├── Settings.js        # Timer and difficulty selection
│   │   ├── TypingArea.js      # Main typing input with highlighting
│   │   ├── Stats.js           # Real-time statistics display
│   │   └── ResultsModal.js    # Final results presentation
│   ├── App.js                 # Main application component
│   ├── App.css               # App styles
│   ├── index.js              # React entry point
│   ├── index.css             # Global styles with Tailwind
│   └── utils.js              # Utility functions (paragraphs, calculations)
├── package.json
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── README.md
```

## 🛠️ Technologies Used

- **React 18**: Modern React with functional components and hooks
- **Tailwind CSS 3**: Utility-first CSS framework
- **React Hooks**: useState, useEffect, useRef, useMemo
- **CSS Animations**: Custom animations and transitions
- **Responsive Design**: Mobile-first approach

## 🎮 How to Use

1. **Select Settings**:
   - Choose time limit (15s, 30s, 60s, 120s)
   - Select difficulty level (Easy, Medium, Hard)

2. **Start Typing**:
   - Click on the typing area or simply start typing
   - The timer will automatically start on your first key press

3. **Monitor Performance**:
   - Watch real-time WPM, CPM, accuracy, and mistake count
   - See character highlighting (green/red) for feedback

4. **View Results**:
   - After the timer ends, a results modal appears
   - Review your performance and get tips for improvement

5. **Try Again**:
   - Click "Reset Test" to start with a new paragraph
   - Or "Try Again" from the results modal

## 🎨 Design Features

### Glassmorphism
- Beautiful frosted glass effect with backdrop blur
- Semi-transparent backgrounds for modern aesthetics
- Smooth hover effects and transitions

### Color Scheme
- **Light Mode**: Light backgrounds with vibrant gradients
- **Dark Mode**: Dark backgrounds with adjusted contrast
- **Accent Colors**: Blue, purple, and pink gradients

### Responsive Breakpoints
- Mobile (< 768px)
- Tablet/Desktop (≥ 768px)
- Optimized grid layouts for each breakpoint

### Animations
- Cursor blinking effect
- Fade-in animations for components
- Slide-up animations for modals
- Scale transitions on hover
- Progress bar transitions

## 📊 Statistics Calculation

### WPM (Words Per Minute)
- Formula: (Total Words Typed / Time in Minutes) × 10
- Words defined as space-separated sequences

### CPM (Characters Per Minute)
- Formula: (Total Characters / Time in Minutes) × 10

### Accuracy
- Formula: (Correct Characters / Total Characters Typed) × 100%
- Includes extra characters typed

### Performance Levels
- **Outstanding**: WPM ≥ 80
- **Excellent**: WPM ≥ 60
- **Good**: WPM ≥ 40
- **Fair**: WPM ≥ 20
- **Keep Practicing**: WPM < 20

## 🎯 Performance Optimization

- Memoized statistics calculation with useMemo
- Optimized re-renders with React hooks
- Efficient event handling
- CSS-based animations (GPU accelerated)
- Minimal bundle size with Tailwind purging

## 🌓 Theme Persistence

- Dark mode preference is saved to localStorage
- Automatically applies saved theme on app load
- Smooth transitions between themes

## 📝 Sample Paragraphs

The app includes carefully curated paragraphs across three difficulty levels:

- **Easy**: Common vocabulary, simple sentences
- **Medium**: Mixed content, professional language
- **Hard**: Complex words, technical terminology

Each category has multiple paragraphs that are randomly selected for variety.

## 🔧 Customization

### Add New Paragraphs
Edit `src/utils.js` and add paragraphs to the `testParagraphs` object:
```javascript
export const testParagraphs = {
  easy: [
    "Your paragraph here...",
  ],
  // ... other levels
};
```

### Adjust Tailwind Colors
Edit `tailwind.config.js` to customize the color scheme and animations.

### Modify Timer Options
Edit `src/components/Settings.js` to change available timer durations.

## 🐛 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📧 Support

For issues or suggestions, please create an issue in the project repository.

---

**Happy Typing!** 🚀 Build your typing speed with our modern typing test application.
