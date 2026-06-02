// Paragraphs organized by difficulty level
export const testParagraphs = {
  easy: [
    "The quick brown fox jumps over the lazy dog. This simple sentence contains all the letters of the alphabet.",
    "Technology has changed the way we live and work. Computers are now essential tools in almost every profession.",
    "Reading books is a wonderful way to improve your vocabulary and imagination. It helps expand your knowledge.",
    "The sun rises in the east and sets in the west. This natural cycle has been observed for thousands of years.",
    "Music brings joy to people from all around the world. It connects us through rhythm and melody.",
  ],
  medium: [
    "The advent of artificial intelligence has revolutionized many industries, from healthcare to transportation. Machines are now capable of learning from data and making decisions with remarkable accuracy and efficiency.",
    "Climate change is one of the most pressing challenges of our time. Rising temperatures, melting ice caps, and extreme weather events threaten ecosystems and human communities worldwide.",
    "Education plays a crucial role in shaping society and developing human potential. It empowers individuals with knowledge, skills, and critical thinking abilities necessary for success.",
    "The digital revolution has transformed how we communicate, work, and access information. Social media platforms connect billions of people across the globe instantaneously.",
    "Innovation drives progress in science, business, and daily life. Creative thinking and experimentation lead to breakthrough discoveries that improve our world.",
  ],
  hard: [
    "The philosophical implications of quantum mechanics challenge our fundamental understanding of reality. Phenomena such as superposition and entanglement suggest that the universe operates according to principles that defy classical intuition and warrant continued investigation.",
    "Neuroplasticity demonstrates that the brain's structure and function can be modified through experience, learning, and rehabilitation. This discovery has profound implications for psychology, neuroscience, and therapeutic interventions.",
    "Cryptocurrency and blockchain technology represent a paradigm shift in financial systems, enabling decentralized transactions and smart contracts. However, regulatory frameworks and technological vulnerabilities remain contentious issues.",
    "The anthropocene epoch is characterized by human-induced environmental changes on a planetary scale. Anthropogenic climate change, species extinction, and resource depletion necessitate comprehensive mitigation strategies.",
    "Epistemology examines the nature of knowledge, justified belief, and the criteria for distinguishing reliable information from misinformation. In an era of information overload, epistemological literacy becomes increasingly indispensable.",
  ],
};

// Statistics calculation utilities
export const calculateStats = (typed, original, timeElapsed) => {
  const minutes = timeElapsed / 60;
  
  // Count correct characters
  let correctChars = 0;
  let wrongChars = 0;
  
  for (let i = 0; i < typed.length; i++) {
    if (i < original.length) {
      if (typed[i] === original[i]) {
        correctChars++;
      } else {
        wrongChars++;
      }
    } else {
      wrongChars++;
    }
  }
  
  // Count words (by space)
  const words = typed.trim().split(/\s+/).filter(w => w.length > 0).length;
  const correctWords = typed.split(' ').filter((word, idx) => {
    const originalWords = original.split(' ');
    return idx < originalWords.length && word === originalWords[idx];
  }).length;
  
  // Calculate WPM (Words Per Minute)
  const wpm = Math.max(0, Math.round((words / minutes) * 10) / 10);
  
  // Calculate CPM (Characters Per Minute)
  const cpm = Math.max(0, Math.round((typed.length / minutes) * 10) / 10);
  
  // Calculate accuracy
  const accuracy = typed.length > 0 
    ? Math.max(0, Math.round((correctChars / typed.length) * 1000) / 10)
    : 100;
  
  return {
    wpm: isFinite(wpm) ? wpm : 0,
    cpm: isFinite(cpm) ? cpm : 0,
    accuracy,
    correctChars,
    wrongChars,
    totalChars: typed.length,
    correctWords,
    totalWords: words,
  };
};

// Get random paragraph based on difficulty
export const getRandomParagraph = (difficulty = 'medium') => {
  const paragraphs = testParagraphs[difficulty] || testParagraphs.medium;
  return paragraphs[Math.floor(Math.random() * paragraphs.length)];
};
