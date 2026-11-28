import React from 'react';
import { Heart, HeartCrack, Play, Pause, ChevronRight, Sparkles } from 'lucide-react';
import { WaveLogo, HalftoneWave } from './HalftoneWave';
import { TrackRow } from './TrackRow';

function getGreetingPrefix() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Утро в';
  if (h >= 12 && h < 17) return 'День в';
  if (h >= 17 && h < 23) return 'Вечер в';
  return 'Ночь в';
}

export function HomeScreen({
  tracks,
  releases,
  currentTrack,
  isPlaying,
  likedIds,
  onPlayTrack,
  onTogglePlay,
  onToggleLike,
  onDislike,
  onNavigateSearch,
}) {
  const isCurrentLiked = currentTrack ? likedIds.has(currentTrack.id) : false;

  return (
    <div className="pb-44 pt-5 px-4 max-w-2xl mx-auto animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <WaveLogo className="w-9 h-9" />
          <span className="text-[15px] font-bold tracking-tight text-white/90">
            WaveMusic
          </span>
        </div>
        <button
          type="button"
          onClick={onNavigateSearch}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[12px] font-medium text-white/80 transition-all active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Моя волна</span>
        </button>
      </div>

      {/* Hero Vibe Card */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#141625] via-[#0d0e14] to-[#08080c] border border-white/[0.07] p-5 mb-8 overflow-hidden shadow-2xl">
        <div className="pointer-events-none opacity-85">
          <HalftoneWave isPlaying={isPlaying} />
        </div>

        <div className="relative z-10 flex items-end justify-between gap-4 mt-2">
          <div className="flex-1 min-w-0">
            <h1 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.06] tracking-tight text-white">
              {getGreetingPrefix()}
              <br />
              оттенках
              <br />
              вашего вкуса
            </h1>
            <p className="text-[14px] text-[#8e8e93] font-medium mt-2">
              Мой вкус · Персональный микс
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => currentTrack && onToggleLike(currentTrack.id)}
              className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.14] flex items-center justify-center text-white transition-all active:scale-90"
              aria-label="Нравится"
            >
              <Heart
                className={`w-5 h-5 transition-transform ${
                  isCurrentLiked ? 'fill-white text-white scale-110' : 'text-white'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className={`w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-90 transition-all ${
                isPlaying ? 'ring-4 ring-white/20' : ''
              }`}
              aria-label={isPlaying ? 'Пауза' : 'Играть'}
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-black text-black" />
              ) : (
                <Play className="w-7 h-7 fill-black text-black ml-1" />
              )}
            </button>

            <button
              type="button"
              onClick={onDislike}
              className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.14] flex items-center justify-center text-white/80 hover:text-white transition-all active:scale-90"
              aria-label="Не нравится"
            >
              <HeartCrack className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Недавнее Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={onNavigateSearch}
            className="flex items-center gap-1 text-[20px] font-bold text-white hover:opacity-80 transition-opacity"
          >
            <span>Недавнее</span>
            <ChevronRight className="w-5 h-5 text-[#8e8e93]" />
          </button>
          <span className="text-[12px] text-[#8e8e93] font-medium">
            {tracks.length} треков
          </span>
        </div>

        <div className="space-y-1 bg-white/[0.02] border border-white/[0.04] rounded-2xl p-2">
          {tracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              onPlay={onPlayTrack}
            />
          ))}
        </div>
      </section>

      {/* Релизы Section */}
      <section>
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="text-[20px] font-bold text-white">Релизы</h2>
        </div>

        <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2">
          {releases.map((rel) => (
            <div
              key={rel.id}
              onClick={onNavigateSearch}
              className="w-36 sm:w-40 shrink-0 cursor-pointer group"
            >
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden bg-[#18181b] mb-2 border border-white/[0.05]">
                <img
                  src={rel.cover}
                  alt={rel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="text-[14px] font-semibold text-white truncate">
                {rel.title}
              </div>
              <div className="text-[12px] text-[#8e8e93] truncate">
                {rel.artist} · {rel.year}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
