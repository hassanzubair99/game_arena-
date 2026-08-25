import React, { useState, useEffect } from 'react';
import { Trophy, RotateCcw, User, Cpu } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const TicTacToeGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [vsComputer, setVsComputer] = useState(true);
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 });

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const makeMove = (index: number) => {
    if (board[index] || winner) return;
    soundManager.playClick();
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Computer AI turn
  useEffect(() => {
    if (vsComputer && !isXNext && !winner && !isDraw) {
      const timer = setTimeout(() => {
        const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];
        if (emptyIndices.length > 0) {
          const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          const newBoard = [...board];
          newBoard[randomIndex] = 'O';
          setBoard(newBoard);
          setIsXNext(true);
          soundManager.playClick();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, board, vsComputer, winner, isDraw]);

  useEffect(() => {
    if (winner) {
      soundManager.playWin();
      if (winner === 'X') {
        setScores(s => ({ ...s, x: s.x + 1 }));
        updateScore(gameId, 200, 20);
      } else {
        setScores(s => ({ ...s, o: s.o + 1 }));
      }
    } else if (isDraw) {
      soundManager.playLose();
      setScores(s => ({ ...s, draws: s.draws + 1 }));
    }
  }, [winner, isDraw]);

  const resetBoard = () => {
    soundManager.playClick();
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 p-4 rounded-2xl border border-slate-700">
        <button
          onClick={() => { setVsComputer(!vsComputer); resetBoard(); }}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-650 text-white rounded-xl text-xs font-bold transition"
        >
          {vsComputer ? <Cpu className="w-4 h-4 text-cyan-400" /> : <User className="w-4 h-4 text-amber-400" />}
          Mode: {vsComputer ? 'Vs Computer' : '2 Player'}
        </button>
        <div className="text-xs font-semibold text-slate-300">
          X: <span className="text-cyan-400 font-bold">{scores.x}</span> | O: <span className="text-rose-400 font-bold">{scores.o}</span> | Draws: {scores.draws}
        </div>
      </div>

      <div className="text-lg font-bold text-white">
        {winner ? (
          <span className="text-amber-400">Winner: {winner}!</span>
        ) : isDraw ? (
          <span className="text-slate-400">It's a Draw!</span>
        ) : (
          <span>Turn: <strong className={isXNext ? 'text-cyan-400' : 'text-rose-400'}>{isXNext ? 'X Player' : vsComputer ? 'Computer (O)' : 'O Player'}</strong></span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => makeMove(idx)}
            className={`h-24 rounded-2xl text-4xl font-black flex items-center justify-center transition shadow-lg ${
              cell === 'X' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/40' :
              cell === 'O' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/40' :
              'bg-slate-800 hover:bg-slate-750 text-slate-500 border border-slate-700'
            }`}
          >
            {cell}
          </button>
        ))}
      </div>

      <button
        onClick={resetBoard}
        className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-4 h-4" /> Reset Game
      </button>
    </div>
  );
};
