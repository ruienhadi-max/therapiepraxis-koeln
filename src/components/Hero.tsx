"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Play } from "lucide-react";

const therapyTypes = [
  "Ergotherapie",
  "Physiotherapie",
  "Sprachtherapie",
  "Kunsttherapie",
  "Tiergestützte Therapie",
];

const VIDEO_ID = "MQ8GQneSBTU";

function VideoPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative w-full h-full min-h-[280px]">
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
          title="Einblick in den Praxisalltag – TherapiePraxis Köln"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {/* Thumbnail */}
          <img
            src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
            alt="Einblick in den Praxisalltag"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-3">
            <button
              onClick={() => setPlaying(true)}
              className="w-18 h-18 bg-[#A8281D] hover:bg-[#8B1E14] text-white rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95"
              aria-label="Video abspielen"
            >
              <Play size={32} className="ml-1" fill="white" />
            </button>
            <span className="text-white text-sm font-medium drop-shadow">
              Einblick in den Praxisalltag
            </span>
          </div>
          {/* YouTube badge */}
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            <svg className="w-3.5 h-3.5 fill-red-500" viewBox="0 0 24 24">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z"/>
              <path d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" fill="white"/>
            </svg>
            YouTube
          </div>
        </>
      )}
    </div>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % therapyTypes.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [paused]);

  const handleClick = (index: number) => {
    setActiveIndex(index);
    setPaused(true);
    const t = setTimeout(() => setPaused(false), 6000);
    return () => clearTimeout(t);
  };

  return (
    <section className="relative bg-white overflow-x-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FDF5F4]" />
        <div
          className="absolute bottom-10 right-40 w-40 h-40 rounded-full opacity-5"
          style={{ background: "#A8281D" }}
        />
      </div>

      <div className="container relative py-14 md:py-20 lg:py-24">
        {/* Badge – above the grid */}
        <div className="inline-flex items-center gap-2 bg-[#A8281D]/10 text-[#A8281D] border border-[#A8281D]/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-[#A8281D] animate-pulse" />
          Herzlich Willkommen!
        </div>

        {/* Grid: H1 + pills + text  |  Video */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch mb-8">
          {/* Left: headline + pills + paragraph only */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-[#2d2d2d] leading-tight mb-6">
              TherapiePraxis{" "}
              <span className="text-[#A8281D]">Köln</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {therapyTypes.map((type, index) => (
                <button
                  key={type}
                  onClick={() => handleClick(index)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer select-none ${
                    index === activeIndex
                      ? "bg-[#A8281D] text-white shadow-md scale-105"
                      : "bg-[#f5f5f5] text-[#4a4a4a] hover:bg-[#A8281D]/10 hover:text-[#A8281D]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <p className="text-lg text-[#4a4a4a] leading-relaxed">
              Wir arbeiten interdisziplinär und bieten ganzheitliche Therapie für alle Altersgruppen –
              basierend auf evidenzbasierten Kriterien und aktuellen wissenschaftlichen Testverfahren.
            </p>
          </div>

          {/* Right: Video – same height as left column */}
          <div className="relative flex flex-col">
            <div className="flex-1 relative rounded-2xl overflow-hidden shadow-2xl bg-[#1a1a1a] min-h-[260px]">
              <VideoPlayer />
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
              Einblick in den Praxisalltag der TherapiePraxis Köln
            </p>
          </div>
        </div>

        {/* CTA Buttons – below the grid */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-[#A8281D] text-white px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-[#8B1E14] transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Termin anfragen
            <ChevronRight size={18} />
          </a>
          <a
            href="/leistungen"
            className="inline-flex items-center gap-2 bg-white text-[#2d2d2d] px-6 py-3.5 rounded-xl text-base font-semibold border-2 border-[#e8e8e8] hover:border-[#A8281D] hover:text-[#A8281D] transition-all"
          >
            Unsere Leistungen
          </a>
        </div>
      </div>

      {/* Trust badges */}
      <div className="relative z-10 w-full border-t border-gray-100 py-5 flex flex-wrap justify-center gap-8 text-sm text-[#4a4a4a]">
        {["Multilinguale Praxis", "Kassenärztliche Zulassung", "Hausbesuche möglich"].map((label) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-[#A8281D] font-bold text-lg">✓</span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* News banner */}
      <div className="relative z-10 bg-[#A8281D]/10 border-t border-[#A8281D]/20 w-full">
        <div className="w-full px-6 py-4 flex items-center justify-center gap-3 text-sm text-[#2d2d2d]">
          <span className="inline-flex items-center gap-1.5 bg-[#A8281D] text-white text-xs font-semibold px-2.5 py-1 rounded flex-shrink-0">
            NEU
          </span>
          <span>Im Januar wächst unser Team und freut sich auf viele neue Patient:innen!</span>
        </div>
      </div>
    </section>
  );
}
