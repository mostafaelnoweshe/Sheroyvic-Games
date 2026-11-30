import { useEffect, useRef, useState } from 'react'
import './NeonPongGame.css'

const WIDTH = 800
const HEIGHT = 500
const PADDLE_WIDTH = 116
const PADDLE_HEIGHT = 14
const TARGET_SCORE = 7
const OPPONENT_Y = 34
const PLAYER_Y = HEIGHT - 48

const createGame = () => ({
  playerX: WIDTH / 2,
  opponentX: WIDTH / 2,
  ball: { x: WIDTH / 2, y: HEIGHT / 2, vx: 3.2, vy: 4.4, radius: 9 },
  playerScore: 0,
  opponentScore: 0,
})

const resetBall = (game, direction) => {
  const horizontalSpeed = (Math.random() - 0.5) * 4
  game.ball = {
    x: WIDTH / 2,
    y: HEIGHT / 2,
    vx: horizontalSpeed,
    vy: direction * 4.4,
    radius: 9,
  }
}

const drawGame = (context, game) => {
  context.clearRect(0, 0, WIDTH, HEIGHT)
  context.fillStyle = '#03080d'
  context.fillRect(0, 0, WIDTH, HEIGHT)

  context.setLineDash([9, 12])
  context.strokeStyle = 'rgba(0, 217, 255, 0.35)'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(0, HEIGHT / 2)
  context.lineTo(WIDTH, HEIGHT / 2)
  context.stroke()
  context.setLineDash([])

  for (let index = 0; index < 36; index += 1) {
    context.fillStyle = index % 3 === 0 ? '#00d9ff' : '#c9ffe3'
    context.globalAlpha = 0.35
    context.fillRect((index * 173 + 41) % WIDTH, (index * 97 + 23) % HEIGHT, 2, 2)
  }
  context.globalAlpha = 1

  const drawPaddle = (x, y, color) => {
    context.fillStyle = color
    context.shadowColor = color
    context.shadowBlur = 16
    context.fillRect(x - PADDLE_WIDTH / 2, y, PADDLE_WIDTH, PADDLE_HEIGHT)
    context.shadowBlur = 0
  }

  drawPaddle(game.opponentX, OPPONENT_Y, '#ff4f8b')
  drawPaddle(game.playerX, PLAYER_Y, '#00ff75')

  context.beginPath()
  context.arc(game.ball.x, game.ball.y, game.ball.radius, 0, Math.PI * 2)
  context.fillStyle = '#00ffff'
  context.shadowColor = '#00ffff'
  context.shadowBlur = 20
  context.fill()
  context.shadowBlur = 0
}

const bounceFromPaddle = (game, paddleX, direction) => {
  const offset = (game.ball.x - paddleX) / (PADDLE_WIDTH / 2)
  const speed = Math.min(Math.hypot(game.ball.vx, game.ball.vy) + 0.12, 8.5)
  game.ball.vx = Math.max(-speed * 0.88, Math.min(speed * 0.88, offset * 5.2))
  game.ball.vy = direction * Math.sqrt(speed ** 2 - game.ball.vx ** 2)
}

const advanceGame = (game, controls, delta) => {
  const frameScale = Math.min(delta / (1000 / 60), 2)
  const playerDirection = Number(controls.has('right')) - Number(controls.has('left'))
  game.playerX = Math.max(
    PADDLE_WIDTH / 2,
    Math.min(WIDTH - PADDLE_WIDTH / 2, game.playerX + playerDirection * 8 * frameScale),
  )

  const opponentDifference = game.ball.x - game.opponentX
  const opponentStep = Math.max(-4.1 * frameScale, Math.min(4.1 * frameScale, opponentDifference))
  game.opponentX = Math.max(
    PADDLE_WIDTH / 2,
    Math.min(WIDTH - PADDLE_WIDTH / 2, game.opponentX + opponentStep),
  )

  const { ball } = game
  ball.x += ball.vx * frameScale
  ball.y += ball.vy * frameScale

  if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= WIDTH) {
    ball.x = Math.max(ball.radius, Math.min(WIDTH - ball.radius, ball.x))
    ball.vx *= -1
  }

  if (
    ball.vy < 0
    && ball.y - ball.radius <= OPPONENT_Y + PADDLE_HEIGHT
    && ball.y + ball.radius >= OPPONENT_Y
    && Math.abs(ball.x - game.opponentX) <= PADDLE_WIDTH / 2 + ball.radius
  ) {
    ball.y = OPPONENT_Y + PADDLE_HEIGHT + ball.radius
    bounceFromPaddle(game, game.opponentX, 1)
  }

  if (
    ball.vy > 0
    && ball.y + ball.radius >= PLAYER_Y
    && ball.y - ball.radius <= PLAYER_Y + PADDLE_HEIGHT
    && Math.abs(ball.x - game.playerX) <= PADDLE_WIDTH / 2 + ball.radius
  ) {
    ball.y = PLAYER_Y - ball.radius
    bounceFromPaddle(game, game.playerX, -1)
  }

  if (ball.y + ball.radius < 0) {
    game.playerScore += 1
    resetBall(game, 1)
    return game.playerScore >= TARGET_SCORE ? 'won' : null
  }
  if (ball.y - ball.radius > HEIGHT) {
    game.opponentScore += 1
    resetBall(game, -1)
    return game.opponentScore >= TARGET_SCORE ? 'lost' : null
  }
  return null
}

const NeonPongGame = () => {
  const canvasRef = useRef(null)
  const gameRef = useRef(createGame())
  const controlsRef = useRef(new Set())
  const [status, setStatus] = useState('ready')
  const [runId, setRunId] = useState(0)
  const [score, setScore] = useState({ player: 0, opponent: 0 })

  useEffect(() => {
    if (status !== 'playing') return undefined

    const keyToControl = {
      ArrowLeft: 'left',
      a: 'left',
      ArrowRight: 'right',
      d: 'right',
    }
    const handleKeyDown = (event) => {
      const control = keyToControl[event.key] || keyToControl[event.key.toLowerCase()]
      if (!control) return
      event.preventDefault()
      controlsRef.current.add(control)
    }
    const handleKeyUp = (event) => {
      const control = keyToControl[event.key] || keyToControl[event.key.toLowerCase()]
      if (control) controlsRef.current.delete(control)
    }
    const clearControls = () => controlsRef.current.clear()

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', clearControls)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', clearControls)
      clearControls()
    }
  }, [status])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    const game = gameRef.current
    drawGame(context, game)
    if (status !== 'playing') return undefined

    let animationFrame
    let previousTimestamp = 0
    let previousScore = { player: game.playerScore, opponent: game.opponentScore }
    const animate = (timestamp) => {
      const delta = previousTimestamp ? Math.min(timestamp - previousTimestamp, 34) : 1000 / 60
      previousTimestamp = timestamp
      const result = advanceGame(game, controlsRef.current, delta)
      drawGame(context, game)

      if (game.playerScore !== previousScore.player || game.opponentScore !== previousScore.opponent) {
        previousScore = { player: game.playerScore, opponent: game.opponentScore }
        setScore(previousScore)
      }

      if (result) {
        setStatus(result)
        return
      }
      animationFrame = window.requestAnimationFrame(animate)
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [runId, status])

  const startGame = () => {
    controlsRef.current.clear()
    gameRef.current = createGame()
    setScore({ player: 0, opponent: 0 })
    setRunId((currentRunId) => currentRunId + 1)
    setStatus('playing')
  }

  const pressControl = (event, control) => {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    controlsRef.current.add(control)
  }
  const releaseControl = (control) => controlsRef.current.delete(control)

  return (
    <div className="neon-pong">
      <div className="neon-pong-score" aria-live="polite">
        <p><span>You</span><strong>{score.player}</strong></p>
        <span aria-hidden="true">VS</span>
        <p><span>CPU</span><strong>{score.opponent}</strong></p>
      </div>
      <div className="neon-pong-board">
        <canvas
          ref={canvasRef}
          className="neon-pong-canvas"
          width={WIDTH}
          height={HEIGHT}
          aria-label="Neon Pong game. Move your paddle left and right to return the ball."
        />
        {status !== 'playing' && (
          <div className="neon-pong-overlay" aria-live="polite">
            <strong>
              {status === 'won' ? 'You win!' : status === 'lost' ? 'CPU wins' : 'Ready to rally?'}
            </strong>
            <span>
              {status === 'ready'
                ? `First to ${TARGET_SCORE} points wins.`
                : status === 'playing'
                  ? ''
                  : `Final score ${score.player} - ${score.opponent}`}
            </span>
          </div>
        )}
      </div>
      <div className="neon-pong-controls" aria-label="Paddle controls">
        <button
          type="button"
          aria-label="Move paddle left"
          onPointerDown={(event) => pressControl(event, 'left')}
          onPointerUp={() => releaseControl('left')}
          onPointerCancel={() => releaseControl('left')}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Move paddle right"
          onPointerDown={(event) => pressControl(event, 'right')}
          onPointerUp={() => releaseControl('right')}
          onPointerCancel={() => releaseControl('right')}
        >
          →
        </button>
      </div>
      <div className="neon-pong-actions">
        <button type="button" onClick={startGame}>
          {status === 'ready' ? 'Start game' : status === 'playing' ? 'Restart' : 'Play again'}
        </button>
        <p>Move with ← → / A-D, or hold the touch buttons.</p>
      </div>
    </div>
  )
}

export default NeonPongGame
