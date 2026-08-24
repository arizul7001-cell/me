import React, { useState, useEffect, useRef } from 'react';
import { AnimeGuesserQuestion } from '../types';
import fallbackQuestions from '../data/data.json';
import { Heart, Timer, Trophy, RefreshCw, CheckCircle2, XCircle, Gamepad2, Sparkles, ImageOff } from 'lucide-react';

interface AnimeGuesserGameProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const AnimeGuesserGame: React.FC<AnimeGuesserGameProps> = ({ onClose, isModal = false }) => {
  const [questions, setQuestions] = useState<AnimeGuesserQuestion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  
  // Game states: 3 lives, score, 15s timer
  const [lives, setLives] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(15);
  
  // Interaction states
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hasImageError, setHasImageError] = useState<boolean>(false);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameWon, setGameWon] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load questions from data.json
  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch('/data.json');
        if (!response.ok) throw new Error('Failed to fetch data.json');
        const json = await response.json();
        setQuestions(processQuestions(json));
      } catch (err) {
        console.warn('Loading fallback questions from src/data/data.json', err);
        setQuestions(processQuestions(fallbackQuestions as any));
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Process and format options into 4 choices
  const processQuestions = (rawQuestions: any[]): AnimeGuesserQuestion[] => {
    return rawQuestions.map((q) => {
      let opts: string[] = [];
      if (Array.isArray(q.options)) {
        opts = [...q.options];
      } else if (typeof q.options === 'string') {
        opts = q.options.split('|').map((s: string) => s.trim());
      }

      // Ensure 4 choices
      if (!opts.includes(q.answer)) {
        opts.unshift(q.answer);
      }

      const defaultFillers = ['One Piece', 'Naruto', 'Bleach', 'Dragon Ball', 'Demon Slayer', 'My Hero Academia', 'Death Note', 'Attack on Titan'];
      for (const filler of defaultFillers) {
        if (opts.length >= 4) break;
        if (!opts.includes(filler)) {
          opts.push(filler);
        }
      }

      // Slice to 4 options
      opts = opts.slice(0, 4);

      return {
        id: q.id,
        emojis: q.emojis,
        answer: q.answer,
        options: opts,
        image: q.image || ''
      };
    });
  };

  const currentQ = questions[currentIndex];

  // Helper to parse 4 options array
  const currentOptions = currentQ ? (
    Array.isArray(currentQ.options) 
      ? currentQ.options 
      : (currentQ.options as string).split('|').map(s => s.trim())
  ) : [];

  // Reset timer on new question
  useEffect(() => {
    if (loading || !currentQ || gameOver || gameWon) return;

    setTimeLeft(15);
    setIsAnswered(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setHasImageError(false);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current as NodeJS.Timeout);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, loading, gameOver, gameWon]);

  // Handle timeout (time reaches 0)
  const handleTimeOut = () => {
    if (isAnswered) return;
    setIsAnswered(true);
    setIsCorrect(false);
    setSelectedOption(null);

    setLives((prevLives) => {
      const newLives = prevLives - 1;
      if (newLives <= 0) {
        setGameOver(true);
      }
      return newLives;
    });
  };

  // Handle option selection
  const handleOptionClick = (option: string) => {
    if (isAnswered || gameOver) return;

    if (timerRef.current) clearInterval(timerRef.current);

    setIsAnswered(true);
    setSelectedOption(option);

    const correct = option === currentQ.answer;
    setIsCorrect(correct);

    if (correct) {
      setScore((prev) => prev + 100);
    } else {
      setLives((prevLives) => {
        const newLives = prevLives - 1;
        if (newLives <= 0) {
          setGameOver(true);
        }
        return newLives;
      });
    }
  };

  // Next Question or Win
  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setGameWon(true);
    }
  };

  // Restart Game
  const handleRestart = () => {
    setLives(3);
    setScore(0);
    setCurrentIndex(0);
    setGameOver(false);
    setGameWon(false);
    setIsAnswered(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setHasImageError(false);
    setTimeLeft(15);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs text-rose-300 font-heading">Асуултуудыг ачаалж байна...</p>
      </div>
    );
  }

  const isFinished = gameOver || gameWon;

  return (
    <div className={`w-full ${isModal ? '' : 'max-w-2xl mx-auto'} bg-[#120f15] border border-rose-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-white`}>
      
      {/* Game Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-rose-600 to-purple-600 text-white shadow-lg">
            <Gamepad2 className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-black tracking-wide text-white font-heading">
              ANIME GUESSER
            </h3>
            <p className="text-[11px] text-rose-400 font-semibold">
              🎮 Emoji Таавар Тоглоом
            </p>
          </div>
        </div>

        {isModal && onClose && (
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-xl bg-white/5 border border-white/10 transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* Persistent HUD (Always Visible during active game) */}
      {!isFinished && (
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 font-heading text-xs">
          {/* Score */}
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-black/40 border border-amber-500/30">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">ОНОО</span>
            <span className="text-lg font-black text-amber-400">+{score}</span>
          </div>

          {/* Lives */}
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-black/40 border border-rose-500/30">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">АМЬ</span>
            <div className="flex items-center gap-1 text-rose-500 mt-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 transition-all duration-300 ${
                    i < lives ? 'fill-rose-500 text-rose-500 scale-100' : 'text-gray-600 scale-90'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Timer */}
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-black/40 border border-indigo-500/30">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">ХУГАЦАА</span>
            <span className={`text-lg font-black ${timeLeft <= 5 ? 'text-rose-500 animate-ping' : 'text-indigo-400'}`}>
              ⏱️ {timeLeft}s
            </span>
          </div>
        </div>
      )}

      {/* Main Game Screen */}
      {!isFinished ? (
        <div className="space-y-6">
          {/* Progress Bar for Timer */}
          <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                timeLeft <= 5 ? 'bg-rose-500' : 'bg-gradient-to-r from-rose-500 to-indigo-500'
              }`}
              style={{ width: `${(timeLeft / 15) * 100}%` }}
            />
          </div>

          {/* Question Index Badge */}
          <div className="flex justify-between items-center text-xs text-gray-400 font-heading">
            <span>Асуулт {currentIndex + 1} / {questions.length}</span>
            <span className="text-rose-400 font-semibold">15 секундын хугацаатай</span>
          </div>

          {/* Emoji Box */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/15 text-center shadow-inner relative overflow-hidden">
            <div className="text-5xl sm:text-6xl tracking-widest my-2 select-none filter drop-shadow-lg animate-bounce">
              {currentQ?.emojis}
            </div>
            <p className="text-xs text-gray-300 mt-3 font-heading uppercase tracking-wider">
              Энэ ямар аниме бэ? Зөв хувилбарыг сонгоно уу.
            </p>
          </div>

          {/* Image Display Requirement (Show image ONLY after answering, if image exists and didn't error) */}
          {isAnswered && currentQ?.image && !hasImageError && (
            <div className="p-3 rounded-2xl bg-black/60 border border-rose-500/30 text-center animate-fade-in space-y-2">
              <img
                src={currentQ.image}
                alt={currentQ.answer}
                onError={() => setHasImageError(true)}
                className="max-h-[200px] w-auto mx-auto object-contain rounded-xl shadow-xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              <p className="text-[11px] text-rose-300 font-semibold font-heading">
                ✨ {currentQ.answer}
              </p>
            </div>
          )}

          {/* Options Grid (4 options) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentOptions.map((option, idx) => {
              let btnClass = "bg-white/5 border-white/10 text-gray-200 hover:bg-white/10 hover:border-white/30";

              if (isAnswered) {
                if (option === currentQ.answer) {
                  btnClass = "bg-emerald-950/90 border-emerald-500 text-emerald-200 shadow-lg shadow-emerald-950/50";
                } else if (option === selectedOption) {
                  btnClass = "bg-rose-950/90 border-rose-500 text-rose-200 shadow-lg shadow-rose-950/50";
                } else {
                  btnClass = "bg-white/5 border-white/5 text-gray-500 opacity-50";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(option)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border text-sm font-bold transition-all text-left flex items-center justify-between font-heading ${btnClass}`}
                >
                  <span>{option}</span>
                  {isAnswered && option === currentQ.answer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && option === selectedOption && option !== currentQ.answer && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Time Out Warning or Feedback */}
          {isAnswered && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-xs font-bold font-heading">
                {isCorrect ? (
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Зөв хариуллаа! +100 оноо
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> {selectedOption === null ? "Хугацаа дууслаа! -1 амь" : `Буруу! Зөв хариулт: ${currentQ.answer}`}
                  </span>
                )}
              </div>

              {/* Next Question CTA */}
              {!gameOver && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider font-heading shadow-xl transition-all"
                >
                  {currentIndex < questions.length - 1 ? "ДАРААГИЙН АСУУЛТ ↗" : "ҮР ДҮН ХАРАХ 🏆"}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Game Over or Victory Screen */
        <div className="py-8 text-center space-y-6 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500/20 to-rose-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto shadow-2xl">
            <Trophy className="w-10 h-10 animate-bounce text-amber-400" />
          </div>

          <div className="space-y-2">
            <h4 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
              {gameOver ? "ТОГЛООМ ДУУСЛАА!" : "БАЯР ХҮРГЭЕ! БҮХ АСУУЛТЫГ ДАВЛАА!"}
            </h4>
            <p className="text-xs text-gray-300 font-heading">
              {gameOver ? "Таны амь дууслаа. Дахин тоглож өөрийгөө сориорой!" : "Та анимегийн жинхэнэ мастер юм!"}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 max-w-sm mx-auto space-y-2">
            <span className="text-xs text-gray-400 uppercase font-heading">Нийт авсан оноо</span>
            <div className="text-4xl font-black text-amber-400 font-heading">
              {score} <span className="text-xs text-gray-400">оноо</span>
            </div>
          </div>

          {/* Restart Button */}
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-black text-xs uppercase tracking-widest font-heading flex items-center gap-2 shadow-2xl hover:scale-105 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>ДАХИН ТОГЛОХ</span>
            </button>
          </div>
        </div>
      )}

      {/* Image Source Footer Attribution (Requirement: "Зургийн эх сурвалж: Wikipedia") */}
      <div className="pt-4 border-t border-white/10 text-center">
        <p className="text-[10px] text-gray-500 italic">
          Зургийн эх сурвалж: Wikipedia
        </p>
      </div>

    </div>
  );
};
