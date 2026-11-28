'use client';

export default function InstagramButton() {
  const instagramUrl =
    'https://www.instagram.com/';

  return (
    <a
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit SCENT HAVEN on Instagram"
      className="
        inline-flex items-center justify-center
        w-11 h-11
        rounded-full
        border border-charcoal-600
        bg-charcoal-800
        text-white
        transition-all duration-300
        hover:scale-110
        hover:border-pink-500
        hover:text-pink-400
        hover:shadow-[0_8px_25px_rgba(236,72,153,0.25)]
      "
    >
      <span className="text-xl font-bold">◎</span>
    </a>
  );
}