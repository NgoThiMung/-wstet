"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

type Props = {
  /** bật/tắt */
  enabled?: boolean;
  /** chạy bao lâu (ms) */
  durationMs?: number;
};

export default function Fireworks({ enabled = true, durationMs = 2500 }: Props) {
  useEffect(() => {
    if (!enabled) return;

    const end = Date.now() + durationMs;

    const frame = () => {
      // bắn 2 bên cho vui mắt
      confetti({
        particleCount: 6,
        spread: 80,
        startVelocity: 35,
        gravity: 0.9,
        ticks: 200,
        origin: { x: 0.15, y: 0.2 },
      });
      confetti({
        particleCount: 6,
        spread: 80,
        startVelocity: 35,
        gravity: 0.9,
        ticks: 200,
        origin: { x: 0.85, y: 0.2 },
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
  }, [enabled, durationMs]);

  return null;
}