import { useEffect, useRef, useState } from 'react';

const getTotalSeconds = (minutes: number, secounds: number) => {
  return minutes * 60 + secounds;
};

const formatTimer = (totalSeconds: number) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${mm}:${ss}`;
};

const RunningClock: React.FC = () => {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const tickingRef = useRef<number | null>(null);
  const endAtRef = useRef<number>(0);

  const clearTimer = () => {
    if (tickingRef.current) {
      cancelAnimationFrame(tickingRef.current);
      tickingRef.current = null;
    }
  };

  const ticking = () => {
    const msLeft = endAtRef.current - Date.now();
    const secsLeft = Math.max(0, Math.floor(msLeft / 1000));

    setTotalSeconds((prev) => (prev !== secsLeft ? secsLeft : prev));

    if (msLeft <= 0) {
      clearTimer();
      setIsRunning(false);
      setTotalSeconds(0);
    } else {
      tickingRef.current = requestAnimationFrame(ticking);
    }
  };

  const onStart = () => {
    const total = getTotalSeconds(minutes, seconds);
    if (total <= 0) return;
    endAtRef.current = Date.now() + total * 1000;
    setTotalSeconds(total);
    setIsRunning(true);
  };

  const togglePause = () => {
    if (isRunning) {
      setIsRunning(false);
    } else if (totalSeconds > 0) {
      endAtRef.current = Date.now() + totalSeconds * 1000;
      setIsRunning(true);
    }
  };

  const onReset = () => {
    clearTimer();
    setMinutes(0);
    setSeconds(0);
    setTotalSeconds(0);
    setIsRunning(false);
    endAtRef.current = 0;
  };

  useEffect(() => {
    if (isRunning) {
      tickingRef.current = requestAnimationFrame(ticking);
    } else {
      clearTimer();
    }
    return () => {
      clearTimer();
    };
  }, [isRunning]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <label>
        <input
          type="number"
          value={minutes}
          onChange={(e) => {
            const value = Number(e.target.value || 0);
            setMinutes(value);
          }}
        />
        Minutes
      </label>
      <label>
        <input
          type="number"
          value={seconds}
          onChange={(e) => {
            const value = Number(e.target.value || 0);
            setSeconds(value);
          }}
        />
        Seconds
      </label>
      <div style={{ display: 'flex', gap: '4px' }}>
        <button onClick={onStart}>START </button>
        <button onClick={togglePause}>PAUSE / RESUME</button>
        <button onClick={onReset}>RESET</button>
      </div>
      <h1 data-testid="running-clock">{formatTimer(totalSeconds)}</h1>
    </div>
  );
};

export default RunningClock;
