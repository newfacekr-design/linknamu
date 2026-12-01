"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="fixed right-4 top-4 rounded-full border-2 border-gray-900 bg-white p-2 text-xl leading-none dark:border-gray-100 dark:bg-gray-900"
    >
      {dark === null ? " " : dark ? "☀️" : "🌙"}
    </button>
  );
}
