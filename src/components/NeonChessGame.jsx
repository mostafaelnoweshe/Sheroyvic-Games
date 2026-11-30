import { useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import './NeonChessGame.css'

const PIECE_SYMBOLS = {
  wk: '♔',
  wq: '♕',
  wr: '♖',
  wb: '♗',
  wn: '♘',
  wp: '♙',
  bk: '♚',
  bq: '♛',
  br: '♜',
  bb: '♝',
  bn: '♞',
  bp: '♟',
}

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 0,
}

const makeMove = (chess, move) => chess.move({
  from: move.from,
  to: move.to,
  ...(move.promotion ? { promotion: move.promotion } : {}),
})

const evaluatePosition = (chess) => {
  if (chess.isCheckmate()) return chess.turn() === 'w' ? 100000 : -100000
  if (chess.isDraw()) return 0

  let score = 0
  chess.board().forEach((row, rowIndex) => {
    row.forEach((piece, columnIndex) => {
      if (!piece) return
      const material = PIECE_VALUES[piece.type]
      const centerBonus = (3.5 - Math.abs(3.5 - columnIndex)) * 1.5
      const side = piece.color === 'b' ? 1 : -1
      score += side * (material + centerBonus)
    })
  })

  if (chess.isCheck()) score += chess.turn() === 'w' ? 18 : -18
  return score
}

const chooseComputerMove = (chess, difficulty) => {
  const moves = chess.moves({ verbose: true })
  if (moves.length === 0) return null
  if (difficulty === 'easy') return moves[Math.floor(Math.random() * moves.length)]

  let bestScore = Number.NEGATIVE_INFINITY
  let bestMoves = []

  moves.forEach((move) => {
    const simulation = new Chess(chess.fen())
    makeMove(simulation, move)

    let score
    const replies = simulation.moves({ verbose: true })
    if (replies.length === 0) {
      score = evaluatePosition(simulation)
    } else {
      score = Number.POSITIVE_INFINITY
      replies.forEach((reply) => {
        makeMove(simulation, reply)
        score = Math.min(score, evaluatePosition(simulation))
        simulation.undo()
      })
    }

    if (score > bestScore) {
      bestScore = score
      bestMoves = [move]
    } else if (score === bestScore) {
      bestMoves.push(move)
    }
  })

  return bestMoves[Math.floor(Math.random() * bestMoves.length)]
}

const NeonChessGame = () => {
  const chessRef = useRef(new Chess())
  const aiTimeoutRef = useRef(null)
  const [position, setPosition] = useState(chessRef.current.fen())
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [difficulty, setDifficulty] = useState('easy')
  const [isThinking, setIsThinking] = useState(false)

  useEffect(() => () => window.clearTimeout(aiTimeoutRef.current), [])

  const chess = chessRef.current
  const board = chess.board()
  const legalMoves = selectedSquare
    ? chess.moves({ square: selectedSquare, verbose: true })
    : []
  const legalTargets = new Set(legalMoves.map((move) => move.to))
  const lastMoveHistory = chess.history({ verbose: true })
  const lastMove = lastMoveHistory[lastMoveHistory.length - 1]

  const playComputerTurn = (level) => {
    setIsThinking(true)
    aiTimeoutRef.current = window.setTimeout(() => {
      const currentChess = chessRef.current
      const move = chooseComputerMove(currentChess, level)
      if (move) makeMove(currentChess, move)
      setPosition(currentChess.fen())
      setIsThinking(false)
    }, 220)
  }

  const selectSquare = (square) => {
    if (isThinking || chess.isGameOver()) return

    const selectedMove = legalMoves.find((move) => move.to === square)
    if (selectedMove) {
      makeMove(chess, { ...selectedMove, from: selectedSquare, promotion: selectedMove.promotion || 'q' })
      setSelectedSquare(null)
      setPosition(chess.fen())
      if (!chess.isGameOver()) playComputerTurn(difficulty)
      return
    }

    const piece = chess.get(square)
    if (piece?.color === 'w') {
      setSelectedSquare(square)
    } else {
      setSelectedSquare(null)
    }
  }

  const restartGame = () => {
    window.clearTimeout(aiTimeoutRef.current)
    chessRef.current = new Chess()
    setPosition(chessRef.current.fen())
    setSelectedSquare(null)
    setIsThinking(false)
  }

  const gameStatus = chess.isCheckmate()
    ? chess.turn() === 'w' ? 'Checkmate — computer wins.' : 'Checkmate — you win!'
    : chess.isDraw()
      ? 'Draw game.'
      : isThinking
        ? 'Computer is thinking...'
        : chess.isCheck()
          ? chess.turn() === 'w' ? 'Your king is in check.' : 'Computer is in check.'
          : chess.turn() === 'w' ? 'Your turn — White' : 'Computer turn — Black'

  return (
    <div className="neon-chess-game">
      <div className="neon-chess-toolbar">
        <label htmlFor="chess-difficulty">Computer level</label>
        <select
          id="chess-difficulty"
          value={difficulty}
          disabled={isThinking}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
        </select>
        <button type="button" onClick={restartGame}>New game</button>
      </div>

      <p className="neon-chess-status" role="status" aria-live="polite">
        {gameStatus}
      </p>

      <div className="neon-chess-board" role="grid" aria-label="Chess board">
        {board.map((row, rowIndex) => row.map((piece, columnIndex) => {
          const square = `${String.fromCharCode(97 + columnIndex)}${8 - rowIndex}`
          const isLightSquare = (rowIndex + columnIndex) % 2 === 0
          const isLegalTarget = legalTargets.has(square)
          const isCapture = isLegalTarget && Boolean(piece)

          return (
            <button
              className={[
                'neon-chess-square',
                isLightSquare ? 'is-light' : 'is-dark',
                selectedSquare === square ? 'is-selected' : '',
                isLegalTarget ? 'is-legal-target' : '',
                isCapture ? 'is-capture' : '',
                lastMove && (lastMove.from === square || lastMove.to === square) ? 'is-last-move' : '',
              ].filter(Boolean).join(' ')}
              key={square}
              type="button"
              role="gridcell"
              aria-label={`${square}${piece ? `, ${piece.color === 'w' ? 'white' : 'black'} ${piece.type}` : ''}`}
              aria-pressed={selectedSquare === square}
              disabled={isThinking || chess.isGameOver()}
              onClick={() => selectSquare(square)}
            >
              {piece && (
                <span className={`chess-piece ${piece.color === 'w' ? 'is-white-piece' : 'is-black-piece'}`}>
                  {PIECE_SYMBOLS[`${piece.color}${piece.type}`]}
                </span>
              )}
            </button>
          )
        }))}
      </div>

      <p className="neon-chess-help">
        Select a piece, then a highlighted square. Promotions automatically become queens.
      </p>
      <span className="neon-chess-position" aria-hidden="true">{position}</span>
    </div>
  )
}

export default NeonChessGame
