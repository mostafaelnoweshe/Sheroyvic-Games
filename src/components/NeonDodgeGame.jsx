import { useCallback, useEffect, useState } from 'react'
import './NeonDodgeGame.css'

const COLUMNS = 7
const ROWS = 9
const STARTING_LIVES = 3

const createGame = (status = 'ready') => ({
  status,
  playerX: Math.floor(COLUMNS / 2),
  meteors: [],
  score: 0,
  lives: STARTING_LIVES,
  tick: 0,
  nextMeteorId: 0,
})

const NeonDodgeGame = () => {
  const [game, setGame] = useState(createGame)
  const speedLevel = Math.floor(game.score / 5)
  const tickMs = Math.max(110, 340 - speedLevel * 32)

  const movePlayer = useCallback((direction) => {
    setGame((current) => {
      if (current.status !== 'playing') return current
      return {
        ...current,
        playerX: Math.max(0, Math.min(COLUMNS - 1, current.playerX + direction)),
      }
    })
  }, [])

  useEffect(() => {
    if (game.status !== 'playing') return undefined

    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()
      if (key === 'arrowleft' || key === 'a') {
        event.preventDefault()
        movePlayer(-1)
      } else if (key === 'arrowright' || key === 'd') {
        event.preventDefault()
        movePlayer(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [game.status, movePlayer])

  useEffect(() => {
    if (game.status !== 'playing') return undefined

    const timer = window.setInterval(() => {
      setGame((current) => {
        if (current.status !== 'playing') return current

        let score = current.score
        let lives = current.lives
        const meteors = []

        current.meteors.forEach((meteor) => {
          const nextY = meteor.y + 1
          if (nextY >= ROWS - 1) {
            if (meteor.x === current.playerX) lives -= 1
            else score += 1
          } else {
            meteors.push({ ...meteor, y: nextY })
          }
        })

        lives = Math.max(0, lives)
        const tick = current.tick + 1
        const spawnEvery = Math.max(1, 3 - Math.floor(score / 10))
        let nextMeteorId = current.nextMeteorId
        if (tick % spawnEvery === 0) {
          meteors.push({
            id: nextMeteorId,
            x: Math.floor(Math.random() * COLUMNS),
            y: 0,
          })
          nextMeteorId += 1
        }

        return {
          ...current,
          meteors,
          score,
          lives,
          tick,
          nextMeteorId,
          status: lives <= 0 ? 'over' : 'playing',
        }
      })
    }, tickMs)

    return () => window.clearInterval(timer)
  }, [game.status, tickMs])

  const startGame = () => setGame(createGame('playing'))

  return (
    <div className="neon-dodge">
      <div className="neon-dodge-hud" aria-live="polite">
        <p>Score <strong>{game.score}</strong></p>
        <p>Lives <strong>{'♥'.repeat(game.lives)}</strong></p>
        <p>Speed <strong>{speedLevel + 1}</strong></p>
      </div>
      <div className="neon-dodge-board-wrap">
        <div className="neon-dodge-board" role="grid" aria-label="Meteor dodge playfield">
          {Array.from({ length: ROWS }, (_, row) => (
            Array.from({ length: COLUMNS }, (_, column) => {
              const meteor = game.meteors.find((item) => item.x === column && item.y === row)
              const hasPlayer = row === ROWS - 1 && column === game.playerX
              return (
                <div
                  className={[
                    'neon-dodge-cell',
                    meteor ? 'is-meteor' : '',
                    hasPlayer ? 'is-player' : '',
                  ].filter(Boolean).join(' ')}
                  key={`${row}-${column}`}
                  role="gridcell"
                  aria-label={hasPlayer ? 'Your ship' : meteor ? 'Incoming meteor' : 'Empty space'}
                >
                  {hasPlayer ? '▲' : meteor ? '✹' : ''}
                </div>
              )
            })
          ))}
        </div>
        {game.status !== 'playing' && (
          <div className="neon-dodge-overlay" aria-live="polite">
            <strong>{game.status === 'over' ? 'Ship lost' : 'Meteor field detected'}</strong>
            <span>
              {game.status === 'over'
                ? `You dodged ${game.score} meteors.`
                : 'Move side to side and dodge the falling meteors.'}
            </span>
            <button type="button" onClick={startGame}>
              {game.status === 'over' ? 'Try again' : 'Start run'}
            </button>
          </div>
        )}
      </div>
      <div className="neon-dodge-controls" aria-label="Ship movement">
        <button type="button" aria-label="Move left" onClick={() => movePlayer(-1)}>←</button>
        <button type="button" aria-label="Move right" onClick={() => movePlayer(1)}>→</button>
      </div>
      <p className="neon-dodge-instructions">Use ← → / A-D or the touch buttons. Avoid meteors and survive as long as you can.</p>
    </div>
  )
}

export default NeonDodgeGame
