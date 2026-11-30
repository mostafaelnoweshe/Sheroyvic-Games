import { useEffect, useRef, useState } from 'react'
import './NeonFlightGame.css'

const BOARD_WIDTH = 800
const BOARD_HEIGHT = 480
const GROUND_HEIGHT = 38
const BIRD_X = 185
const BIRD_RADIUS = 15
const PIPE_WIDTH = 76
const PIPE_GAP = 158
const PIPE_SPACING = 285
const GRAVITY = 0.38
const FLAP_STRENGTH = -7.2
const PIPE_SPEED = 3.1

const createPipe = (x) => {
  const gapCenter = 105 + Math.random() * (BOARD_HEIGHT - GROUND_HEIGHT - 210)
  return { x, gapTop: gapCenter - PIPE_GAP / 2, passed: false }
}

const createFlightState = () => ({
  bird: { y: BOARD_HEIGHT * 0.46, velocity: 0 },
  pipes: [
    createPipe(640),
    createPipe(640 + PIPE_SPACING),
    createPipe(640 + PIPE_SPACING * 2),
  ],
  score: 0,
})

const drawFlight = (context, game) => {
  context.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)

  const sky = context.createLinearGradient(0, 0, 0, BOARD_HEIGHT)
  sky.addColorStop(0, '#07151c')
  sky.addColorStop(1, '#10241a')
  context.fillStyle = sky
  context.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)

  context.fillStyle = 'rgba(183, 255, 227, 0.45)'
  for (let index = 0; index < 38; index += 1) {
    const x = (index * 197 + 31) % BOARD_WIDTH
    const y = (index * 113 + 17) % (BOARD_HEIGHT - GROUND_HEIGHT)
    context.fillRect(x, y, 2, 2)
  }

  context.fillStyle = 'rgba(0, 255, 117, 0.07)'
  for (let x = 0; x < BOARD_WIDTH; x += 40) {
    context.fillRect(x, 0, 1, BOARD_HEIGHT - GROUND_HEIGHT)
  }

  game.pipes.forEach((pipe) => {
    const gapBottom = pipe.gapTop + PIPE_GAP
    const bottomStart = gapBottom
    const bottomHeight = BOARD_HEIGHT - GROUND_HEIGHT - bottomStart
    context.fillStyle = '#006d3a'
    context.fillRect(pipe.x + 5, 0, PIPE_WIDTH - 10, pipe.gapTop)
    context.fillRect(pipe.x + 5, bottomStart, PIPE_WIDTH - 10, bottomHeight)
    context.fillStyle = '#00d86b'
    context.fillRect(pipe.x, pipe.gapTop - 18, PIPE_WIDTH, 18)
    context.fillRect(pipe.x, bottomStart, PIPE_WIDTH, 18)
    context.fillStyle = 'rgba(220, 255, 235, 0.28)'
    context.fillRect(pipe.x + 8, 0, 5, Math.max(0, pipe.gapTop - 18))
    context.fillRect(pipe.x + 8, bottomStart + 18, 5, Math.max(0, bottomHeight - 18))
  })

  context.fillStyle = '#14281e'
  context.fillRect(0, BOARD_HEIGHT - GROUND_HEIGHT, BOARD_WIDTH, GROUND_HEIGHT)
  context.fillStyle = '#00ff75'
  context.fillRect(0, BOARD_HEIGHT - GROUND_HEIGHT, BOARD_WIDTH, 3)
  context.fillStyle = 'rgba(0, 255, 117, 0.22)'
  for (let x = 0; x < BOARD_WIDTH; x += 26) {
    context.fillRect(x, BOARD_HEIGHT - GROUND_HEIGHT + 12, 12, 3)
  }

  context.save()
  context.translate(BIRD_X, game.bird.y)
  context.rotate(Math.max(-0.45, Math.min(0.65, game.bird.velocity * 0.055)))
  context.shadowColor = '#00ffff'
  context.shadowBlur = 18
  context.fillStyle = '#ffe45c'
  context.beginPath()
  context.ellipse(0, 0, BIRD_RADIUS + 2, BIRD_RADIUS - 1, 0, 0, Math.PI * 2)
  context.fill()
  context.shadowBlur = 0
  context.fillStyle = '#ff9b50'
  context.beginPath()
  context.moveTo(BIRD_RADIUS, -2)
  context.lineTo(BIRD_RADIUS + 14, 3)
  context.lineTo(BIRD_RADIUS, 8)
  context.closePath()
  context.fill()
  context.fillStyle = '#092015'
  context.beginPath()
  context.arc(5, -6, 3, 0, Math.PI * 2)
  context.fill()
  context.restore()
}

const advanceFlight = (game, frameScale) => {
  const bird = game.bird
  bird.velocity += GRAVITY * frameScale
  bird.y += bird.velocity * frameScale

  game.pipes.forEach((pipe) => {
    pipe.x -= PIPE_SPEED * frameScale
    if (!pipe.passed && pipe.x + PIPE_WIDTH < BIRD_X) {
      pipe.passed = true
      game.score += 1
    }
  })

  game.pipes = game.pipes.filter((pipe) => pipe.x + PIPE_WIDTH > 0)
  const lastPipe = game.pipes[game.pipes.length - 1]
  if (lastPipe && lastPipe.x < BOARD_WIDTH - PIPE_SPACING) {
    game.pipes.push(createPipe(lastPipe.x + PIPE_SPACING))
  }

  const hitGroundOrCeiling = (
    bird.y - BIRD_RADIUS <= 0
    || bird.y + BIRD_RADIUS >= BOARD_HEIGHT - GROUND_HEIGHT
  )
  const hitPipe = game.pipes.some((pipe) => {
    const overlapsPipe = BIRD_X + BIRD_RADIUS > pipe.x && BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH
    const gapBottom = pipe.gapTop + PIPE_GAP
    return overlapsPipe && (bird.y - BIRD_RADIUS < pipe.gapTop || bird.y + BIRD_RADIUS > gapBottom)
  })

  return { hit: hitGroundOrCeiling || hitPipe, score: game.score }
}

const NeonFlightGame = () => {
  const canvasRef = useRef(null)
  const gameRef = useRef(createFlightState())
  const [status, setStatus] = useState('ready')
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!['Space', 'ArrowUp', 'KeyW'].includes(event.code)) return
      event.preventDefault()
      if (event.repeat) return

      if (status === 'playing') {
        gameRef.current.bird.velocity = FLAP_STRENGTH
        return
      }

      gameRef.current = createFlightState()
      gameRef.current.bird.velocity = FLAP_STRENGTH
      setScore(0)
      setRunId((currentRunId) => currentRunId + 1)
      setStatus('playing')
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [status])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    const game = gameRef.current
    const draw = () => drawFlight(context, game)
    draw()

    if (status !== 'playing') return undefined

    let animationFrame
    let previousTimestamp = 0
    let displayedScore = game.score
    const animate = (timestamp) => {
      const frameScale = previousTimestamp
        ? Math.min((timestamp - previousTimestamp) / (1000 / 60), 2)
        : 1
      previousTimestamp = timestamp
      const result = advanceFlight(game, frameScale)

      draw()
      if (result.score !== displayedScore) {
        displayedScore = result.score
        setScore(result.score)
        setBestScore((currentBest) => Math.max(currentBest, result.score))
      }
      if (result.hit) {
        setStatus('over')
        return
      }
      animationFrame = window.requestAnimationFrame(animate)
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [runId, status])

  const startGame = () => {
    gameRef.current = createFlightState()
    setScore(0)
    setRunId((currentRunId) => currentRunId + 1)
    setStatus('playing')
  }

  const flapOrStart = () => {
    if (status === 'playing') {
      gameRef.current.bird.velocity = FLAP_STRENGTH
      return
    }
    gameRef.current = createFlightState()
    gameRef.current.bird.velocity = FLAP_STRENGTH
    setScore(0)
    setRunId((currentRunId) => currentRunId + 1)
    setStatus('playing')
  }

  const statusMessage = {
    ready: 'Ready to fly?',
    over: 'Flight over!',
    playing: '',
  }[status]

  return (
    <div className="neon-flight-game">
      <div className="neon-flight-hud" aria-live="polite">
        <p>Score <strong>{score}</strong></p>
        <p>Best run <strong>{bestScore}</strong></p>
      </div>
      <div className="neon-flight-board">
        <canvas
          ref={canvasRef}
          className="neon-flight-canvas"
          width={BOARD_WIDTH}
          height={BOARD_HEIGHT}
          aria-label="Neon Flight game. Fly through the gaps between pipes."
          onPointerDown={flapOrStart}
        />
        {statusMessage && (
          <div className="neon-flight-overlay" aria-live="polite">
            <strong>{statusMessage}</strong>
            <span>{status === 'ready' ? 'Tap or press space to flap.' : `Score: ${score} · Tap to try again.`}</span>
          </div>
        )}
      </div>
      <div className="neon-flight-actions">
        <button type="button" onClick={startGame}>
          {status === 'playing' ? 'Restart' : status === 'ready' ? 'Start game' : 'Play again'}
        </button>
        <p>Tap, click, or press Space / ↑ to flap.</p>
      </div>
    </div>
  )
}

export default NeonFlightGame
