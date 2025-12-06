# 🎮 Memory Game

A classic Memory Game built with HTML, CSS, and vanilla JavaScript (DOM manipulation). Players flip cards to find matching pairs in this interactive and responsive web application.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [How to Set Up](#how-to-set-up)
- [How to Play](#how-to-play)
- [Game Features Explained](#game-features-explained)
- [Code Documentation](#code-documentation)
- [Responsive Design](#responsive-design)
- [Browser Compatibility](#browser-compatibility)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Interactive Card Flipping**: Click on cards to reveal their symbols
- **Pair Matching Logic**: Find all matching pairs to win the game
- **Move Counter**: Track the number of moves made during gameplay
- **Pairs Found Counter**: Monitor your progress through the game
- **Restart Button**: Reset and shuffle the board at any time
- **Keyboard Shortcut**: Press Spacebar to restart the game
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Visual Feedback**: Smooth animations, hover effects, and status messages
- **Game State Management**: Prevents invalid moves and manages game flow
- **Comprehensive Logging**: Console logs for debugging and understanding game flow

## 🛠️ Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Styling with gradients, animations, and responsive design
- **JavaScript (Vanilla)**: DOM manipulation for game logic
  - No external libraries or frameworks
  - Pure JavaScript with modern ES6+ syntax
  - Comprehensive DOM API usage

## 📁 Project Structure

```
memory-game/
├── index.html          # HTML structure and layout
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript game logic and DOM manipulation
└── README.md          # This file
```

## 🚀 How to Set Up

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor or IDE (optional, for viewing/modifying code)

### Installation Steps

1. **Clone or Download the Project**
   ```bash
   git clone <repository-url>
   cd memory-game
   ```

2. **Open the Game**
   - Simply open `index.html` in your web browser

3. **Access the Game**
   - If using a local server, navigate to `http://localhost:8000`
   - Otherwise, just open `index.html` directly in your browser

## 🎮 How to Play

1. **Start the Game**
   - The game begins automatically with all cards shuffled
   - Cards are displayed face-down (showing "?")

2. **Flip Cards**
   - Click on any card to flip it and reveal the symbol
   - You can flip up to 2 cards at a time

3. **Find Matches**
   - Try to flip two cards with matching symbols
   - If they match, both cards stay face-up with a checkmark
   - If they don't match, they flip back after 1 second

4. **Win the Game**
   - Continue finding matching pairs until all 8 pairs are discovered
   - You win when all cards are matched!

5. **Restart**
   - Click the "🔄 Restart Game" button to shuffle and start over
   - Or press the Spacebar as a keyboard shortcut

## 🎯 Game Features Explained

### Card Images
The game uses 8 pairs of popular social media icons from Font Awesome:
- Facebook
- Twitter
- Instagram
- LinkedIn
- GitHub
- YouTube
- TikTok
- Discord

Each icon is rendered as a scalable vector graphic with vibrant colors.

### Game State Tracking
The game tracks:
- **Moves**: Total number of card flips made
- **Pairs Found**: How many matching pairs you've discovered
- **Flipped Cards**: Which cards are currently face-up
- **Matched Pairs**: Which pairs have been successfully matched

### Shuffle Algorithm
Uses the Fisher-Yates shuffle algorithm to ensure random card placement:
- Efficient O(n) time complexity
- Truly random distribution
- Applied at game start and on restart

### Board Lock Mechanism
- Prevents clicking multiple cards simultaneously
- Ensures proper game flow
- Disables board during comparison delay
- Locks board when game is won

## 💾 Code Documentation

### HTML Structure
- **Container**: Wraps the entire game
- **Header**: Game title, info display, restart button
- **Main Content**: Game board with cards
- **Status Section**: Messages for user feedback

### CSS Organization
- **General Styles**: Body, containers, animations
- **Header Styles**: Title, info display, restart button
- **Card Styles**: Card appearance, states (flipped, matched, hover)
- **Responsive Design**: Media queries for different screen sizes
- **Animations**: Slide-in, flip, pulse, fade-in effects

### JavaScript Architecture

#### Game Configuration
```javascript
gameConfig = {
    cardSymbols: [...],    // Array of symbols
    maxCards: 16,          // Total number of cards
    flipDelay: 1000,       // Delay before flipping non-matching cards
    lockBoard: false       // Prevents simultaneous card flips
}
```

#### Game State
```javascript
gameState = {
    cards: [],             // Array of card objects
    flippedCards: [],      // Indices of currently flipped cards
    matchedPairs: 0,       // Number of matched pairs
    moves: 0,              // Total moves made
    gameWon: false         // Win status
}
```

#### Key Functions
- `initializeGame()`: Sets up the game
- `createCards()`: Creates card pairs
- `shuffleCards()`: Randomizes card positions
- `renderGameBoard()`: Displays cards on screen
- `handleCardClick()`: Processes card clicks
- `flipCard()`: Flips a single card
- `checkForMatch()`: Compares two flipped cards
- `handleMatchedPair()`: Handles successful matches
- `handleMismatchedPair()`: Handles failed matches
- `handleGameWon()`: Processes game completion
- `restartGame()`: Resets everything
- `updateUI()`: Updates display counters
- `showStatusMessage()`: Shows feedback to user

## 📱 Responsive Design

The game is fully responsive and adapts to different screen sizes:

### Desktop (1200px+)
- 4x4 grid layout (16 cards)
- Larger card size and comfortable spacing
- Full-featured UI

### Tablet (768px - 1199px)
- 3x6 grid layout (18 cards) - Adjustable
- Adjusted font sizes and spacing
- Touch-friendly card sizes

### Mobile (480px - 767px)
- 2x8 grid layout (16 cards) - Adjustable
- Compact layout with optimized spacing
- Larger touch targets for mobile users

### Small Mobile (< 480px)
- 2x8 grid layout
- Minimized padding and font sizes
- Optimal for small screens

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
