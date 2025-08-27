const RunningClock: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <label>
        <input type="number" />
        Minutes
      </label>
      <label>
        <input type="number" />
        Seconds
      </label>
      <div style={{ display: 'flex', gap: '4px' }}>
        <button>START</button>
        <button>PAUSE / RESUME</button>
        <button>RESET</button>
      </div>
      <h1 data-testid="running-clock">00:00</h1>
    </div>
  );
};

export default RunningClock;
