import React, { useState, useRef } from 'react';
import { Swords, Maximize2, ExternalLink, RefreshCw, Sparkles, Shield, Zap, Keyboard } from 'lucide-react';

interface StreetFighterGameProps {
  isModal?: boolean;
  onClose?: () => void;
}

export const StreetFighterGame: React.FC<StreetFighterGameProps> = ({ isModal = false, onClose }) => {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const iframeContainerRef = useRef<HTMLDivElement>(null);

  const gameUrl = 'https://vibe-fighter-lake.vercel.app/';

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleFullscreen = () => {
    if (iframeContainerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        iframeContainerRef.current.requestFullscreen().catch((err) => {
          console.error("Fullscreen error:", err);
        });
      }
    }
  };

  return (
    <div className={`w-full ${isModal ? '' : 'max-w-5xl mx-auto'} bg-[#120f17] border border-rose-500/30 rounded-3xl p-4 sm:p-7 shadow-2xl space-y-5 text-white animate-fade-in`}>
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-amber-600 text-white shadow-lg shadow-rose-950/60">
            <Swords className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black tracking-wide text-white font-heading">
                STREET FIGHTER (VIBE FIGHTER)
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-black bg-rose-600 text-white rounded-md uppercase tracking-wider font-heading">
                LIVE GAME
              </span>
            </div>
            <p className="text-xs text-rose-400 font-semibold">
              🥊 Б. Ариунжины бүтээсэн 2D тулаант веб тоглоом
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleReload}
            title="Тоглоомыг дахин ачаалах"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all text-xs font-bold font-heading flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Шинэчлэх</span>
          </button>

          <button
            onClick={handleFullscreen}
            title="Дэлгэц дүүрэн тоглох"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all text-xs font-bold font-heading flex items-center gap-1.5"
          >
            <Maximize2 className="w-4 h-4" />
            <span className="hidden sm:inline">Дэлгэц дүүргэх</span>
          </button>

          <a
            href={gameUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white transition-all text-xs font-black uppercase tracking-wider font-heading flex items-center gap-1.5 shadow-lg shadow-rose-950/40"
          >
            <span>Шинэ таб дээр нээх</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {isModal && onClose && (
            <button
              onClick={onClose}
              className="p-2.5 text-gray-400 hover:text-white rounded-xl bg-white/5 border border-white/10 transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Embedded Game Stage Canvas / Iframe container */}
      <div
        ref={iframeContainerRef}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[380px] sm:min-h-[500px] bg-black rounded-2xl overflow-hidden border-2 border-rose-500/40 shadow-inner flex items-center justify-center group"
      >
        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0e0c12]/95 backdrop-blur-md space-y-4">
            <div className="relative">
              <div className="w-14 h-14 border-4 border-rose-500/30 border-t-rose-500 rounded-full animate-spin"></div>
              <Swords className="w-6 h-6 text-rose-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-sm font-black text-white font-heading tracking-wider">
                VIBE FIGHTER ТОГЛООМ АЧААЛЖ БАЙНА...
              </p>
              <p className="text-xs text-gray-400">
                https://vibe-fighter-lake.vercel.app/
              </p>
            </div>
          </div>
        )}

        {/* Live Iframe */}
        <iframe
          key={iframeKey}
          src={gameUrl}
          title="Street Fighter - Vibe Fighter"
          className="w-full h-full border-0 rounded-2xl"
          allow="autoplay; fullscreen; gamepad; focus-without-user-activation"
          onLoad={() => setIsLoading(false)}
        />
      </div>

      {/* Control Instruction Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-white/5">
          <Keyboard className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-white font-heading">Тоглоомын удирдлага</div>
            <div className="text-[11px] text-gray-400">W, A, S, D эсвэл Сумтай товчнууд, Space</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-white/5">
          <Zap className="w-5 h-5 text-rose-400 shrink-0" />
          <div>
            <div className="font-bold text-white font-heading">Цохилт & Комбо</div>
            <div className="text-[11px] text-gray-400">Тулааны тусгай цохилтууд хийнэ</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-white/5">
          <Shield className="w-5 h-5 text-indigo-400 shrink-0" />
          <div>
            <div className="font-bold text-white font-heading">2 Тоглогч / Бодит тулаан</div>
            <div className="text-[11px] text-gray-400">Найзтайгаа эсвэл компьютертэй тоглоно</div>
          </div>
        </div>
      </div>
    </div>
  );
};
