'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('scent-heaven-theme');

    if (savedTheme === 'light') {
      document.documentElement.classList.add('light');
      setIsLight(true);
    } else {
      document.documentElement.classList.remove('light');
      setIsLight(false);
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;

    if (html.classList.contains('light')) {
      html.classList.remove('light');
      localStorage.setItem('scent-heaven-theme', 'dark');
      setIsLight(false);
    } else {
      html.classList.add('light');
      localStorage.setItem('scent-heaven-theme', 'light');
      setIsLight(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className="
        fixed
        top-[6.5rem]
        sm:top-[7rem]
        lg:top-16
        right-4
        sm:right-6
        lg:right-8
        z-[60]
        w-11
        h-11
        rounded-full
        border
        border-yellow-500/30
        bg-black/80
        backdrop-blur-md
        text-yellow-400
        flex
        items-center
        justify-center
        shadow-lg
        transition-all
        duration-300
        hover:scale-110
        hover:border-yellow-400
      "
    >
      {isLight ? (
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M4.93 4.93l1.42 1.42" />
          <path d="M17.65 17.65l1.42 1.42" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M4.93 19.07l1.42-1.42" />
          <path d="M17.65 6.35l1.42-1.42" />
        </svg>
      ) : (
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </button>
  );
}