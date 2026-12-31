"use client";

import { useEffect, useState } from "react";

/** Đồng hồ mô phỏng: chạy từ 0 đến max, tốc độ `speed` đơn vị mỗi giây thực. */
export default function useClock(max, speed = 1) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTime((t) => Math.min(max, t + speed / 20)), 50);
    return () => clearInterval(timer);
  }, [running, max, speed]);

  if (running && time >= max) setRunning(false);

  return {
    time,
    setTime,
    running,
    toggle: () => {
      if (time >= max) setTime(0);
      setRunning((r) => !r);
    },
    reset: () => {
      setRunning(false);
      setTime(0);
    },
  };
}
