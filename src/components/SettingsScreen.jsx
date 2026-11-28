import React from 'react';
import { CheckCircle2, Radio, Sparkles, Volume2 } from 'lucide-react';
import { MUSIC_SOURCES } from '../services/musicApi';

export function SettingsScreen({ playbackRate, onChangeRate }) {
  return (
    <div className="pb-40 pt-6 px-4 max-w-lg mx-auto min-h-screen">
      <h1 className="text-[26px] font-extrabold text-white mb-6">Настройки</h1>

      {/* Connected Music Sources */}
      <div className="mb-7">
        <div className="text-[13px] font-semibold uppercase tracking-wider text-[#8e8e93] mb-3">
          Подключённые источники
        </div>
        <div className="bg-[#121214] rounded-2xl border border-white/[0.05] divide-y divide-white/[0.05]">
          {MUSIC_SOURCES.filter((s) => s.id !== 'all').map((src) => (
            <div key={src.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5"
                  style={{ color: src.color }}
                >
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[15px] font-medium text-white">{src.name}</div>
                  <div className="text-[12px] text-[#8e8e93]">Активен · Потоковое аудио</div>
                </div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Playback Speed */}
      <div className="mb-7">
        <div className="text-[13px] font-semibold uppercase tracking-wider text-[#8e8e93] mb-3">
          Скорость воспроизведения
        </div>
        <div className="bg-[#121214] rounded-2xl border border-white/[0.05] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-white/80" />
            <span className="text-[15px] font-medium text-white">Скорость по умолчанию</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[0.75, 1, 1.25, 1.5].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => onChangeRate(rate)}
                className={`px-2.5 py-1 rounded-full text-[12px] font-semibold transition-colors ${
                  playbackRate === rate
                    ? 'bg-white text-black'
                    : 'bg-[#1c1c1e] text-[#a1a1aa] hover:text-white'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-[#121214] rounded-2xl border border-white/[0.05] p-4 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-white/80 shrink-0" />
        <div className="text-[13px] text-[#8e8e93]">
          WaveMusic — музыкальный плеер с поддержкой iTunes, Audius и встроенного аудио-синтезатора.
        </div>
      </div>
    </div>
  );
}
