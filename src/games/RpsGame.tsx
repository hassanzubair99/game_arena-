import React, { useState } from 'react';
import { Scissors, Trophy, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const RpsGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [computerChoice, setComputerChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string>('Make your choice!');
  const [scores, setScores] = useState({ player: 0, computer: 0, draws: 0 });

  const choices = ['Rock', 'Paper', 'Scissors'];

  const playRound = (choice: string) => {
    soundManager.playClick();
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) {
      setResult("It's a Draw!");
      soundManager.playLose();
      setScores(s => ({ ...s, draws: s.draws + 1 }));
    } else if (
      (choice === 'Rock' && compChoice === 'Scissors') ||
      (choice === 'Paper' && compChoice === 'Rock') ||
      (choice === 'Scissors' && compChoice === 'Paper')
    ) {
      setResult('You Win this Round!');
      soundManager.playWin();
      setScores(s => ({ ...s, player: s.player + 1 }));
      updateScore(gameId, 100, 15);
    } else {
      setResult('Computer Wins this Round!');
      soundManager.playLose();
      setScores(s => ({ ...s, computer: s.computer + 1 }));
    }
  };

  const resetGame = () => {
    soundManager.playClick();
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('Make your choice!');
    setScores({ player: 0, computer: 0, draws: 0 });
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 p-4 rounded-2xl border border-slate-700 text-xs font-bold text-white">
        <span>Player: <strong className="text-cyan-400">{scores.player}</strong></span>
        <span>Draws: {scores.draws}</span>
        <span>Computer: <strong className="text-rose-400">{scores.computer}</strong></span>
      </div>

      <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xl font-black text-white mb-2">{result}</h3>
        <div className="flex justify-around items-center py-4 text-sm text-slate-400">
          <div>Player: <strong className="text-white text-lg">{playerChoice || '-'}</strong></div>
          <div>VS</div>
          <div>Computer: <strong className="text-white text-lg">{computerChoice || '-'}</strong></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <button onClick={() => playRound('Rock')} className="p-4 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-2xl font-bold text-white transition transform hover:scale-105">
          ✊ Rock
        </button>
        <button onClick={() => playRound('Paper')} className="p-4 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-2xl font-bold text-white transition transform hover:scale-105">
          ✋ Paper
        </button>
        <button onClick={() => playRound('Scissors')} className="p-4 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-2xl font-bold text-white transition transform hover:scale-105">
          ✌️ Scissors
        </button>
      </div>

      <button onClick={resetGame} className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl transition flex items-center justify-center gap-2">
        <RotateCcw className="w-4 h-4" /> Reset Scores
      </button>
    </div>
  );
};
