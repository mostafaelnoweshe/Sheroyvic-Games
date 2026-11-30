import { useEffect, useRef, useState } from 'react'
import './NeonSpaceShooter.css'

const BOARD_WIDTH = 800
const BOARD_HEIGHT = 500
const SHIP_Y = 445
const INITIAL_LIVES = 3

const createInvaders = (wave) => {
  const rows = Math.min(3 + Math.floor((wave - 1) / 2), 5)
  return Array.from({ length: rows * 8 }, (_, index) => {
    const row = Math.floor(index / 8)
    const column = index % 8
    return {
      x: 122 + column * 78,
      y: 58 + row * 48,
      width: 34,
      height: 24,
      color: ['#ff4f8b', '#00d9ff', '#ffe45c', '#00ff75'][row % 4],
      alive: true,
    }
  })
}

const createGame = () => ({
  shipX: BOARD_WIDTH / 2,
  shots: [],
  enemyShots: [],
  invaders: createInvaders(1),
  direction: 1,
  fireCooldown: 0,
  enemyFireCooldown: 900,
  score: 0,
  lives: INITIAL_LIVES,
  wave: 1,
})

const drawGame = (context, game) => {
  context.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)
  context.fillStyle = '#03080d'
  context.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)

  for (let index = 0; index < 70; index += 1) {
    const x = (index * 197 + 31) % BOARD_WIDTH
    const y = (index * 113 + 17) % (BOARD_HEIGHT - 30)
    context.fillStyle = index % 5 === 0 ? '#00d9ff' : '#c9ffe3'
    context.globalAlpha = index % 5 === 0 ? 0.6 : 0.35
    context.fillRect(x, y, 2, 2)
  }
  context.globalAlpha = 1

  context.strokeStyle = 'rgba(0, 217, 255, 0.08)'
  for (let x = 0; x < BOARD_WIDTH; x += 40) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x, BOARD_HEIGHT - 28)
    context.stroke()
  }

  game.invaders.forEach((invader) => {
    if (!invader.alive) return
    context.fillStyle = invader.color
    context.shadowColor = invader.color
    context.shadowBlur = 12
    context.fillRect(invader.x, invader.y + 5, invader.width, invader.height - 8)
    context.fillRect(invader.x + 5, invader.y, invader.width - 10, 5)
    context.fillRect(invader.x + 2, invader.y + invader.height - 3, 7, 5)
    context.fillRect(invader.x + invader.width - 9, invader.y + invader.height - 3, 7, 5)
    context.shadowBlur = 0
    context.fillStyle = '#06100d'
    context.fillRect(invader.x + 8, invader.y + 10, 4, 4)
    context.fillRect(invader.x + invader.width - 12, invader.y + 10, 4, 4)
  })

  game.shots.forEach((shot) => {
    context.fillStyle = '#00ffff'
    context.shadowColor = '#00ffff'
    context.shadowBlur = 13
    context.fillRect(shot.x - 2, shot.y - 9, 4, 14)
  })
  game.enemyShots.forEach((shot) => {
    context.fillStyle = '#ff4f8b'
    context.shadowColor = '#ff4f8b'
    context.shadowBlur = 12
    context.fillRect(shot.x - 3, shot.y - 3, 6, 12)
  })
  context.shadowBlur = 0

  context.save()
  context.translate(game.shipX, SHIP_Y)
  context.fillStyle = '#00ff75'
  context.shadowColor = '#00ff75'
  context.shadowBlur = 18
  context.beginPath()
  context.moveTo(0, -22)
  context.lineTo(22, 18)
  context.lineTo(7, 12)
  context.lineTo(0, 17)
  context.lineTo(-7, 12)
  context.lineTo(-22, 18)
  context.closePath()
  context.fill()
  context.fillStyle = '#d7fff1'
  context.fillRect(-3, -9, 6, 14)
  context.restore()

  context.fillStyle = '#10231a'
  context.fillRect(0, BOARD_HEIGHT - 20, BOARD_WIDTH, 20)
  context.fillStyle = '#00ff75'
  context.fillRect(0, BOARD_HEIGHT - 20, BOARD_WIDTH, 2)
}

const advanceGame = (game, keys, delta) => {
  const frameScale = Math.min(delta / (1000 / 60), 2)
  const moveDirection = Number(keys.has('right')) - Number(keys.has('left'))
  game.shipX = Math.max(26, Math.min(BOARD_WIDTH - 26, game.shipX + moveDirection * 7 * frameScale))

  game.fireCooldown = Math.max(0, game.fireCooldown - delta)
  if (keys.has('fire') && game.fireCooldown === 0) {
    game.shots.push({ x: game.shipX, y: SHIP_Y - 15 })
    game.fireCooldown = 220
  }

  game.shots = game.shots
    .map((shot) => ({ ...shot, y: shot.y - 9 * frameScale }))
    .filter((shot) => shot.y > 0)

  const aliveInvaders = game.invaders.filter((invader) => invader.alive)
  if (aliveInvaders.length > 0) {
    const leftEdge = Math.min(...aliveInvaders.map((invader) => invader.x))
    const rightEdge = Math.max(...aliveInvaders.map((invader) => invader.x + invader.width))
    if (
      (game.direction > 0 && rightEdge >= BOARD_WIDTH - 22)
      || (game.direction < 0 && leftEdge <= 22)
    ) {
      game.direction *= -1
      game.invaders.forEach((invader) => {
        if (invader.alive) invader.y += 14
      })
    }

    const invaderSpeed = (0.8 + game.wave * 0.18) * frameScale
    game.invaders.forEach((invader) => {
      if (invader.alive) invader.x += game.direction * invaderSpeed
    })
  }

  game.enemyFireCooldown -= delta
  if (game.enemyFireCooldown <= 0 && aliveInvaders.length > 0) {
    const shooter = aliveInvaders[Math.floor(Math.random() * aliveInvaders.length)]
    game.enemyShots.push({ x: shooter.x + shooter.width / 2, y: shooter.y + shooter.height })
    game.enemyFireCooldown = Math.max(360, 950 - game.wave * 65)
  }
  game.enemyShots = game.enemyShots
    .map((shot) => ({ ...shot, y: shot.y + (4 + game.wave * 0.25) * frameScale }))
    .filter((shot) => shot.y < BOARD_HEIGHT)

  game.shots.forEach((shot) => {
    const hitInvader = game.invaders.find((invader) => (
      invader.alive
      && shot.x >= invader.x
      && shot.x <= invader.x + invader.width
      && shot.y >= invader.y
      && shot.y <= invader.y + invader.height
    ))
    if (hitInvader) {
      hitInvader.alive = false
      shot.y = -1
      game.score += 100
    }
  })
  game.shots = game.shots.filter((shot) => shot.y > 0)

  let wasHit = false
  game.enemyShots = game.enemyShots.filter((shot) => {
    const hit = Math.abs(shot.x - game.shipX) < 22 && Math.abs(shot.y - SHIP_Y) < 15
    if (hit && !wasHit) {
      game.lives -= 1
      wasHit = true
      return false
    }
    return !hit
  })

  const invadersReachedShip = game.invaders.some(
    (invader) => invader.alive && invader.y + invader.height >= SHIP_Y - 24,
  )
  if (game.lives <= 0 || invadersReachedShip) return true

  if (game.invaders.every((invader) => !invader.alive)) {
    game.wave += 1
    game.invaders = createInvaders(game.wave)
    game.direction *= -1
    game.enemyFireCooldown = Math.max(360, 950 - game.wave * 65)
  }

  return false
}

const NeonSpaceShooter = () => {
  const canvasRef = useRef(null)
  const gameRef = useRef(createGame())
  const keysRef = useRef(new Set())
  const [status, setStatus] = useState('ready')
  const [runId, setRunId] = useState(0)
  const [hud, setHud] = useState({ score: 0, lives: INITIAL_LIVES, wave: 1 })

  useEffect(() => {
    if (status !== 'playing') return undefined

    const keyToControl = {
      ArrowLeft: 'left',
      a: 'left',
      ArrowRight: 'right',
      d: 'right',
      ' ': 'fire',
    }
    const handleKeyDown = (event) => {
      const control = keyToControl[event.key] || keyToControl[event.key.toLowerCase()]
      if (!control) return
      event.preventDefault()
      keysRef.current.add(control)
    }
    const handleKeyUp = (event) => {
      const control = keyToControl[event.key] || keyToControl[event.key.toLowerCase()]
      if (control) keysRef.current.delete(control)
    }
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

    const game = gameRef.current
    const draw = () => drawGame(context, game)
    draw()
    if (status !== 'playing') return undefined

    let animationFrame
    let previousTimestamp = 0
    let lastHud = { score: game.score, lives: game.lives, wave: game.wave }
    const animate = (timestamp) => {
      const delta = previousTimestamp ? Math.min(timestamp - previousTimestamp, 34) : 1000 / 60
      previousTimestamp = timestamp
      const gameOver = advanceGame(game, keysRef.current, delta)
      draw()

      if (
        game.score !== lastHud.score
        || game.lives !== lastHud.lives
        || game.wave !== lastHud.wave
      ) {
        lastHud = { score: game.score, lives: game.lives, wave: game.wave }
        setHud(lastHud)
      }

      if (gameOver) {
        setStatus('over')
        return
      }
      animationFrame = window.requestAnimationFrame(animate)
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [runId, status])

  const startGame = () => {
    keysRef.current.clear()
    gameRef.current = createGame()
    setHud({ score: 0, lives: INITIAL_LIVES, wave: 1 })
    setRunId((currentRunId) => currentRunId + 1)
    setStatus('playing')
  }

  const pressControl = (event, control) => {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    keysRef.current.add(control)
  }
  const releaseControl = (control) => keysRef.current.delete(control)

  return (
    <div className="neon-space-shooter">
      <div className="neon-space-hud" aria-live="polite">
        <p>Score <strong>{hud.score}</strong></p>
        <p>Wave <strong>{hud.wave}</strong></p>
        <p>Lives <strong>{'♥'.repeat(hud.lives)}</strong></p>
      </div>
      <div className="neon-space-board">
        <canvas
          ref={canvasRef}
          className="neon-space-canvas"
          width={BOARD_WIDTH}
          height={BOARD_HEIGHT}
          aria-label="Space shooter game. Move your ship and shoot the incoming drones."
        />
        {status !== 'playing' && (
          <div className="neon-space-overlay" aria-live="polite">
            <strong>{status === 'over' ? 'Mission failed' : 'Ready for launch?'}</strong>
            <span>
              {status === 'over'
                ? `Final score: ${hud.score} · reached wave ${hud.wave}`
                : 'Destroy every drone to advance to the next wave.'}
            </span>
          </div>
        )}
      </div>
      <div className="neon-space-controls" aria-label="Ship controls">
        <button
          type="button"
          aria-label="Move left"
          onPointerDown={(event) => pressControl(event, 'left')}
          onPointerUp={() => releaseControl('left')}
          onPointerCancel={() => releaseControl('left')}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Fire"
          className="neon-space-fire"
          onPointerDown={(event) => pressControl(event, 'fire')}
          onPointerUp={() => releaseControl('fire')}
          onPointerCancel={() => releaseControl('fire')}
        >
          FIRE
        </button>
        <button
          type="button"
          aria-label="Move right"
          onPointerDown={(event) => pressControl(event, 'right')}
          onPointerUp={() => releaseControl('right')}
          onPointerCancel={() => releaseControl('right')}
        >
          →
        </button>
      </div>
      <div className="neon-space-actions">
        <button type="button" onClick={startGame}>
          {status === 'ready' ? 'Start game' : status === 'over' ? 'Play again' : 'Restart'}
        </button>
        <p>Move with ← → / A-D and hold Space to fire. Touch controls are below.</p>
      </div>
    </div>
  )
}

export default NeonSpaceShooter
