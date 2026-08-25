import React, { useState } from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const MinesweeperGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [board, setBoard] = useState<{ isMine: boolean; isRevealed: boolean; count: number }[][]>(() => {
    // 5x5 simple minesweeper
    const grid = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => ({ isMine: false, isRevealed: false, count: 0 })));
    let minesPlaced = 0;
    while (minesPlaced < 4) {
      const rx = Math.floor(Math.random() * 5);
      const ry = Math.floor(Math.random() * 5);
      if (!grid[ry][rx].isMine) {
        grid[ry][rx].isMine = true;
        minesPlaced++;
      }
    }
    return grid;
  });
  const [gameOver, setGameOver] = useState(false);
  const [isWon, setIsWon] = useState(false);

  const revealCell = (r: number, c: number) => {
    if (gameOver || isWon || board[r][c].isRevealed) return;
    soundManager.playClick();

    if (board[r][c].isMine) {
      soundManager.playLose();
      setGameOver(true);
      setBoard(prev => prev.map(row => row.map(cell => ({ ...cell, isRevealed: true }))));
      return;
    }

    const newBoard = [...board.map(row => [...row])];
    newBoard[r][c].isRevealed = true;
    setBoard(newBoard);

    // Check win
    const unrevealedSafe = newBoard.flat().filter(cell => !cell.isMine && !cell.isRevealed).length;
    if (unrevealedSafe === 0) {
      soundManager.playWin();
      setIsWon(true);
      updateScore(gameId, 300, 30);
    }
  };

  const resetGame = () => {
    soundManager.playClick();
    const grid = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => ({ isMine: false, isRevealed: false, count: 0 })));
    let minesPlaced = 0;
    while (minesPlaced < 4) {
      const rx = Math.floor(Math.random() * 5);
      const ry = Math.floor(Math.random() * 5);
      if (!grid[ry][rx].isMine) {
        grid[ry][rx].isMine = true;
        minesPlaced++;
      }
    }
    setBoard(grid);
    setGameOver(false);
    setIsWon(false);
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="flex items-center justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span className="flex items-center gap-1"><ShieldAlert className="w-4 h-4 text-cyan-400" /> Mines: 4</span>
        <span>{isWon ? 'Victory!' : gameOver ? 'Game Over!' : 'Safe Digging'}</span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {board.map((row, r) => row.map((cell, c) => (
          <button
            key={`${r}-${c}`}
            onClick={() => revealCell(r, c)}
            className={`h-12 rounded-xl text-lg font-black transition ${
              cell.isRevealed
                ? cell.isMine ? 'bg-rose-600 text-white' : 'bg-slate-800 text-cyan-400'
                : 'bg-slate-800 hover:bg-slate-750 text-transparent border border-slate-700'
            }`}
          >
            {cell.isRevealed ? (cell.isMine ? '💣' : '⭐') : ''}
          </button>
        )))}
      </div>

      {(gameOver || isWon) && (
        <button onClick={resetGame} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      )}
    </div>
  );
};
