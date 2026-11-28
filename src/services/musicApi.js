// Music Sources: iTunes Search API, Audius Discovery API, and Curated Local Catalog

export const MUSIC_SOURCES = [
  { id: 'all', name: 'Все источники', badge: 'ALL', color: '#ffffff' },
  { id: 'itunes', name: 'Apple Music / iTunes', badge: 'iTunes', color: '#fa243c' },
  { id: 'audius', name: 'Audius (Полные треки)', badge: 'Audius', color: '#cc0fe0' },
  { id: 'soundcloud', name: 'SoundCloud / Mixes', badge: 'SC', color: '#ff5500' },
];

// Curated initial tracks matching the app's aesthetic
export const INITIAL_TRACKS = [
  {
    id: 'local-1',
    title: 'Пошлая Молли - Райские цветы (F2pos remix)',
    artist: 'F2pos',
    album: 'Райские цветы (Remix)',
    duration: 147,
    cover: 'https://images.unsplash.com/photo-1614613535708-5a74a9087596?w=400&h=400&fit=crop',
    source: 'soundcloud',
    streamUrl: null, // Will auto-resolve or use synth fallback
    lyrics: [
      'Райские цветы расцветают в темноте,',
      'Мы бежим по крышам в этой пустоте.',
      'Звёзды падают на тёплый асфальт,',
      'Этот вечер точно не вернуть назад.',
    ],
  },
  {
    id: 'local-2',
    title: '#HABIBATI (feat. HOFMANNITA)',
    artist: 'ПОШЛАЯ МОЛЛИ, HOFMANNITA',
    album: 'PAYCHECK',
    duration: 153,
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    source: 'itunes',
    streamUrl: null,
    lyrics: [
      'Ночной город светит неоном в окно,',
      'Мы танцуем так, будто всё равно.',
    ],
  },
  {
    id: 'local-3',
    title: 'ШКОЛЬНИК (feat. Молодой Платон)',
    artist: 'Пошлая Молли, Молодой Платон',
    album: 'Контракт',
    duration: 133,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
    source: 'itunes',
    streamUrl: null,
    lyrics: [
      'Звонок на перемену, рюкзак на плечо,',
      'Завтра будет лучше, чем было ещё.',
    ],
  },
  {
    id: 'local-4',
    title: 'Контракт',
    artist: 'ПОШЛАЯ МОЛЛИ',
    album: 'Контракт',
    duration: 202,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop',
    source: 'itunes',
    streamUrl: null,
    lyrics: [
      'Подписан контракт с самим собой,',
      'Музыка звучит над ночной рекой.',
    ],
  },
  {
    id: 'local-5',
    title: 'Дом Периньон (feat. Элджей)',
    artist: 'Пошлая Молли, Элджей',
    album: 'Сингл',
    duration: 165,
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    source: 'itunes',
    streamUrl: null,
    lyrics: [
      'Огни большого города манят нас,',
      'Пульс ускоряется в этот час.',
    ],
  },
];

export const INITIAL_RELEASES = [
  {
    id: 'rel-1',
    title: 'Вечерний Вайб',
    artist: 'Мой вкус',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop',
    year: '2026',
  },
  {
    id: 'rel-2',
    title: 'Ночной Драйв',
    artist: 'F2pos',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    year: '2026',
  },
  {
    id: 'rel-3',
    title: 'Неоновые Сны',
    artist: 'Synthwave Collective',
    cover: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop',
    year: '2025',
  },
  {
    id: 'rel-4',
    title: 'Midnight Echoes',
    artist: 'Lo-Fi Beats',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
    year: '2026',
  },
];

export function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export async function searchItunes(query, limit = 20) {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('iTunes API error');
    const data = await res.json();
    return (data.results || [])
      .filter((item) => item.previewUrl)
      .map((item) => ({
        id: `itunes-${item.trackId}`,
        title: item.trackName,
        artist: item.artistName,
        album: item.collectionName || 'Сингл',
        duration: Math.round((item.trackTimeMillis || 30000) / 1000),
        cover: (item.artworkUrl100 || '').replace('100x100bb', '600x600bb'),
        source: 'itunes',
        streamUrl: item.previewUrl,
        isPreview: true,
      }));
  } catch (err) {
    console.warn('iTunes search failed:', err);
    return [];
  }
}

export async function searchAudius(query, limit = 15) {
  try {
    const url = `https://discoveryprovider.audius.co/v1/tracks/search?query=${encodeURIComponent(query)}&app_name=WaveMusic`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Audius API error');
    const data = await res.json();
    return (data.data || []).slice(0, limit).map((item) => ({
      id: `audius-${item.id}`,
      title: item.title,
      artist: item.user?.name || item.user?.handle || 'Unknown Artist',
      album: item.mood || 'Audius',
      duration: item.duration || 180,
      cover:
        item.artwork?.['480x480'] ||
        item.artwork?.['150x150'] ||
        'https://images.unsplash.com/photo-1614613535708-5a74a9087596?w=400&h=400&fit=crop',
      source: 'audius',
      streamUrl: `https://discoveryprovider.audius.co/v1/tracks/${item.id}/stream?app_name=WaveMusic`,
      isPreview: false,
    }));
  } catch (err) {
    console.warn('Audius search failed:', err);
    return [];
  }
}

export async function searchMusic(query, source = 'all') {
  if (!query || !query.trim()) return [];
  const q = query.trim();

  if (source === 'itunes') {
    return await searchItunes(q, 25);
  }
  if (source === 'audius' || source === 'soundcloud') {
    const audiusResults = await searchAudius(q, 20);
    if (audiusResults.length > 0) return audiusResults;
    return await searchItunes(q, 15);
  }

  // 'all': query both iTunes and Audius in parallel
  const [itunesRes, audiusRes] = await Promise.all([
    searchItunes(q, 15),
    searchAudius(q, 10),
  ]);

  // Interleave results
  const combined = [];
  const maxLen = Math.max(itunesRes.length, audiusRes.length);
  for (let i = 0; i < maxLen; i++) {
    if (itunesRes[i]) combined.push(itunesRes[i]);
    if (audiusRes[i]) combined.push(audiusRes[i]);
  }
  return combined;
}
