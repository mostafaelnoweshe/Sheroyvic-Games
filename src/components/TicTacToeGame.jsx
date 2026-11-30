import { useState } from 'react'
import './TicTacToeGame.css'

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const TicTacToeGame = () => {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])
  const [isDraw, setIsDraw] = useState(false)
  const [scores, setScores] = useState({ X: 0, O: 0 })

  const playCell = (index) => {
    if (board[index] || winner || isDraw) return

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    setBoard(nextBoard)

    const completedLine = WINNING_LINES.find((line) => (
      line.every((cellIndex) => nextBoard[cellIndex] === currentPlayer)
    ))

    if (completedLine) {
      setWinner(currentPlayer)
      setWinningLine(completedLine)
      setScores((currentScores) => ({
        ...currentScores,
        [currentPlayer]: currentScores[currentPlayer] + 1,
      }))
    } else if (nextBoard.every(Boolean)) {
      setIsDraw(true)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const startNextRound = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setWinningLine([])
    setIsDraw(false)
  }

  const resetMatch = () => {
    startNextRound()
    setScores({ X: 0, O: 0 })
  }

  const status = winner
    ? `${winner} wins this round!`
    : isDraw
      ? "It's a draw!"
      : `${currentPlayer}'s turn`

  return (
    <div className="xo-game">
      <div className="xo-scoreboard" role="group" aria-label="Match score">
        <p className={currentPlayer === 'X' && !winner && !isDraw ? 'is-current-player' : ''}>
          <span>X</span>
          <strong>{scores.X}</strong>
        </p>
        <span className="xo-score-divider" aria-hidden="true">VS</span>
        <p className={currentPlayer === 'O' && !winner && !isDraw ? 'is-current-player' : ''}>
          <span>O</span>
          <strong>{scores.O}</strong>
        </p>
      </div>

      <p className="xo-status" role="status" aria-live="polite">{status}</p>

      <div className="xo-board" role="group" aria-label="Tic-tac-toe board">
        {board.map((value, index) => (
          <button
            className={[
              'xo-cell',
              value ? `xo-cell-${value.toLowerCase()}` : '',
              winningLine.includes(index) ? 'xo-cell-winner' : '',
            ].filter(Boolean).join(' ')}
            key={index}
            type="button"
            aria-label={`Cell ${index + 1}${value ? `, ${value}` : ', empty'}`}
            disabled={Boolean(value) || Boolean(winner) || isDraw}
            onClick={() => playCell(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="xo-actions">
        <button type="button" onClick={startNextRound}>
          {winner || isDraw ? 'Next round' : 'New round'}
        </button>
        <button className="xo-reset-button" type="button" onClick={resetMatch}>
          Reset score
        </button>
      </div>
      <p className="xo-instructions">Two players · take turns choosing a square.</p>
    </div>
  )
}

export default TicTacToeGame
