"use client";

import { useEffect, useMemo, useState } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown({ targetISO }: { targetISO: string }) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, target - now);
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const items = [
    { label: "Ngày", value: pad(days) },
    { label: "Giờ", value: pad(hours) },
    { label: "Phút", value: pad(mins) },
    { label: "Giây", value: pad(secs) },
  ];

  return (
    <div className="flex items-center gap-2">
      {items.map((it) => (
        <div
          key={it.label}
          className="min-w-[62px] rounded-xl border bg-white px-3 py-2 text-center shadow-sm"
        >
          <div className="text-lg font-bold tabular-nums">{it.value}</div>
          <div className="text-[11px] text-gray-500">{it.label}</div>
        </div>
      ))}
    </div>
  );
}