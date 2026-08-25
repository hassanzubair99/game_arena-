import React, { useState, useEffect } from 'react';
import { Brain, Trophy, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const emojis = ['🎮', '🚀', '⭐', '💎', '🔥', '👾', '⚡', '🏆'];

  const initGame = () => {
    const deck = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(deck);
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2) return;
    const clickedCard = cards.find(c => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    soundManager.playClick();
    const newCards = cards.map(c => c.id === id ? { ...c, isFlipped: true } : c);
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = newCards.find(c => c.id === firstId);
      const secondCard = newCards.find(c => c.id === secondId);

      if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
        soundManager.playCoin();
        setCards(prev => prev.map(c => c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c));
        setFlippedCards([]);

        // Check win
        setTimeout(() => {
          if (newCards.filter(c => !c.isMatched).length <= 2) {
            setIsWon(true);
            soundManager.playWin();
            const score = Math.max(100, 1000 - moves * 30);
            updateScore(gameId, score, 25);
          }
        }, 300);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c));
          setFlippedCards([]);
        }, 900);
      }
    }
  };

  return (
    <div className="text-center space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <Brain className="w-5 h-5 text-cyan-400" /> Moves: <span className="text-cyan-400">{moves}</span>
        </div>
        <button
          onClick={initGame}
          className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart
        </button>
      </div>

      {isWon ? (
        <div className="bg-slate-800/90 border border-cyan-500/40 rounded-3xl p-8 space-y-4">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
          <h3 className="text-2xl font-black text-white">Victory! Memory Mastered!</h3>
          <p className="text-sm text-slate-300">Completed in {moves} moves.</p>
          <button
            onClick={initGame}
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow transition"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`h-20 rounded-2xl text-3xl flex items-center justify-center transition transform duration-300 shadow-lg ${
                card.isFlipped || card.isMatched
                  ? 'bg-slate-800 border-2 border-cyan-500/60 rotate-0'
                  : 'bg-gradient-to-tr from-indigo-900 to-slate-800 border border-slate-700 hover:scale-105'
              }`}
            >
              {card.isFlipped || card.isMatched ? card.emoji : '❓'}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
