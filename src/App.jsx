import React, { useState, useRef, useEffect, useCallback } from 'react';
import { INITIAL_TRACKS, INITIAL_RELEASES } from './services/musicApi';
import { synthFallback } from './services/synthFallback';
import { HomeScreen } from './components/HomeScreen';
import { SearchScreen } from './components/SearchScreen';
import { LibraryScreen } from './components/LibraryScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { MiniPlayer } from './components/MiniPlayer';
import { BottomNav } from './components/BottomNav';
import { FullScreenPlayer } from './components/FullScreenPlayer';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [queue, setQueue] = useState(INITIAL_TRACKS);
  const [allKnownTracks, setAllKnownTracks] = useState(INITIAL_TRACKS);
  const [currentTrack, setCurrentTrack] = useState(INITIAL_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(INITIAL_TRACKS[0].duration);
  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState(false);

  const [likedIds, setLikedIds] = useState(() => new Set(['local-1']));
  const [downloadedIds, setDownloadedIds] = useState(() => new Set());
  const [repeatMode, setRepeatMode] = useState(false);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  const audioRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const stopFallbackTimer = () => {
    if (fallbackTimerRef.current) {
      clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    synthFallback.stop();
  };

  const playTrack = useCallback(
    (track, newQueue = null) => {
      if (newQueue && Array.isArray(newQueue) && newQueue.length > 0) {
        setQueue(newQueue);
        setAllKnownTracks((prev) => {
          const map = new Map(prev.map((t) => [t.id, t]));
          newQueue.forEach((t) => map.set(t.id, t));
          return Array.from(map.values());
        });
      }

      if (currentTrack?.id === track.id) {
        setIsPlaying((p) => !p);
        return;
      }

      setCurrentTrack(track);
      setCurrentTime(0);
      setDuration(track.duration || 30);
      setIsPlaying(true);
    },
    [currentTrack]
  );

  const handleNext = useCallback(() => {
    if (queue.length === 0) return;
    if (shuffleMode && queue.length > 1) {
      const others = queue.filter((t) => t.id !== currentTrack?.id);
      const rand = others[Math.floor(Math.random() * others.length)];
      if (rand) {
        setCurrentTrack(rand);
        setCurrentTime(0);
        setDuration(rand.duration || 30);
        setIsPlaying(true);
      }
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const nextIdx = idx >= 0 && idx + 1 < queue.length ? idx + 1 : 0;
    const next = queue[nextIdx];
    setCurrentTrack(next);
    setCurrentTime(0);
    setDuration(next.duration || 30);
    setIsPlaying(true);
  }, [queue, currentTrack, shuffleMode]);

  const handlePrev = useCallback(() => {
    if (currentTime > 3) {
      setCurrentTime(0);
      if (audioRef.current && currentTrack?.streamUrl) {
        audioRef.current.currentTime = 0;
      }
      return;
    }
    if (queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const prevIdx = idx > 0 ? idx - 1 : queue.length - 1;
    const prev = queue[prevIdx];
    setCurrentTrack(prev);
    setCurrentTime(0);
    setDuration(prev.duration || 30);
    setIsPlaying(true);
  }, [queue, currentTrack, currentTime]);

  // Sync audio element or synth fallback with isPlaying & currentTrack
  useEffect(() => {
    const audio = audioRef.current;
    stopFallbackTimer();

    if (!currentTrack) return;

    if (currentTrack.streamUrl) {
      if (audio) {
        if (audio.src !== currentTrack.streamUrl) {
          audio.src = currentTrack.streamUrl;
        }
        audio.playbackRate = playbackRate;
        if (isPlaying) {
          audio.play().catch((err) => {
            console.warn('Audio play blocked or failed, using fallback:', err);
          });
        } else {
          audio.pause();
        }
      }
    } else {
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
      }
      if (isPlaying) {
        synthFallback.start();
        fallbackTimerRef.current = setInterval(() => {
          setCurrentTime((prev) => {
            const next = prev + 1 * playbackRate;
            if (next >= (currentTrack.duration || 147)) {
              if (repeatMode) return 0;
              handleNext();
              return 0;
            }
            return next;
          });
        }, 1000);
      }
    }

    return () => {
      stopFallbackTimer();
    };
  }, [currentTrack, isPlaying, playbackRate, repeatMode, handleNext]);

  const handleSeek = (time) => {
    setCurrentTime(time);
    if (audioRef.current && currentTrack?.streamUrl) {
      audioRef.current.currentTime = time;
    }
  };

  const toggleLike = (id) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleDownload = (id) => {
    setDownloadedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const cycleRate = () => {
    const rates = [0.75, 1, 1.25, 1.5];
    const idx = rates.indexOf(playbackRate);
    setPlaybackRate(rates[(idx + 1) % rates.length]);
  };

  // Keyboard shortcuts for desktop
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const currentIdx = queue.findIndex((t) => t.id === currentTrack?.id);
  const nextTrack =
    queue.length > 1
      ? queue[(currentIdx + 1) % queue.length]
      : null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => {
          if (e.target.duration && !isNaN(e.target.duration)) {
            setDuration(e.target.duration);
          }
        }}
        onEnded={() => {
          if (repeatMode && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
          } else {
            handleNext();
          }
        }}
      />

      {/* Active Screen */}
      {activeTab === 'home' && (
        <HomeScreen
          tracks={INITIAL_TRACKS}
          releases={INITIAL_RELEASES}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          likedIds={likedIds}
          onPlayTrack={(t) => playTrack(t, INITIAL_TRACKS)}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onToggleLike={toggleLike}
          onDislike={handleNext}
          onNavigateSearch={() => setActiveTab('search')}
        />
      )}

      {activeTab === 'search' && (
        <SearchScreen
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onPlayTrack={playTrack}
        />
      )}

      {activeTab === 'library' && (
        <LibraryScreen
          allTracks={allKnownTracks}
          likedIds={likedIds}
          downloadedIds={downloadedIds}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onPlayTrack={playTrack}
          onNavigateSearch={() => setActiveTab('search')}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsScreen
          playbackRate={playbackRate}
          onChangeRate={setPlaybackRate}
        />
      )}

      {/* Floating Mini-Player */}
      <MiniPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        isLiked={currentTrack ? likedIds.has(currentTrack.id) : false}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onToggleLike={toggleLike}
        onOpenFull={() => setIsFullPlayerOpen(true)}
      />

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Full-Screen Player */}
      {isFullPlayerOpen && (
        <FullScreenPlayer
          track={currentTrack}
          nextTrack={nextTrack}
          queueCount={queue.length}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          isLiked={currentTrack ? likedIds.has(currentTrack.id) : false}
          isDownloaded={currentTrack ? downloadedIds.has(currentTrack.id) : false}
          repeatMode={repeatMode}
          shuffleMode={shuffleMode}
          playbackRate={playbackRate}
          onClose={() => setIsFullPlayerOpen(false)}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onPrev={handlePrev}
          onNext={handleNext}
          onSeek={handleSeek}
          onToggleLike={toggleLike}
          onDislike={handleNext}
          onToggleDownload={toggleDownload}
          onToggleRepeat={() => setRepeatMode((r) => !r)}
          onToggleShuffle={() => setShuffleMode((s) => !s)}
          onCycleRate={cycleRate}
        />
      )}
    </div>
  );
}

export default App;
