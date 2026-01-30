import { useGameLogic } from './hooks/useGameLogic';
import { GameBoard } from './components/GameBoard';
import { GameStatus } from './types';
import './App.css';

function App() {
  const { status, activeColor, score, bestScore, startGame, quitGame, handlePadClick } = useGameLogic();

  return (
    <div className="app-container">
      <header>
        <h1>SIMON</h1>
        <div className="scores">
          <div className="score-box">
            <span className="label">SCORE</span>
            <span className="value">{score}</span>
          </div>
          <div className="score-box">
            <span className="label">BEST</span>
            <span className="value">{bestScore}</span>
          </div>
        </div>
      </header>

      <main>
        <GameBoard
          activeColor={activeColor}
          onPadClick={handlePadClick}
          disabled={status === GameStatus.PLAYING_SEQUENCE || status === GameStatus.IDLE || status === GameStatus.GAME_OVER}
        >
          {/* Center Control */}
          {(status === GameStatus.IDLE || status === GameStatus.GAME_OVER) ? (
            <button className="start-btn" onClick={startGame}>
              {status === GameStatus.IDLE ? 'PLAY' : 'RETRY'}
            </button>
          ) : (
             <div className="round-indicator">
               {score}
             </div>
          )}
        </GameBoard>

        {status === GameStatus.GAME_OVER && (
          <div className="game-over-overlay">
            <div className="game-over-msg">
              <h2>GAME OVER</h2>
              <button className="start-btn" onClick={startGame}>RETRY</button>
            </div>
          </div>
        )}
      </main>

      {status !== GameStatus.IDLE && (
         <button className="quit-btn" onClick={quitGame}>QUIT GAME</button>
      )}

      <footer>
        <p>Watch the lights • Repeat the pattern</p>
      </footer>
    </div>
  )
}

export default App;
