import React, { useState, useEffect } from 'react';
import { Search, X, AudioWaveform } from 'lucide-react';
import { MUSIC_SOURCES, searchMusic } from '../services/musicApi';
import { TrackRow } from './TrackRow';

const FILTER_CHIPS = ['Всё', 'Треки', 'Альбомы', 'Артисты', 'Плейлисты'];
const QUICK_QUERIES = ['Пошлая Молли', 'Phonk', 'Lo-Fi', 'Synthwave', 'Drake'];

export function SearchScreen({ currentTrack, isPlaying, onPlayTrack }) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Всё');
  const [selectedSource, setSelectedSource] = useState('all');
  const [showSourceMenu, setShowSourceMenu] = useState(false);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      const data = await searchMusic(query, selectedSource);
      setResults(data);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [query, selectedSource]);

  const currentSourceObj = MUSIC_SOURCES.find((s) => s.id === selectedSource) || MUSIC_SOURCES[0];

  return (
    <div className="pb-40 pt-4 px-4 max-w-lg mx-auto min-h-screen">
      {/* Top Search Bar + Source Selector */}
      <div className="flex items-center gap-2.5 mb-3.5 relative">
        <div className="flex-1 flex items-center gap-2.5 bg-[#161618] rounded-full px-4 py-3 border border-white/[0.04]">
          <Search className="w-5 h-5 text-[#8e8e93] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск"
            className="w-full bg-transparent text-[15px] text-white placeholder-[#8e8e93] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[#8e8e93] hover:text-white"
              aria-label="Очистить"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <AudioWaveform className="w-4 h-4 text-[#8e8e93] shrink-0" />
          )}
        </div>

        {/* Orange SoundCloud-style Source Button */}
        <button
          type="button"
          onClick={() => setShowSourceMenu((v) => !v)}
          className="w-12 h-12 rounded-full bg-[#161618] border border-white/[0.04] flex items-center justify-center shrink-0 hover:bg-[#1f1f23] transition-colors"
          title={`Источник: ${currentSourceObj.name}`}
          aria-label="Выбрать источник музыки"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#ff5500">
            <path d="M11.5 8.5v7h1.2v-7h-1.2zm-2.4 1.5v5.5h1.2V10H9.1zm-2.4 1.2v4.3h1.2v-4.3H6.7zm-2.4 1.3v3h1.2v-3H4.3zm10.2-5.3c-.4 0-.8.1-1.2.2v8.1h4.8c1.4 0 2.5-1.1 2.5-2.5 0-1.3-1-2.4-2.3-2.5-.4-1.9-2-3.3-3.8-3.3z" />
          </svg>
        </button>

        {/* Source Picker Dropdown */}
        {showSourceMenu && (
          <div className="absolute right-0 top-14 z-30 w-64 bg-[#1c1c1e] border border-white/10 rounded-2xl p-1.5 shadow-2xl">
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8e8e93]">
              Источник музыки
            </div>
            {MUSIC_SOURCES.map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => {
                  setSelectedSource(src.id);
                  setShowSourceMenu(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-[14px] transition-colors ${
                  selectedSource === src.id
                    ? 'bg-white/10 text-white font-semibold'
                    : 'text-white/80 hover:bg-white/5'
                }`}
              >
                <span>{src.name}</span>
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full bg-white/10"
                  style={{ color: src.color }}
                >
                  {src.badge}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-6">
        {FILTER_CHIPS.map((chip) => {
          const active = activeFilter === chip;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => setActiveFilter(chip)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'bg-white text-black'
                  : 'bg-[#161618] text-white/90 hover:bg-[#222226]'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      {!query.trim() ? (
        <div className="mt-4">
          {/* Skeleton placeholders matching Image 2 */}
          <div className="space-y-4 mb-10 opacity-70">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between gap-3.5 px-1">
                <div className="flex items-center gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-[#141416] shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 bg-[#141416] rounded-full w-3/4" />
                    <div className="h-3 bg-[#141416] rounded-full w-1/2" />
                  </div>
                </div>
                <div className="w-10 h-5 rounded-full bg-[#141416]" />
              </div>
            ))}
          </div>

          {/* Empty state text */}
          <div className="text-center px-4">
            <h2 className="text-[18px] font-bold text-white mb-1.5">
              Найдите музыку
            </h2>
            <p className="text-[13px] text-[#8e8e93]">
              Треки, артисты, альбомы, плейлисты и тексты
            </p>

            {/* Quick search tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {QUICK_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuery(q)}
                  className="px-3.5 py-1.5 rounded-full bg-[#161618] hover:bg-[#222226] text-[12px] text-white/80 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="space-y-3 mt-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3.5 px-1 animate-pulse">
              <div className="w-12 h-12 rounded-xl bg-[#1c1c1e]" />
              <div className="space-y-2 flex-1">
                <div className="h-3.5 bg-[#1c1c1e] rounded-full w-2/3" />
                <div className="h-3 bg-[#1c1c1e] rounded-full w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16 text-[#8e8e93] text-[14px]">
          Ничего не найдено по запросу «{query}»
        </div>
      ) : (
        <div className="space-y-1">
          {results.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              onPlay={(t) => onPlayTrack(t, results)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
