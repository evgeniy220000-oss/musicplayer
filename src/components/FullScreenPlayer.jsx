import React, { useState } from 'react';
import {
  ChevronDown,
  MoreVertical,
  AudioWaveform,
  Repeat,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Shuffle,
  Heart,
  HeartCrack,
  Download,
  Check,
} from 'lucide-react';
import { formatTime } from '../services/musicApi';
import { AudioVisualizer } from './AudioVisualizer';

export function FullScreenPlayer({
  track,
  nextTrack,
  queueCount,
  isPlaying,
  currentTime,
  duration,
  isLiked,
  isDownloaded,
  repeatMode,
  shuffleMode,
  playbackRate,
  onClose,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleLike,
  onDislike,
  onToggleDownload,
  onToggleRepeat,
  onToggleShuffle,
  onCycleRate,
}) {
  const [showLyrics, setShowLyrics] = useState(false);

  if (!track) return null;

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#111629] via-[#07090f] to-black flex flex-col justify-between px-5 pt-4 pb-6 overflow-y-auto animate-slide-up">
      <AudioVisualizer isPlaying={isPlaying} playbackRate={playbackRate} />
      <div className="relative z-10 max-w-md w-full mx-auto flex flex-col flex-1 justify-between">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={onClose}
            className="p-2 -ml-2 text-white/90 hover:text-white transition-colors"
            aria-label="Свернуть плеер"
          >
            <ChevronDown className="w-7 h-7" />
          </button>

          <div className="flex items-center gap-2 bg-white/[0.08] backdrop-blur-md rounded-full px-3 py-1.5">
            <AudioWaveform className="w-4 h-4 text-white/80" />
            <img
              src={track.cover}
              alt=""
              className="w-5 h-5 rounded-md object-cover"
            />
            <span className="text-[13px] font-medium text-white">Мой вкус</span>
            <span className="w-5 h-5 rounded-full bg-white text-black text-[11px] font-bold flex items-center justify-center">
              {queueCount}
            </span>
          </div>

          <button
            type="button"
            className="p-2 -mr-2 text-white/80 hover:text-white transition-colors"
            aria-label="Опции"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Cover Art or Lyrics */}
        <div className="my-auto py-2">
          <div className="relative w-full max-w-[330px] aspect-square mx-auto rounded-2xl overflow-hidden shadow-2xl bg-[#18181b]">
            <img
              src={track.cover}
              alt={track.title}
              className={`w-full h-full object-cover transition-all duration-300 ${
                showLyrics ? 'blur-xl scale-110 opacity-35' : ''
              }`}
            />
            {showLyrics && (
              <div className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center overflow-y-auto">
                <div className="text-[12px] uppercase tracking-widest text-white/50 mb-3">
                  Текст трека
                </div>
                {track.lyrics && track.lyrics.length > 0 ? (
                  <div className="space-y-3 text-[17px] font-semibold text-white leading-relaxed">
                    {track.lyrics.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-[15px] text-white/70">
                    Текст для этого трека пока недоступен.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Track Info + Progress + Controls */}
        <div className="mt-4">
          <div className="mb-4">
            <h2 className="text-[22px] font-bold text-white truncate">
              {track.title}
            </h2>
            <div className="flex items-center gap-2 mt-1.5">
              <img
                src={track.cover}
                alt=""
                className="w-5 h-5 rounded-full object-cover"
              />
              <span className="text-[14px] text-[#a1a1aa] font-medium truncate">
                {track.artist}
              </span>
            </div>
          </div>

          {/* Seek Slider */}
          <div className="mb-2">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="w-full player-slider"
              style={{
                background: `linear-gradient(to right, #ffffff ${progressPercent}%, rgba(255,255,255,0.2) ${progressPercent}%)`,
                height: '4px',
                borderRadius: '9999px',
              }}
            />
          </div>

          {/* Timestamps + Next Up Pill */}
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="text-[12px] text-[#8e8e93] font-medium tabular-nums">
              {formatTime(currentTime)}
            </span>

            {nextTrack && (
              <button
                type="button"
                onClick={onNext}
                className="flex items-center gap-2 bg-[#161618] hover:bg-[#222226] rounded-full px-3 py-1 max-w-[210px] transition-colors"
              >
                <img
                  src={nextTrack.cover}
                  alt=""
                  className="w-4 h-4 rounded-sm object-cover shrink-0"
                />
                <span className="text-[12px] text-white/90 truncate">
                  Далее: {nextTrack.title}
                </span>
              </button>
            )}

            <span className="text-[12px] text-[#8e8e93] font-medium tabular-nums">
              {formatTime(duration)}
            </span>
          </div>

          {/* Main Controls Pill */}
          <div className="bg-[#161618] rounded-full py-3.5 px-6 flex items-center justify-between mb-3.5">
            <button
              type="button"
              onClick={onToggleRepeat}
              className={`p-2 transition-colors ${
                repeatMode ? 'text-white' : 'text-[#8e8e93] hover:text-white'
              }`}
              aria-label="Повтор"
            >
              <Repeat className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onPrev}
              className="p-2 text-white hover:scale-110 active:scale-95 transition-transform"
              aria-label="Предыдущий трек"
            >
              <SkipBack className="w-7 h-7 fill-white" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="p-2 text-white hover:scale-110 active:scale-95 transition-transform"
              aria-label={isPlaying ? 'Пауза' : 'Играть'}
            >
              {isPlaying ? (
                <Pause className="w-9 h-9 fill-white" />
              ) : (
                <Play className="w-9 h-9 fill-white ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              className="p-2 text-white hover:scale-110 active:scale-95 transition-transform"
              aria-label="Следующий трек"
            >
              <SkipForward className="w-7 h-7 fill-white" />
            </button>

            <button
              type="button"
              onClick={onToggleShuffle}
              className={`p-2 transition-colors ${
                shuffleMode ? 'text-white' : 'text-[#8e8e93] hover:text-white'
              }`}
              aria-label="Перемешать"
            >
              <Shuffle className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Action Pills */}
          <div className="flex items-center justify-between">
            <div className="bg-[#161618] rounded-full px-4 py-2.5 flex items-center gap-5">
              <button
                type="button"
                onClick={() => onToggleLike(track.id)}
                className="text-white hover:scale-110 transition-transform"
                aria-label="Нравится"
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-white text-white' : ''}`} />
              </button>
              <button
                type="button"
                onClick={onDislike}
                className="text-white/80 hover:text-white hover:scale-110 transition-transform"
                aria-label="Не нравится"
              >
                <HeartCrack className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onToggleDownload(track.id)}
                className="text-white/80 hover:text-white hover:scale-110 transition-transform"
                aria-label="Скачать"
              >
                {isDownloaded ? (
                  <Check className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="bg-[#161618] rounded-full px-4 py-2.5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowLyrics((v) => !v)}
                className={`text-[15px] font-bold transition-colors ${
                  showLyrics ? 'text-white' : 'text-[#8e8e93] hover:text-white'
                }`}
                aria-label="Текст"
              >
                T
              </button>
              <button
                type="button"
                onClick={onCycleRate}
                className="text-[14px] font-semibold text-white hover:opacity-80 transition-opacity tabular-nums"
                aria-label="Скорость воспроизведения"
              >
                {playbackRate}x
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
