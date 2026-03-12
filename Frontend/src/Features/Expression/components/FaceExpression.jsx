import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import { useSong } from "../../Home/hooks/useSong";
import "./faceexpression.scss";
import { useAuth } from "../../Auth/hook/useAuth";

// Waveform bar heights (decorative)
const WAVE_BARS = Array.from({ length: 16 });

export default function FaceExpression({ onClick = () => {}, onLogout = () => {} }) {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const { songs, currentIndex, setCurrentIndex, setIsPlaying } = useSong();
  const [expression, setExpression] = useState("Detecting...");
  const [isActive, setIsActive] = useState(false);

  const {handlelogout} = useAuth();

  useEffect(() => {
    init({ landmarkerRef, videoRef, streamRef });
    return () => {
      if (landmarkerRef.current) landmarkerRef.current.close();
      if (videoRef.current?.srcObject)
        videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
    };
  }, []);



  async function handleClick() {
    setIsActive(true);
    const expr = detect({ landmarkerRef, videoRef, setExpression });
    console.log(expr);
    onClick(expr);
  }


  const selectSong = (idx) => {
    setCurrentIndex(idx);
    setIsPlaying(true);
  };

  const isDetected = expression !== "Detecting...";

  return (
    <div className="face-expression">
      {/* ── Top header ── */}
      <div className="face-expression__header">
        <div className="face-expression__brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
          </svg>
          <span>Moodify</span>
        </div>
        <button className="face-expression__logout-btn" onClick={handlelogout}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Logout
        </button>
      </div>

      <div className="face-expression__inner">

        {/* ── Video panel ── */}
        <div className="face-expression__video-section">
          <div className="face-expression__video-frame">
            {/* Live badge */}
            <div className="face-expression__live-badge">
              <span className="dot" />
              <span>Camera Live</span>
            </div>

            {/* Corner brackets */}
            <div className="corner corner--tl" />
            <div className="corner corner--tr" />
            <div className="corner corner--bl" />
            <div className="corner corner--br" />

            <video ref={videoRef} className="face-expression__video" playsInline />
          </div>

          {/* Info row */}
          <div className="face-expression__info">
            <div className="face-expression__expression-row">
              <div>
                <div className="face-expression__label">Detected Mood</div>
                <div
                  className={`face-expression__expression-value${
                    isDetected ? " face-expression__expression-value--active" : ""
                  }`}
                >
                  {expression}
                </div>
              </div>

              {/* Waveform */}
              <div
                className={`face-expression__waveform${
                  isActive ? " face-expression__waveform--active" : ""
                }`}
              >
                {WAVE_BARS.map((_, i) => (
                  <div key={i} className="bar" style={{ height: `${6 + Math.random() * 10}px` }} />
                ))}
              </div>
            </div>

            <button className="face-expression__detect-btn" onClick={handleClick}>
              {/* Simple SVG scan icon */}
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Detect Expression
            </button>
          </div>
        </div>

        {/* ── Playlist panel ── */}
        <div className="face-expression__playlist">
          <div className="face-expression__playlist-header">
            <h3>Playlist</h3>
            {songs?.length > 0 && (
              <span className="track-count">{songs.length} tracks</span>
            )}
          </div>

          <div className="face-expression__playlist-scroll">
            {songs && songs.length ? (
              songs.map((s, i) => (
                <div
                  key={s.url || i}
                  className={`face-expression__track${
                    i === currentIndex ? " face-expression__track--active" : ""
                  }`}
                  onClick={() => selectSong(i)}
                >
                  <span className="track-index">{String(i + 1).padStart(2, "0")}</span>
                  <div className="track-info">
                    <div className="track-title">{s.title}</div>
                  </div>
                  {/* Playing animation (shown only for active) */}
                  <div className="track-playing">
                    <span /><span /><span />
                  </div>
                </div>
              ))
            ) : (
              <div className="face-expression__empty">No songs available</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}