import React from 'react';
import { MoreVertical, Play, Pause } from 'lucide-react';
import { formatTime } from '../services/musicApi';

export function TrackRow({ track, isCurrent, isPlaying, onPlay, onMenu }) {
  return (
    <div
      onClick={() => onPlay(track)}
      className={`group flex items-center gap-3.5 py-2 px-1.5 rounded-2xl cursor-pointer transition-all duration-150 active:scale-[0.98] ${
        isCurrent ? 'bg-white/[0.08]' : 'hover:bg-white/[0.05] active:bg-white/[0.09]'
      }`}
    >
      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#18181b] shrink-0">
        <img
          src={track.cover}
          alt={track.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {isCurrent && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            {isPlaying ? (
              <div className="flex items-end gap-[3px] h-4">
                <span className="w-[3px] bg-white rounded-full animate-eq-1" />
                <span className="w-[3px] bg-white rounded-full animate-eq-2" />
                <span className="w-[3px] bg-white rounded-full animate-eq-3" />
              </div>
            ) : (
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            )}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className={`text-[15px] font-medium truncate ${isCurrent ? 'text-white' : 'text-white/95'}`}>
          {track.title}
        </div>
        <div className="text-[13px] text-[#8e8e93] truncate mt-0.5">
          {track.artist}
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <span className="bg-[#18181b] text-[#a1a1aa] text-[12px] font-medium px-2.5 py-1 rounded-full">
          {formatTime(track.duration)}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onMenu) onMenu(track);
          }}
          className="p-1.5 text-[#8e8e93] hover:text-white rounded-full transition-colors"
          aria-label="Меню трека"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
