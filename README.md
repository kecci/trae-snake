# Snake Game

A classic Snake game implemented using HTML, CSS, and JavaScript. This project creates a fun, interactive web-based version of the popular Snake game.

## Features

- Responsive game board that adapts to different screen sizes
- Score tracking system
- Increasing difficulty as the snake grows longer
- Game controls (Start/Pause and Reset)
- Game over detection with a modal popup
- Clean, modern UI with intuitive controls

## How to Play

1. Click the "Start Game" button to begin
2. Use the arrow keys to control the snake's direction
3. Eat the red food to grow longer and earn points
4. Avoid hitting the walls or the snake's own body
5. The game ends when the snake collides with a wall or itself

## Setup Instructions

### Local Development

1. Clone this repository:
   ```
   git clone https://github.com/kecci/trae-snake.git
   cd trae-snake
   ```

2. Open the project in your favorite code editor

3. To run the game locally, you can use any local server. For example, with Python:
   ```
   # Python 3
   python -m http.server
   
   # Python 2
   python -m SimpleHTTPServer
   ```
   
   Or with Node.js:
   ```
   # Install http-server globally if you haven't already
   npm install -g http-server
   
   # Run the server
   http-server
   ```

4. Open your browser and navigate to `http://localhost:8000` (or whatever port your local server is using)

## Project Structure

- `index.html` - The main HTML file that structures the game interface
- `style.css` - CSS styles for the game's appearance
- `script.js` - JavaScript code that implements the game logic

## Customization

You can customize various aspects of the game by modifying the constants at the top of the `script.js` file:

- `GRID_SIZE` - Size of each grid cell in pixels
- `GRID_WIDTH` and `GRID_HEIGHT` - Number of cells in the grid
- `GAME_SPEED` - Initial game speed in milliseconds
- `speedIncrease` - Factor to increase speed when food is eaten

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgements

- Inspired by the classic Snake game
- Built with vanilla JavaScript, HTML5, and CSS3

## Screenshots
![ss](/assets/screenshot.png)
![gameover](/assets/gameover.png)