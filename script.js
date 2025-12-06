// Game Variables
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let boardLocked = false;

let iconPairs = [
    { class: 'fab fa-facebook', label: 'Facebook' },
    { class: 'fab fa-twitter', label: 'Twitter' },
    { class: 'fab fa-instagram', label: 'Instagram' },
    { class: 'fab fa-linkedin', label: 'LinkedIn' },
    { class: 'fab fa-github', label: 'GitHub' },
    { class: 'fab fa-youtube', label: 'YouTube' },
    { class: 'fab fa-tiktok', label: 'TikTok' },
    { class: 'fab fa-discord', label: 'Discord' },
];

// Get DOM Elements
let gameBoardEl = document.getElementById('game-board');
let restartBtn = document.getElementById('restart-btn');
let movesCountEl = document.getElementById('moves-count');
let pairsFoundEl = document.getElementById('pairs-found');
let statusMessageEl = document.getElementById('status-message');

// Create Cards with Pairs
function createCards() {
    cards = [];
    
    for (let i = 0; i < iconPairs.length; i++) {
        let icon = iconPairs[i];
        
        // Create first card of pair
        cards.push({
            icon: icon,
            isFlipped: false,
            isMatched: false
        });
        
        // Create second card of pair
        cards.push({
            icon: icon,
            isFlipped: false,
            isMatched: false
        });
    }
}

// Shuffle Cards using Fisher-Yates Algorithm
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));
        
        // Swap cards
        let temp = cards[i];
        cards[i] = cards[randomIndex];
        cards[randomIndex] = temp;
    }
}

// Display Cards on Board
function displayBoard() {
    gameBoardEl.innerHTML = '';
    
    for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        let cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.dataset.index = i;
        
        // Add classes based on card state
        if (card.isFlipped) {
            cardEl.classList.add('flipped');
        }
        if (card.isMatched) {
            cardEl.classList.add('matched');
        }
        
        // Show icon if card is flipped or matched
        if (card.isFlipped || card.isMatched) {
            let iconEl = document.createElement('i');
            iconEl.className = card.icon.class;
            iconEl.style.fontSize = '3rem';
            
            if (card.isMatched) {
                iconEl.style.color = '#4caf50';
            } else {
                iconEl.style.color = 'white';
            }
            
            cardEl.appendChild(iconEl);
        }
        
        // Add click handler
        cardEl.onclick = function(e) {
            handleCardClick(e);
        };
        
        gameBoardEl.appendChild(cardEl);
    }
}

// Handle Card Click
function handleCardClick(event) {
    let cardEl = event.target.closest('.card');
    let cardIndex = parseInt(cardEl.dataset.index);
    let card = cards[cardIndex];
    
    // Don't allow clicking if board is locked, card is matched, or already flipped
    if (boardLocked || card.isMatched || card.isFlipped) {
        return;
    }
    
    // Flip the card
    card.isFlipped = true;
    moves++;
    updateUI();
    displayBoard();
    
    // Add to flipped cards array
    flippedCards.push(cardIndex);
    
    // Check if we have 2 cards flipped
    if (flippedCards.length === 2) {
        checkMatch();
    }
}

// Check if Two Cards Match
function checkMatch() {
    boardLocked = true;
    
    let firstIndex = flippedCards[0];
    let secondIndex = flippedCards[1];
    let firstCard = cards[firstIndex];
    let secondCard = cards[secondIndex];
    
    if (firstCard.icon.label === secondCard.icon.label) {
        // Cards match!
        firstCard.isMatched = true;
        secondCard.isMatched = true;
        matchedPairs++;
        
        updateUI();
        displayBoard();
        showMessage('Great! Pair matched!', 'success');
        
        flippedCards = [];
        boardLocked = false;
        
        // Check if won
        if (matchedPairs === iconPairs.length) {
            showMessage('Congratulations! You found all pairs in ' + moves + ' moves!', 'success');
        }
    } else {
        // Cards don't match - flip back after delay
        setTimeout(function() {
            firstCard.isFlipped = false;
            secondCard.isFlipped = false;
            
            updateUI();
            displayBoard();
            showMessage('No match. Try again!', 'warning');
            
            flippedCards = [];
            boardLocked = false;
        }, 1000);
    }
}

// Update UI (moves and pairs found)
function updateUI() {
    movesCountEl.textContent = moves;
    pairsFoundEl.textContent = matchedPairs + '/' + iconPairs.length;
}

// Show Status Message
function showMessage(message, type) {
    statusMessageEl.textContent = message;
    statusMessageEl.className = 'status-message ' + type;
    
    if (type !== 'success') {
        setTimeout(function() {
            statusMessageEl.textContent = '';
        }, 3000);
    }
}

// Restart Game
function restartGameFunc() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    boardLocked = false;
    statusMessageEl.textContent = '';
    
    createCards();
    shuffleCards();
    displayBoard();
    updateUI();
}

// Attach Event Listeners
restartBtn.onclick = function() {
    restartGameFunc();
};

// Keyboard shortcut for restart (Spacebar)
document.onkeydown = function(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        restartGameFunc();
    }
};

// Initialize Game
createCards();
shuffleCards();
displayBoard();
updateUI();
