"use client";

import { useEffect, useState } from "react";
import { links } from "@/lib/links";

type Counts = Record<string, number>;

async function fetchCounts(init?: RequestInit): Promise<Counts> {
  const res = await fetch("/api/clicks", init);
  if (!res.ok) throw new Error(`클릭 수 요청 실패: ${res.status}`);
  return res.json();
}

export default function LinkList() {
  const [counts, setCounts] = useState<Counts>({});

  // 늦게 도착한 이전 응답이 최신 값을 덮어쓰지 않도록 큰 값을 남긴다.
  function merge(next: Counts) {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const id in next) merged[id] = Math.max(prev[id] ?? 0, next[id]);
      return merged;
    });
  }

  useEffect(() => {
    fetchCounts().then(merge).catch(console.error);
  }, []);

  function handleClick(id: string) {
    fetchCounts({ method: "POST", body: id, keepalive: true }).then(merge).catch(console.error);
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.id)}
            className="relative block w-full rounded-3xl border border-white/70 bg-white/40 px-20 py-[1.125rem] text-center font-medium shadow-[0_8px_24px_-12px_rgba(150,80,45,0.3),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl transition-colors duration-200 hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/10"
          >
            {link.title}{" "}
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums opacity-75">
              {counts[link.id] ?? 0}회
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
