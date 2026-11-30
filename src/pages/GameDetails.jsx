import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BreakoutGame from '../components/BreakoutGame'
import NeonFlightGame from '../components/NeonFlightGame'
import NeonSnakeGame from '../components/NeonSnakeGame'
import NeonChessGame from '../components/NeonChessGame'
import NeonSpaceShooter from '../components/NeonSpaceShooter'
import NeonPongGame from '../components/NeonPongGame'
import NeonDodgeGame from '../components/NeonDodgeGame'
import Footer from '../components/Footer'
import TicTacToeGame from '../components/TicTacToeGame'
import { games } from '../data/games'
import './GameDetails.css'

const GameDetails = () => {
  const { slug } = useParams()
  const game = games.find((item) => item.slug === slug)
  const isBreakout = game?.slug === 'breakout'
  const isTicTacToe = game?.slug === 'tic-tac-toe'
  const isNeonFlight = game?.slug === 'neon-flight'
  const isNeonSnake = game?.slug === 'neon-snake'
  const isNeonChess = game?.slug === 'neon-chess'
  const isSpaceShooter = game?.slug === 'neon-space-shooter'
  const isNeonPong = game?.slug === 'neon-pong'
  const isNeonDodge = game?.slug === 'neon-dodge'
  const isPlayable = isBreakout
    || isTicTacToe
    || isNeonFlight
    || isNeonSnake
    || isNeonChess
    || isSpaceShooter
    || isNeonPong
    || isNeonDodge

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  if (!game) {
    return (
      <div className="game-details-page">
        <Navbar />
        <main className="game-details-container">
          <p className="game-details-status">GAME NOT FOUND</p>
          <h1>Unknown game</h1>
          <Link className="game-details-back" to="/main#games">Back to games</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="game-details-page">
      <Navbar />
      <main className="game-details-container">
        <Link className="game-details-back" to="/main#games">
          <span aria-hidden="true">←</span> Back to games
        </Link>
        <section className={`game-details-card${isPlayable ? ' game-details-playable' : ''}`}>
          {isPlayable ? (
            <div className="game-details-content game-details-playable-content">
              <p className="game-details-genre">{game.genre}</p>
              <h1>{game.title}</h1>
              <p>{game.description}</p>
              {isBreakout
                ? <BreakoutGame />
                : isTicTacToe
                  ? <TicTacToeGame />
                  : isNeonFlight
                    ? <NeonFlightGame />
                    : isNeonSnake
                      ? <NeonSnakeGame />
                      : isNeonChess
                        ? <NeonChessGame />
                        : isSpaceShooter
                          ? <NeonSpaceShooter />
                          : isNeonPong
                            ? <NeonPongGame />
                            : isNeonDodge
                              ? <NeonDodgeGame />
                              : null}
            </div>
          ) : (
            <>
              <div className="game-details-image">
                <img src={game.image} alt={game.imageAlt} />
              </div>
              <div className="game-details-content">
                <p className="game-details-genre">{game.genre}</p>
                <h1>{game.title}</h1>
                <p>
                  Enter the world of {game.title}. This page is ready for the
                  individual game component and full game experience.
                </p>
                <span className="game-details-status">GAME FILE READY</span>
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default GameDetails
