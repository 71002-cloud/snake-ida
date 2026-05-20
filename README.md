# Snake Game

A simple Snake game built with React using `useState` and `useEffect`.

## Features

- Dynamic grid system
- Snake head movement using keyboard controls
- Random food spawning
- Collision prevention with walls
- Score tracking
- React functional components

---

## Controls

| Key | Action |
|------|---------|
| W | Move Up |
| S | Move Down |
| A | Move Left |
| D | Move Right |

---

## Project Structure

```txt
src/
│
├── components/
│   ├── SnakeGame.jsx
│   └── Cell.jsx
│
├── App.jsx
└── main.jsx
```

---

## How It Works

### Grid Creation

The game creates a grid based on the `row` and `col` props.

Example:

```jsx
<SnakeGame row={10} col={10} />
```

This generates:

- 10 rows
- 10 columns
- 100 cells total

---

### Cell Object

Each cell contains:

```js
{
    x: Number,
    y: Number,
    isActive: Boolean,
    isHead: Boolean,
    isFood: Boolean,
    id: [y, x]
}
```

---

### Snake Movement

The snake head position is stored in:

```js
const [head, setHead] = useState([0, 0])
```

Keyboard input updates the position:

```js
if (event.key === "w" && y > 1)
```

The snake cannot move outside the grid boundaries.

---

### Food System

Food spawns randomly in available cells:

```js
const availableSpawn = cellInfo.filter(
    cell => cell.isActive === false && cell.isHead === false
)
```

The game prevents food from spawning on the snake.

---

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Technologies Used

- React
- JavaScript
- CSS Grid
- Vite

---

## Future Improvements

- Snake body
- Collision detection
- Game over screen
- Restart button
- Score system improvements
- Mobile controls
- Pause feature
- Difficulty levels
- Continuous movement

---

## Known Issues

- Snake body is not implemented yet
- Food score logic is incomplete
- Continuous movement is not implemented
- Uses keyboard event listeners directly on `document`

---

## Example Usage

```jsx
<SnakeGame row={15} col={15} />
```
