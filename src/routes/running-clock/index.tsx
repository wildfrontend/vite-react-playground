import { useEffect, useRef, useState } from 'react';

const RunningClock = () => {
  // Inputs are controlled, do NOT affect the display until START
  const [minInput, setMinInput] = useState(0);
  const [secInput, setSecInput] = useState(0);

  // Remaining time (in seconds) shown in <h1 data-testid="running-clock">
  const [remaining, setRemaining] = useState(0);

  // Status control
  const [status, setStatus] = useState(''); // "" | "running" | "paused"

  // Keep the originally provided seconds used on START for restart behavior
  const initialSecondsRef = useRef(0);
  const intervalRef = useRef(null as null | ReturnType<typeof setInterval>);

  // Ensure timer cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Tick while running
  useEffect(() => {
    if (status !== 'running') return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          // reaching 0: stop and show 00:00
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
          setStatus(''); // stop
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [status]);

  // Helpers
  const normalizeToSeconds = (m: number, s: number) => {
    const M = Number.isFinite(m) ? Math.max(0, Math.floor(m)) : 0;
    const S = Number.isFinite(s) ? Math.max(0, Math.floor(s)) : 0;
    return M * 60 + S;
  };

  const formatMMSS = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  // Handlers
  const onStart = () => {
    if (status === 'running' || status === 'paused') {
      // Restart using the SAME originally provided time
      setRemaining(initialSecondsRef.current);
      setStatus('running');
      return;
    }

    const total = normalizeToSeconds(minInput, secInput);
    initialSecondsRef.current = total; // remember the original
    setRemaining(total);

    if (total > 0) {
      setStatus('running');
    } else {
      // total === 0 -> just show 00:00 and stay stopped
      setStatus('');
    }
  };

  const onPauseResume = () => {
    if (status === 'running') {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      setStatus('paused');
    } else if (status === 'paused') {
      setStatus('running');
    }
  };

  const onReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;

    setMinInput(0);
    setSecInput(0);
    initialSecondsRef.current = 0;

    // Reset display to 00:00
    setRemaining(0);
    setStatus('');
  };

  // Input parsing (no need for min/max validation per requirements)
  const parseNumber = (v: string) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <label>
        <input
          type="number"
          value={minInput}
          onChange={(e) => setMinInput(parseNumber(e.target.value))}
        />{' '}
        Minutes
      </label>

      <label>
        <input
          type="number"
          value={secInput}
          onChange={(e) => setSecInput(parseNumber(e.target.value))}
        />{' '}
        Seconds
      </label>

      <div className="flex gap-2">
        <button onClick={onStart}>START</button>
        <button onClick={onPauseResume}>PAUSE / RESUME</button>
        <button onClick={onReset}>RESET</button>
      </div>

      <h1 data-testid="running-clock">{formatMMSS(remaining)}</h1>
    </div>
  );
};

export default RunningClock;
