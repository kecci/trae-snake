// Game constants
const GRID_SIZE = 20; // Size of each grid cell in pixels
const GRID_WIDTH = 20; // Number of cells horizontally
const GRID_HEIGHT = 20; // Number of cells vertically
const GAME_SPEED = 150; // Initial game speed in milliseconds

// Game variables
let canvas;
let ctx;
let snake = [];
let food = {};
let direction = 'right';
let nextDirection = 'right';
let gameRunning = false;
let gameLoop;
let score = 0;
let speedIncrease = 0.95; // Factor to multiply game speed by when snake eats food
let currentSpeed = GAME_SPEED;

// DOM elements
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const scoreDisplay = document.getElementById('score');

// Initialize the game
function init() {
    canvas = document.getElementById('game-board');
    ctx = canvas.getContext('2d');
    
    // Event listeners
    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);
    document.addEventListener('keydown', handleKeyPress);
    
    // Initial game setup
    resetGame();
    drawGame();
}

// Start the game
function startGame() {
    if (!gameRunning) {
        gameRunning = true;
        startBtn.textContent = 'Pause';
        gameLoop = setInterval(updateGame, currentSpeed);
    } else {
        gameRunning = false;
        startBtn.textContent = 'Resume';
        clearInterval(gameLoop);
    }
}

// Reset the game to initial state
function resetGame() {
    // Clear any existing game loop
    if (gameLoop) {
        clearInterval(gameLoop);
    }
    
    // Reset game state
    snake = [
        {x: 10, y: 10}, // Head
        {x: 9, y: 10},
        {x: 8, y: 10}
    ];
    direction = 'right';
    nextDirection = 'right';
    gameRunning = false;
    score = 0;
    currentSpeed = GAME_SPEED;
    scoreDisplay.textContent = score;
    startBtn.textContent = 'Start Game';
    
    // Generate initial food
    generateFood();
    
    // Draw the initial game state
    drawGame();
}

// Generate food at random position
function generateFood() {
    // Generate random coordinates for food
    let foodX, foodY;
    let foodOnSnake;
    
    do {
        foodOnSnake = false;
        foodX = Math.floor(Math.random() * GRID_WIDTH);
        foodY = Math.floor(Math.random() * GRID_HEIGHT);
        
        // Check if food is on snake
        for (let segment of snake) {
            if (segment.x === foodX && segment.y === foodY) {
                foodOnSnake = true;
                break;
            }
        }
    } while (foodOnSnake);
    
    food = {x: foodX, y: foodY};
}

// Handle keyboard input
function handleKeyPress(event) {
    // Prevent default behavior for arrow keys
    if ([37, 38, 39, 40].includes(event.keyCode)) {
        event.preventDefault();
    }
    
    // Update direction based on key press
    switch (event.keyCode) {
        case 37: // Left arrow
            if (direction !== 'right') nextDirection = 'left';
            break;
        case 38: // Up arrow
            if (direction !== 'down') nextDirection = 'up';
            break;
        case 39: // Right arrow
            if (direction !== 'left') nextDirection = 'right';
            break;
        case 40: // Down arrow
            if (direction !== 'up') nextDirection = 'down';
            break;
    }
}

// Update game state
function updateGame() {
    // Update direction
    direction = nextDirection;
    
    // Calculate new head position
    const head = {...snake[0]};
    switch (direction) {
        case 'up':
            head.y -= 1;
            break;
        case 'down':
            head.y += 1;
            break;
        case 'left':
            head.x -= 1;
            break;
        case 'right':
            head.x += 1;
            break;
    }
    
    // Check for collisions
    if (checkCollision(head)) {
        gameOver();
        return;
    }
    
    // Add new head to snake
    snake.unshift(head);
    
    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        // Increase score
        score += 10;
        scoreDisplay.textContent = score;
        
        // Generate new food
        generateFood();
        
        // Increase game speed
        currentSpeed *= speedIncrease;
        clearInterval(gameLoop);
        gameLoop = setInterval(updateGame, currentSpeed);
    } else {
        // Remove tail if snake didn't eat food
        snake.pop();
    }
    
    // Redraw the game
    drawGame();
}

// Check for collisions with walls or self
function checkCollision(head) {
    // Check wall collisions
    if (head.x < 0 || head.x >= GRID_WIDTH || head.y < 0 || head.y >= GRID_HEIGHT) {
        return true;
    }
    
    // Check self collision (skip the last segment as it will be removed)
    for (let i = 0; i < snake.length - 1; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    
    return false;
}

// Game over
function gameOver() {
    clearInterval(gameLoop);
    gameRunning = false;
    startBtn.textContent = 'Start Game';
    
    // Create and show game over modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <h2>Game Over!</h2>
        <p>Your score: ${score}</p>
        <button id="play-again-btn">Play Again</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Add event listener to play again button
    document.getElementById('play-again-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
        resetGame();
    });
}

// Draw the game
function drawGame() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw snake
    snake.forEach((segment, index) => {
        // Head is a different color
        if (index === 0) {
            ctx.fillStyle = '#388E3C'; // Darker green for head
        } else {
            ctx.fillStyle = '#4CAF50'; // Green for body
        }
        
        ctx.fillRect(
            segment.x * GRID_SIZE,
            segment.y * GRID_SIZE,
            GRID_SIZE,
            GRID_SIZE
        );
        
        // Add a border to make segments more distinct
        ctx.strokeStyle = '#E8F5E9';
        ctx.strokeRect(
            segment.x * GRID_SIZE,
            segment.y * GRID_SIZE,
            GRID_SIZE,
            GRID_SIZE
        );
    });
    
    // Draw food
    ctx.fillStyle = '#F44336'; // Red for food
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // Draw grid (optional, for debugging)
    // drawGrid();
}

// Draw grid lines (optional, for debugging)
function drawGrid() {
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 0.5;
    
    // Vertical lines
    for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// Initialize the game when the page loads
window.onload = init;