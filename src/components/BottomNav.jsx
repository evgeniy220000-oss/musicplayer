import React from 'react';
import { Home, Folder, Search, Hexagon } from 'lucide-react';

export function BottomNav({ activeTab, onChangeTab }) {
  const items = [
    { id: 'home', icon: Home, label: 'Главная' },
    { id: 'library', icon: Folder, label: 'Медиатека' },
    { id: 'search', icon: Search, label: 'Поиск' },
    { id: 'settings', icon: Hexagon, label: 'Настройки' },
  ];

  return (
    <div className="fixed bottom-4 left-0 right-0 z-30 px-4 pointer-events-none">
      <nav className="max-w-lg mx-auto pointer-events-auto bg-[#161618]/90 backdrop-blur-xl border border-white/[0.06] rounded-full h-14 px-4 flex items-center justify-around shadow-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`p-2.5 rounded-full transition-all ${
                active
                  ? 'text-white scale-110'
                  : 'text-[#8e8e93] hover:text-white/80'
              }`}
              aria-label={item.label}
            >
              <Icon
                className={`w-6 h-6 ${active && item.id !== 'search' ? 'fill-white/20' : ''}`}
                strokeWidth={active ? 2.4 : 1.9}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
