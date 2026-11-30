import { useCallback, useEffect, useRef, useState } from 'react'
import './NeonSnakeGame.css'

const COLUMNS = 18
const ROWS = 14
const FOOD_PER_LEVEL = 5
const INITIAL_SPEED = 230
const MIN_SPEED = 85

const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}

const OPPOSITE_DIRECTIONS = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
}

const createObstacles = (level, snake = []) => {
  const obstacles = []
  const snakePositions = new Set(snake.map(({ x, y }) => `${x},${y}`))
  const addObstacle = (x, y) => {
    if (!snakePositions.has(`${x},${y}`)) obstacles.push({ x, y })
  }

  if (level >= 2) {
    for (let x = 3; x <= 14; x += 1) {
      if (x !== 5 && x !== 12) addObstacle(x, 4)
      if (x !== 6 && x !== 13) addObstacle(x, 9)
    }
  }
  if (level >= 3) {
    for (let y = 5; y <= 8; y += 1) {
      if (y !== 6) {
        addObstacle(5, y)
        addObstacle(12, y)
      }
    }
  }
  if (level >= 4) {
    [[4, 6], [7, 7], [10, 6], [13, 7]].forEach(([x, y]) => addObstacle(x, y))
  }

  return obstacles
}

const createFood = (snake, obstacles, seed) => {
  const unavailable = new Set([
    ...snake.map(({ x, y }) => `${x},${y}`),
    ...obstacles.map(({ x, y }) => `${x},${y}`),
  ])
  const availableCells = []

  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLUMNS; x += 1) {
      if (!unavailable.has(`${x},${y}`)) availableCells.push({ x, y })
    }
  }

  if (availableCells.length === 0) return null
  const index = seed === undefined
    ? Math.floor(Math.random() * availableCells.length)
    : seed % availableCells.length
  return availableCells[index]
}

const createGame = () => {
  const snake = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }]
  const obstacles = createObstacles(1)

  return {
    snake,
    direction: 'right',
    food: createFood(snake, obstacles),
    obstacles,
    level: 1,
    levelProgress: 0,
    score: 0,
    status: 'ready',
  }
}

const advanceGame = (game) => {
  const movement = DIRECTIONS[game.direction]
  const head = game.snake[0]
  const nextHead = { x: head.x + movement.x, y: head.y + movement.y }
  const isEating = nextHead.x === game.food.x && nextHead.y === game.food.y
  const bodyToCheck = isEating ? game.snake : game.snake.slice(0, -1)
  const hitBorder = (
    nextHead.x < 0
    || nextHead.x >= COLUMNS
    || nextHead.y < 0
    || nextHead.y >= ROWS
  )
  const hitSelf = bodyToCheck.some((segment) => segment.x === nextHead.x && segment.y === nextHead.y)
  const hitObstacle = game.obstacles.some((obstacle) => (
    obstacle.x === nextHead.x && obstacle.y === nextHead.y
  ))

  if (hitBorder || hitSelf || hitObstacle) return { ...game, status: 'over' }

  const snake = [nextHead, ...game.snake]
  if (!isEating) snake.pop()

  if (!isEating) return { ...game, snake }

  const score = game.score + 1
  const nextProgress = game.levelProgress + 1
  const levelUp = nextProgress === FOOD_PER_LEVEL
  const level = levelUp ? game.level + 1 : game.level
  const obstacles = levelUp ? createObstacles(level, snake) : game.obstacles
  const food = createFood(snake, obstacles, score * 37 + level * 13 + nextHead.x * 7 + nextHead.y)

  return {
    ...game,
    snake,
    food,
    obstacles,
    level,
    levelProgress: levelUp ? 0 : nextProgress,
    score,
    status: food ? game.status : 'won',
  }
}

const NeonSnakeGame = () => {
  const [game, setGame] = useState(createGame)
  const turnLockedRef = useRef(false)

  const changeDirection = useCallback((direction) => {
    if (turnLockedRef.current) return
    turnLockedRef.current = true
    setGame((currentGame) => {
      if (
        currentGame.status !== 'playing'
        || OPPOSITE_DIRECTIONS[currentGame.direction] === direction
      ) {
        return currentGame
      }
      return { ...currentGame, direction }
    })
  }, [])

  useEffect(() => {
    if (game.status !== 'playing') return undefined

    const speed = Math.max(MIN_SPEED, INITIAL_SPEED - (game.level - 1) * 28)
    const interval = window.setInterval(() => {
      turnLockedRef.current = false
      setGame((currentGame) => (
        currentGame.status === 'playing' ? advanceGame(currentGame) : currentGame
      ))
    }, speed)

    return () => window.clearInterval(interval)
  }, [game.level, game.status])

  useEffect(() => {
    if (game.status !== 'playing') return undefined

    const handleKeyDown = (event) => {
      const keyDirections = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
        w: 'up',
        s: 'down',
        a: 'left',
        d: 'right',
      }
      const direction = keyDirections[event.key] || keyDirections[event.key.toLowerCase()]
      if (!direction) return
      event.preventDefault()
      changeDirection(direction)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [changeDirection, game.status])

  const startGame = () => {
    turnLockedRef.current = false
    setGame({ ...createGame(), status: 'playing' })
  }

  const snakePositions = new Map(
    game.snake.map((segment, index) => [`${segment.x},${segment.y}`, index]),
  )
  const obstaclePositions = new Set(game.obstacles.map(({ x, y }) => `${x},${y}`))
  const foodPosition = game.food ? `${game.food.x},${game.food.y}` : ''

  return (
    <div className="neon-snake-game">
      <div className="neon-snake-hud" aria-live="polite">
        <p>Score <strong>{game.score}</strong></p>
        <p>Level <strong>{game.level}</strong></p>
        <p>Next level <strong>{game.levelProgress}/{FOOD_PER_LEVEL}</strong></p>
      </div>

      <div className="neon-snake-board-wrap">
        <div
          className="neon-snake-board"
          role="grid"
          aria-label="Snake game board"
        >
          {Array.from({ length: ROWS * COLUMNS }, (_, index) => {
            const x = index % COLUMNS
            const y = Math.floor(index / COLUMNS)
            const position = `${x},${y}`
            const snakeIndex = snakePositions.get(position)
            const isSnake = snakeIndex !== undefined

            return (
              <div
                className={[
                  'neon-snake-cell',
                  isSnake ? snakeIndex === 0 ? 'is-snake-head' : 'is-snake-body' : '',
                  obstaclePositions.has(position) ? 'is-obstacle' : '',
                  position === foodPosition ? 'is-food' : '',
                ].filter(Boolean).join(' ')}
                key={position}
                role="gridcell"
                aria-label={isSnake ? 'Snake' : position === foodPosition ? 'Food' : undefined}
              >
                {position === foodPosition && <span aria-hidden="true">✦</span>}
              </div>
            )
          })}
        </div>
        {game.status !== 'playing' && (
          <div className="neon-snake-overlay" aria-live="polite">
            <strong>
              {game.status === 'over' ? 'Game over' : game.status === 'won' ? 'Board cleared!' : 'Ready to play?'}
            </strong>
            <span>
              {game.status === 'over'
                ? `Score: ${game.score} · reached level ${game.level}`
                : game.status === 'won'
                  ? `You cleared the board with ${game.score} points!`
                  : 'Eat 5 sparks to level up. Watch out for the walls.'}
            </span>
          </div>
        )}
      </div>

      <div className="neon-snake-controls" aria-label="Snake movement controls">
        <button type="button" aria-label="Move up" onClick={() => changeDirection('up')}>↑</button>
        <div>
          <button type="button" aria-label="Move left" onClick={() => changeDirection('left')}>←</button>
          <button type="button" aria-label="Move down" onClick={() => changeDirection('down')}>↓</button>
          <button type="button" aria-label="Move right" onClick={() => changeDirection('right')}>→</button>
        </div>
      </div>

      <div className="neon-snake-actions">
        <button type="button" onClick={startGame}>
          {game.status === 'ready' ? 'Start game' : game.status === 'playing' ? 'Restart' : 'Play again'}
        </button>
        <p>Arrow keys / WASD or the direction buttons. Every 5 sparks adds a harder level.</p>
      </div>
    </div>
  )
}

export default NeonSnakeGame
