"use client";

import type { LinkItem } from "@/data/profile";

function trackClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 새 탭으로 이동해도 요청이 유실되지 않도록 sendBeacon 우선 사용
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/click", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
  }
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      className="block w-full rounded-2xl border-2 border-gray-900 bg-white px-6 py-5 text-center text-lg font-medium transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 dark:border-gray-100 dark:bg-gray-900"
    >
      {link.title}
    </a>
  );
}
