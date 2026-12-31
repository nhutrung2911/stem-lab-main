"use client";

import { useEffect, useState } from "react";

/** Đồng hồ mô phỏng: chạy từ 0 đến max, tốc độ `speed` đơn vị mỗi giây thực. */
export default function useClock(max, speed = 1) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setTime((t) => {
        const next = Math.min(max, t + speed / 20);
        if (next >= max) {
          setRunning(false);
        }
        return next;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [running, max, speed]);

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
