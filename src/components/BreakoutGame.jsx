import { useEffect, useRef, useState } from 'react'
import './BreakoutGame.css'

const BOARD_WIDTH = 800
const BOARD_HEIGHT = 480
const BRICK_ROWS = 5
const BRICK_COLUMNS = 10
const BRICK_GAP = 8
const BRICK_HEIGHT = 20
const BRICK_WIDTH = (BOARD_WIDTH - 80 - (BRICK_COLUMNS - 1) * BRICK_GAP) / BRICK_COLUMNS
const BRICK_COLORS = ['#ff4f8b', '#ff884d', '#ffe45c', '#00e5c4', '#00a8ff']
const INITIAL_LIVES = 3

const createGameState = () => ({
  paddle: { x: BOARD_WIDTH / 2 - 56, y: BOARD_HEIGHT - 32, width: 112, height: 12 },
  ball: { x: BOARD_WIDTH / 2, y: BOARD_HEIGHT - 52, radius: 8, vx: 4, vy: -4 },
  bricks: Array.from({ length: BRICK_ROWS * BRICK_COLUMNS }, (_, index) => {
    const row = Math.floor(index / BRICK_COLUMNS)
    const column = index % BRICK_COLUMNS

    return {
      x: 40 + column * (BRICK_WIDTH + BRICK_GAP),
      y: 48 + row * (BRICK_HEIGHT + BRICK_GAP),
      width: BRICK_WIDTH,
      height: BRICK_HEIGHT,
      color: BRICK_COLORS[row],
      alive: true,
    }
  }),
  lives: INITIAL_LIVES,
})

const drawGame = (context, game) => {
  context.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)
  context.fillStyle = '#050b09'
  context.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)

  context.fillStyle = 'rgba(126, 255, 190, 0.3)'
  for (let index = 0; index < 38; index += 1) {
    const x = (index * 197 + 31) % BOARD_WIDTH
    const y = (index * 113 + 17) % BOARD_HEIGHT
    context.fillRect(x, y, 2, 2)
  }

  context.strokeStyle = 'rgba(0, 255, 120, 0.08)'
  context.lineWidth = 1
  for (let x = 0; x < BOARD_WIDTH; x += 40) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x, BOARD_HEIGHT)
    context.stroke()
  }

  game.bricks.forEach((brick) => {
    if (!brick.alive) return
    context.fillStyle = 'rgba(0, 0, 0, 0.45)'
    context.fillRect(brick.x + 3, brick.y + 4, brick.width, brick.height)
    context.fillStyle = brick.color
    context.fillRect(brick.x, brick.y, brick.width, brick.height)
    context.fillStyle = 'rgba(255, 255, 255, 0.32)'
    context.fillRect(brick.x, brick.y, brick.width, 3)
  })

  context.fillStyle = '#00ff75'
  context.shadowColor = '#00ff75'
  context.shadowBlur = 18
  context.fillRect(game.paddle.x, game.paddle.y, game.paddle.width, game.paddle.height)
  context.shadowBlur = 0

  context.beginPath()
  context.arc(game.ball.x, game.ball.y, game.ball.radius, 0, Math.PI * 2)
  context.fillStyle = '#d7fff1'
  context.shadowColor = '#00ffff'
  context.shadowBlur = 20
  context.fill()
  context.shadowBlur = 0
}

const advanceGame = (game, keys, frameScale) => {
  const { paddle, ball } = game
  const movingLeft = keys.has('arrowleft') || keys.has('a')
  const movingRight = keys.has('arrowright') || keys.has('d')
  const paddleSpeed = 7 * frameScale

  if (movingLeft !== movingRight) {
    paddle.x += movingLeft ? -paddleSpeed : paddleSpeed
  }
  paddle.x = Math.max(0, Math.min(BOARD_WIDTH - paddle.width, paddle.x))

  ball.x += ball.vx * frameScale
  ball.y += ball.vy * frameScale

  if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= BOARD_WIDTH) {
    ball.vx *= -1
    ball.x = Math.max(ball.radius, Math.min(BOARD_WIDTH - ball.radius, ball.x))
  }
  if (ball.y - ball.radius <= 0) {
    ball.vy = Math.abs(ball.vy)
    ball.y = ball.radius
  }

  if (
    ball.vy > 0
    && ball.y + ball.radius >= paddle.y
    && ball.y - ball.radius <= paddle.y + paddle.height
    && ball.x >= paddle.x
    && ball.x <= paddle.x + paddle.width
  ) {
    const hitPosition = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2)
    ball.vx = hitPosition * 5
    if (Math.abs(ball.vx) < 1.2) ball.vx = ball.vx < 0 ? -1.2 : 1.2
    ball.vy = -Math.max(4, Math.abs(ball.vy))
    ball.y = paddle.y - ball.radius
  }

  let scoreGained = 0
  for (const brick of game.bricks) {
    if (!brick.alive) continue
    const closestX = Math.max(brick.x, Math.min(ball.x, brick.x + brick.width))
    const closestY = Math.max(brick.y, Math.min(ball.y, brick.y + brick.height))
    const distanceX = ball.x - closestX
    const distanceY = ball.y - closestY

    if (distanceX * distanceX + distanceY * distanceY >= ball.radius * ball.radius) continue

    brick.alive = false
    scoreGained = 10
    if (Math.abs(distanceX) > Math.abs(distanceY)) {
      ball.vx *= -1
    } else {
      ball.vy *= -1
    }
    break
  }

  if (scoreGained && game.bricks.every((brick) => !brick.alive)) {
    return { scoreGained, finished: true, gameOver: false, lifeLost: false }
  }

  if (ball.y - ball.radius > BOARD_HEIGHT) {
    game.lives -= 1
    if (game.lives <= 0) {
      return { scoreGained, finished: false, gameOver: true, lifeLost: true }
    }
    ball.x = paddle.x + paddle.width / 2
    ball.y = paddle.y - ball.radius
    ball.vx = 4
    ball.vy = -4
    return { scoreGained, finished: false, gameOver: false, lifeLost: true }
  }

  return { scoreGained, finished: false, gameOver: false, lifeLost: false }
}

const BreakoutGame = () => {
  const canvasRef = useRef(null)
  const gameRef = useRef(createGameState())
  const keysRef = useRef(new Set())
  const [status, setStatus] = useState('ready')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(INITIAL_LIVES)

  useEffect(() => {
    if (status !== 'playing' && status !== 'ready') return undefined

    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()
      if (!['arrowleft', 'arrowright', 'a', 'd'].includes(key)) return
      event.preventDefault()
      keysRef.current.add(key)
    }
    const handleKeyUp = (event) => keysRef.current.delete(event.key.toLowerCase())
    const clearKeys = () => keysRef.current.clear()

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', clearKeys)
      clearKeys()
    }
  }, [status])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    context.imageSmoothingEnabled = false
    const game = gameRef.current
    const draw = () => drawGame(context, game)
    draw()

    if (status !== 'playing') return undefined

    let animationFrame
    let previousTimestamp = 0
    const animate = (timestamp) => {
      const frameScale = previousTimestamp
        ? Math.min((timestamp - previousTimestamp) / (1000 / 60), 2)
        : 1
      previousTimestamp = timestamp
      const result = advanceGame(game, keysRef.current, frameScale)

      draw()
      if (result.scoreGained) setScore((currentScore) => currentScore + result.scoreGained)
      if (result.lifeLost) setLives(game.lives)
      if (result.finished) {
        setStatus('won')
        return
      }
      if (result.gameOver) {
        setStatus('lost')
        return
      }
      animationFrame = window.requestAnimationFrame(animate)
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [status])

  const startNewGame = () => {
    gameRef.current = createGameState()
    keysRef.current.clear()
    setScore(0)
    setLives(INITIAL_LIVES)
    setStatus('playing')
  }

  const startOrResume = () => {
    if (status === 'paused') {
      setStatus('playing')
      return
    }
    startNewGame()
  }

  const movePaddleToPointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const pointerX = ((event.clientX - bounds.left) / bounds.width) * BOARD_WIDTH
    gameRef.current.paddle.x = Math.max(
      0,
      Math.min(BOARD_WIDTH - gameRef.current.paddle.width, pointerX - gameRef.current.paddle.width / 2),
    )
  }

  const statusMessage = {
    ready: 'Ready to play?',
    paused: 'Game paused',
    won: 'All clear! You win!',
    lost: 'Game over',
    playing: '',
  }[status]

  return (
    <div className="breakout-game">
      <div className="breakout-hud" aria-live="polite">
        <p>Score <strong>{score}</strong></p>
        <p>Lives <strong>{'♥'.repeat(lives)}</strong></p>
      </div>
      <div className="breakout-board">
        <canvas
          ref={canvasRef}
          className="breakout-canvas"
          width={BOARD_WIDTH}
          height={BOARD_HEIGHT}
          aria-label="Breakout game. Move the paddle to bounce the ball and break all the bricks."
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            movePaddleToPointer(event)
          }}
          onPointerMove={movePaddleToPointer}
        />
        {statusMessage && (
          <div className="breakout-overlay" aria-live="polite">
            <strong>{statusMessage}</strong>
            <span>Break every brick without losing all your lives.</span>
          </div>
        )}
      </div>
      <div className="breakout-actions">
        <div className="breakout-buttons">
          <button type="button" onClick={startOrResume}>
            {status === 'paused'
              ? 'Resume'
              : status === 'ready'
                ? 'Start game'
                : status === 'playing'
                  ? 'Restart'
                  : 'Play again'}
          </button>
          {status === 'playing' && (
            <button type="button" className="breakout-secondary-button" onClick={() => setStatus('paused')}>
              Pause
            </button>
          )}
        </div>
        <p>Move with ← → or A / D. On mobile, drag the paddle.</p>
      </div>
    </div>
  )
}

export default BreakoutGame
