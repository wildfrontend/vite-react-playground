// RunningClock.raf.test.tsx
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import RunningClock from '.';

// --- 這裡放 helper 與 rAF stub ---
const FRAME = 16;
const nextFrame = () => vi.advanceTimersByTimeAsync(FRAME);
const advance = async (ms: number) => {
  await vi.advanceTimersByTimeAsync(ms);
  await nextFrame(); // 讓 rAF callback 有機會跑完，UI 才會更新
};

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });

  // 用 setTimeout 模擬 rAF，讓 fake timers 可控
  vi.stubGlobal(
    'requestAnimationFrame',
    (cb: FrameRequestCallback) =>
      setTimeout(() => cb(performance.now()), FRAME) as unknown as number
  );
  vi.stubGlobal('cancelAnimationFrame', (id: number) =>
    clearTimeout(id as unknown as number)
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

// --- 下面開始你的測試，將原本 vi.advanceTimersByTimeAsync 換成 advance ---
describe('RunningClock countdown accuracy with requestAnimationFrame', () => {
  it('accurately counts down 3 seconds and stops at 00:00', async () => {
    render(<RunningClock />);

    const minuteInput = screen.getByLabelText(/Minutes/i);
    const secondInput = screen.getByLabelText(/Seconds/i);
    const startButton = screen.getByText('START');
    const timerDisplay = screen.getByTestId('running-clock');

    fireEvent.change(minuteInput, { target: { value: '0' } });
    fireEvent.change(secondInput, { target: { value: '3' } });
    fireEvent.click(startButton);
    expect(timerDisplay).toHaveTextContent('00:03');

    await advance(1000);
    expect(timerDisplay).toHaveTextContent('00:02');

    await advance(1000);
    expect(timerDisplay).toHaveTextContent('00:01');

    await advance(1000);
    expect(timerDisplay).toHaveTextContent('00:00');

    await advance(2000);
    expect(timerDisplay).toHaveTextContent('00:00');
  });

});
