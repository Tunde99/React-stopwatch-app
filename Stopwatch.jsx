import React, { useEffect, useRef, useState } from 'react';
import './stopwatch.css';

function formatTime(milliseconds) {
  const centiseconds = Math.floor(milliseconds / 10);
  const minutes = Math.floor(centiseconds / 6000);
  const seconds = Math.floor((centiseconds % 6000) / 100);
  const fraction = centiseconds % 100;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(fraction).padStart(2, '0')}`;
}

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const startedAt = useRef(null);

  useEffect(() => {
    if (!running) return undefined;

    startedAt.current = Date.now() - elapsed;
    const timer = window.setInterval(() => {
      setElapsed(Date.now() - startedAt.current);
    }, 10);

    return () => window.clearInterval(timer);
  }, [running]);

  function reset() {
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  }

  function recordLap() {
    setLaps((current) => [elapsed, ...current]);
  }

  return (
    <main className="stopwatch-page">
      <section className="stopwatch-card" aria-label="Stopwatch">
        <p className="stopwatch-eyebrow">TIMEKEEPER</p>
        <h1 className="stopwatch-title">Stopwatch</h1>
        <div className="stopwatch-display" role="timer" aria-live="off">
          {formatTime(elapsed)}
        </div>

        <div className="stopwatch-controls">
          <button
            className={`stopwatch-button stopwatch-button-primary${running ? ' is-running' : ''}`}
            onClick={() => setRunning((value) => !value)}
            type="button"
          >
            {running ? 'Pause' : 'Start'}
          </button>
          <button className="stopwatch-button stopwatch-button-secondary" onClick={reset} type="button">
            Reset
          </button>
          <button
            className="stopwatch-button stopwatch-button-secondary"
            onClick={recordLap}
            disabled={!running}
            type="button"
          >
            Lap
          </button>
        </div>

        <div className="stopwatch-laps">
          <h2 className="stopwatch-laps-title">Laps</h2>
          {laps.length === 0 ? (
            <p className="stopwatch-empty">Your lap times will appear here.</p>
          ) : (
            <ol className="stopwatch-lap-list">
              {laps.map((lap, index) => (
                <li className="stopwatch-lap" key={`${lap}-${index}`}>
                  <span className="stopwatch-lap-label">Lap {laps.length - index}</span>
                  <span className="stopwatch-lap-time">{formatTime(lap)}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </main>
  );
}
