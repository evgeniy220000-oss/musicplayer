import React, { useState } from 'react';
import { ListFilter, ArrowUpDown, Search, Plus, Heart, Download, ChevronLeft } from 'lucide-react';
import { TrackRow } from './TrackRow';

const TABS = ['Все', 'Плейлисты', 'Альбомы', 'Исполнители'];

function pluralTracks(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} трек`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} трека`;
  return `${n} треков`;
}

export function LibraryScreen({
  allTracks,
  likedIds,
  downloadedIds,
  currentTrack,
  isPlaying,
  onPlayTrack,
  onNavigateSearch,
}) {
  const [activeTab, setActiveTab] = useState('Плейлисты');
  const [openedCollection, setOpenedCollection] = useState(null); // 'liked' | 'downloaded' | null

  const likedTracks = allTracks.filter((t) => likedIds.has(t.id));
  const downloadedTracks = allTracks.filter((t) => downloadedIds.has(t.id));

  if (openedCollection) {
    const list = openedCollection === 'liked' ? likedTracks : downloadedTracks;
    const title = openedCollection === 'liked' ? 'Любимые' : 'Скачанные';

    return (
      <div className="pb-40 pt-4 px-4 max-w-lg mx-auto min-h-screen">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => setOpenedCollection(null)}
            className="w-10 h-10 rounded-full bg-[#161618] flex items-center justify-center text-white hover:bg-[#222226]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[22px] font-bold text-white">{title}</h1>
            <p className="text-[13px] text-[#8e8e93]">{pluralTracks(list.length)}</p>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="text-center py-20 text-[#8e8e93] text-[14px]">
            Пока пусто. Нажмите {openedCollection === 'liked' ? '❤️' : '⬇️'} на любом треке.
          </div>
        ) : (
          <div className="space-y-1">
            {list.map((track) => (
              <TrackRow
                key={track.id}
                track={track}
                isCurrent={currentTrack?.id === track.id}
                isPlaying={isPlaying}
                onPlay={(t) => onPlayTrack(t, list)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pb-40 pt-4 px-4 max-w-lg mx-auto min-h-screen">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3 bg-[#161618] rounded-full px-4 py-2.5">
          <ListFilter className="w-5 h-5 text-white/90" />
          <ArrowUpDown className="w-4 h-4 text-white/90" />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onNavigateSearch}
            className="w-11 h-11 rounded-full bg-[#161618] flex items-center justify-center text-white hover:bg-[#222226] transition-colors"
            aria-label="Поиск"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onNavigateSearch}
            className="w-11 h-11 rounded-full bg-[#161618] flex items-center justify-center text-white hover:bg-[#222226] transition-colors"
            aria-label="Создать плейлист"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-5 overflow-x-auto no-scrollbar mb-6">
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`text-[22px] font-bold whitespace-nowrap transition-colors ${
                active ? 'text-white' : 'text-[#52525b] hover:text-[#8e8e93]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        {/* Любимые */}
        <div
          onClick={() => setOpenedCollection('liked')}
          className="cursor-pointer group"
        >
          <div className="aspect-square rounded-2xl bg-[#121214] border border-white/[0.04] p-4 flex items-end group-hover:bg-[#18181b] transition-colors mb-2.5">
            <Heart className="w-7 h-7 fill-white text-white" />
          </div>
          <div className="text-[15px] font-semibold text-white">Любимые</div>
          <div className="text-[13px] text-[#8e8e93] mt-0.5">
            {pluralTracks(likedTracks.length)}
          </div>
        </div>

        {/* Скачанные */}
        <div
          onClick={() => setOpenedCollection('downloaded')}
          className="cursor-pointer group"
        >
          <div className="aspect-square rounded-2xl bg-[#121214] border border-white/[0.04] p-4 flex items-end group-hover:bg-[#18181b] transition-colors mb-2.5">
            <Download className="w-7 h-7 text-white" />
          </div>
          <div className="text-[15px] font-semibold text-white">Скачанные</div>
          <div className="text-[13px] text-[#8e8e93] mt-0.5">
            {pluralTracks(downloadedTracks.length)}
          </div>
        </div>
      </div>
    </div>
  );
}
