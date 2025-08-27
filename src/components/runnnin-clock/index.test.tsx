import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import RunningClock from '.';

describe('RunningClock countdown accuracy with requestAnimationFrame', () => {
  beforeEach(() => {
    vi.useFakeTimers({
      shouldAdvanceTime: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('accurately counts down 3 seconds and stops at 00:00', async () => {
    render(<RunningClock />);

    const minuteInput = screen.getByLabelText(/Minutes/i);
    const secondInput = screen.getByLabelText(/Seconds/i);
    const startButton = screen.getByText('START');
    const timerDisplay = screen.getByTestId('running-clock');

    // 設定 0 分 3 秒
    fireEvent.change(minuteInput, { target: { value: '0' } });
    fireEvent.change(secondInput, { target: { value: '3' } });

    // 點 START 開始倒數
    fireEvent.click(startButton);
    expect(timerDisplay.textContent).toBe('00:03');

    // 模擬 1 秒並等待狀態更新
    await vi.advanceTimersByTimeAsync(1000);
    expect(timerDisplay.textContent).toBe('00:02');

    // 模擬第 2 秒並等待狀態更新
    await vi.advanceTimersByTimeAsync(1000);
    expect(timerDisplay.textContent).toBe('00:01');

    // 模擬第 3 秒並等待狀態更新 → 應到 00:00
    await vi.advanceTimersByTimeAsync(1000);
    expect(timerDisplay.textContent).toBe('00:00');

    // 多等 2 秒，仍應維持在 00:00（不能繼續減）
    await vi.advanceTimersByTimeAsync(2000);
    expect(timerDisplay.textContent).toBe('00:00');
  });

  it('pauses and resumes the countdown correctly', async () => {
    render(<RunningClock />);

    const secondInput = screen.getByLabelText(/Seconds/i);
    const startButton = screen.getByText('START');
    const pauseResumeButton = screen.getByText('PAUSE / RESUME');
    const timerDisplay = screen.getByTestId('running-clock');

    // 設定 5 秒
    fireEvent.change(secondInput, { target: { value: '5' } });
    fireEvent.click(startButton);
    expect(timerDisplay.textContent).toBe('00:05');

    // 模擬 2 秒並等待狀態更新
    await vi.advanceTimersByTimeAsync(2000);
    expect(timerDisplay.textContent).toBe('00:03');

    // 點擊 PAUSE
    fireEvent.click(pauseResumeButton);
    // 再模擬 2 秒，計時應停止
    await vi.advanceTimersByTimeAsync(2000);
    expect(timerDisplay.textContent).toBe('00:03');

    // 點擊 RESUME
    fireEvent.click(pauseResumeButton);
    // 模擬 1 秒，計時應從 00:03 繼續
    await vi.advanceTimersByTimeAsync(1000);
    expect(timerDisplay.textContent).toBe('00:02');
  });

  it('resets the clock and inputs correctly', async () => {
    render(<RunningClock />);

    const minuteInput = screen.getByLabelText(/Minutes/i);
    const secondInput = screen.getByLabelText(/Seconds/i);
    const startButton = screen.getByText('START');
    const resetButton = screen.getByText('RESET');
    const timerDisplay = screen.getByTestId('running-clock');

    // 設定 1 分 30 秒並啟動
    fireEvent.change(minuteInput, { target: { value: '1' } });
    fireEvent.change(secondInput, { target: { value: '30' } });
    fireEvent.click(startButton);

    expect(timerDisplay.textContent).toBe('01:30');

    // 模擬一段時間並等待狀態更新
    await vi.advanceTimersByTimeAsync(10000);
    expect(timerDisplay.textContent).toBe('01:20');

    // 點擊 RESET
    fireEvent.click(resetButton);

    // 確認計時器和輸入框都已重設
    expect(timerDisplay.textContent).toBe('00:00');
    expect(minuteInput).toHaveValue(0);
    expect(secondInput).toHaveValue(0);
  });
});
