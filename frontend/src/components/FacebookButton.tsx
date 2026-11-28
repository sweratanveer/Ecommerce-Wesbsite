'use client';

export default function FacebookButton() {
  const facebookUrl =
   'https://www.facebook.com/profile.php?id=61590228977617'; 

  return (
    <a
      href={facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit SCENT HAVEN on Facebook"
      className="
        inline-flex items-center justify-center
        w-11 h-11
        rounded-full
        border border-charcoal-600
        bg-charcoal-800
        text-white
        transition-all duration-300
        hover:scale-110
        hover:border-blue-500
        hover:text-blue-400
        hover:shadow-[0_8px_25px_rgba(59,130,246,0.25)]
      "
    >
      <span className="text-xl font-bold">f</span>
    </a>
  );
}