import React from 'react';
import { Heart, Play, Pause } from 'lucide-react';

export function MiniPlayer({
  track,
  isPlaying,
  isLiked,
  onTogglePlay,
  onToggleLike,
  onOpenFull,
}) {
  if (!track) return null;

  return (
    <div className="fixed bottom-[82px] left-0 right-0 z-30 px-4 pointer-events-none">
      <div
        onClick={onOpenFull}
        className="max-w-lg mx-auto pointer-events-auto bg-[#161618]/95 backdrop-blur-xl border border-white/[0.07] rounded-full p-1.5 pr-3.5 flex items-center gap-3 shadow-2xl cursor-pointer hover:bg-[#1c1c20] transition-colors"
      >
        <img
          src={track.cover}
          alt={track.title}
          className={`w-10 h-10 rounded-full object-cover shrink-0 bg-[#27272a] transition-all duration-500 ${
            isPlaying ? 'animate-spin-slow ring-2 ring-white/25' : ''
          }`}
        />

        <div className="flex-1 min-w-0">
          <div className="text-[14px] font-medium text-white truncate">
            {track.title}
          </div>
          <div className="text-[12px] text-[#8e8e93] truncate">
            {track.artist}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(track.id);
            }}
            className="p-1.5 text-white/90 hover:scale-110 transition-transform"
            aria-label="Нравится"
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-white text-white' : 'text-white'}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            aria-label={isPlaying ? 'Пауза' : 'Играть'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-white text-white" />
            ) : (
              <Play className="w-5 h-5 fill-white text-white ml-0.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
