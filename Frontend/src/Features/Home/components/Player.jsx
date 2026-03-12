import React, { useRef, useState, useEffect } from "react";
import { useSong } from "../hooks/useSong";
import "./player.scss";

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const formatTime = (seconds) => {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

// ── Icons ────────────────────────────────────────────────────────────────────
const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M8 5.14v14l11-7-11-7z" />
  </svg>
);
const IconPause = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);
const IconPrev = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
  </svg>
);
const IconNext = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M6 18l8.5-6L6 6v12zm2-8.14 5.5 3.14L8 16.14V9.86zM16 6h2v12h-2z" />
  </svg>
);
const IconBack = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17">
    <path d="M1 4v6h6" /><path d="M3.51 15a9 9 0 1 0 .49-3.6" />
  </svg>
);
const IconFwd = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17">
    <path d="M23 4v6h-6" /><path d="M20.49 15a9 9 0 1 1-.49-3.6" />
  </svg>
);
const IconVolume = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
  </svg>
);
const IconMuted = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.87 8.87 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0 0 17.73 18L19 19.27 20.27 18 5.27 3 4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
  </svg>
);

// ── Component ────────────────────────────────────────────────────────────────
const Player = () => {
  const { songs, currentIndex, setCurrentIndex, isPlaying, setIsPlaying } = useSong();

  const audioRef    = useRef(null);
  const progressRef = useRef(null);

  const song = songs?.length ? songs[currentIndex] : null;

  const [currentTime, setCurrentTime] = useState(0);
  const [duration,    setDuration]    = useState(0);
  const [speed,       setSpeed]       = useState(1);
  const [volume,      setVolume]      = useState(1);
  const [showSpeed,   setShowSpeed]   = useState(false);
  const [isMuted,     setIsMuted]     = useState(false);

  useEffect(() => {
    if (audioRef.current && song) {
      audioRef.current.load();
      setCurrentTime(0);
      if (isPlaying) audioRef.current.play();
    }
  }, [song?.url]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [songs]);

  // Close speed menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".player__speed-wrap")) setShowSpeed(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    isPlaying ? audio.pause() : audio.play();
    setIsPlaying(!isPlaying);
  };

  const skip = (secs) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(Math.max(audio.currentTime + secs, 0), duration);
  };

  const handleProgressClick = (e) => {
    const rect  = progressRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
    const t = ratio * duration;
    audioRef.current.currentTime = t;
    setCurrentTime(t);
  };

  const handleSpeedChange = (s) => {
    setSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
    setShowSpeed(false);
  };

  const handleVolume = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) { audio.volume = volume || 0.5; setIsMuted(false); }
    else         { audio.volume = 0;             setIsMuted(true);  }
  };

  const handleSongEnd = () => {
    if (songs && currentIndex < songs.length - 1) {
      setCurrentIndex((i) => i + 1);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
      setCurrentTime(0);
    }
  };

  const nextTrack = () => {
    if (songs && currentIndex < songs.length - 1) { setCurrentIndex((i) => i + 1); setIsPlaying(true); }
  };
  const prevTrack = () => {
    if (songs && currentIndex > 0)                { setCurrentIndex((i) => i - 1); setIsPlaying(true); }
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  if (!song) return null;

  return (
    <div className={`player${isPlaying ? " player--playing" : ""}`}>
      <audio
        ref={audioRef}
        src={song.url}
        onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
        onEnded={handleSongEnd}
      />

      {/* LEFT — Song info */}
      <div className="player__info">
        <div className="player__poster-wrap">
          <img className="player__poster" src={song.posterUrl} alt={song.title} />
          <div className="player__poster-ring" />
        </div>
        <div className="player__meta">
          <p className="player__title">{song.title}</p>
          <span className="player__mood">{song.mood}</span>
          {songs?.length > 1 && (
            <span className="player__track">{currentIndex + 1} / {songs.length}</span>
          )}
        </div>
      </div>

      {/* CENTER — Controls + progress */}
      <div className="player__center">
        <div className="player__controls">

          {/* Speed */}
          <div className="player__speed-wrap">
            <button
              className="player__btn player__btn--speed"
              onClick={() => setShowSpeed((v) => !v)}
            >
              {speed}×
            </button>
            {showSpeed && (
              <div className="player__speed-menu">
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    className={`player__speed-option${s === speed ? " active" : ""}`}
                    onClick={() => handleSpeedChange(s)}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="player__btn" onClick={prevTrack} title="Previous" disabled={!songs || currentIndex === 0}>
            <IconPrev />
          </button>

          <button className="player__btn" onClick={() => skip(-5)} title="Back 5s">
            <IconBack /><span>5</span>
          </button>

          <button className="player__btn player__btn--play" onClick={togglePlay}>
            {isPlaying ? <IconPause /> : <IconPlay />}
          </button>

          <button className="player__btn" onClick={() => skip(5)} title="Forward 5s">
            <span>5</span><IconFwd />
          </button>

          <button className="player__btn" onClick={nextTrack} title="Next" disabled={!songs || currentIndex === songs.length - 1}>
            <IconNext />
          </button>
        </div>

        {/* Progress */}
        <div className="player__progress-wrap">
          <span className="player__time">{formatTime(currentTime)}</span>
          <div className="player__progress" ref={progressRef} onClick={handleProgressClick}>
            <div className="player__progress-fill" style={{ width: `${progress}%` }} />
            <div className="player__progress-thumb" style={{ left: `${progress}%` }} />
          </div>
          <span className="player__time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* RIGHT — Volume */}
      <div className="player__right">
        <button className="player__btn" onClick={toggleMute} title="Mute">
          {isMuted || volume === 0 ? <IconMuted /> : <IconVolume />}
        </button>
        <input
          type="range"
          min="0" max="1" step="0.05"
          value={isMuted ? 0 : volume}
          onChange={handleVolume}
          className="player__volume-slider"
        />
      </div>
    </div>
  );
};

export default Player;