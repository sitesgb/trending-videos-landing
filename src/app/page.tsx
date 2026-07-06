'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setIsVideoLoaded(true);
      video.play().catch(() => {
        // Autoplay blocked — user can interact to start
      });
    };

    video.addEventListener('canplaythrough', handleCanPlay);
    return () => video.removeEventListener('canplaythrough', handleCanPlay);
  }, []);

  return (
    <main className="relative flex items-center justify-center w-full h-screen overflow-hidden bg-black">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/video-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source
          src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle Dark Overlay */}
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity duration-1000"
        style={{ opacity: isVideoLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      />

      {/* LIVE Indicator — Top Right */}
      <div
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2"
        style={{ opacity: isVideoLoaded ? 1 : 0, transition: 'opacity 0.3s ease 0.1s' }}
      >
        <div className="relative flex items-center gap-2.5 bg-black/60 border border-white/15 rounded-full px-4 py-2 backdrop-blur-md shadow-lg shadow-black/30">
          {/* Glowing Red Dot */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-white/90 uppercase select-none">
            LIVE
          </span>
        </div>
      </div>

      {/* Centered CTAs */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{ opacity: isVideoLoaded ? 1 : 0, transition: 'opacity 0.3s ease 0.1s' }}
      >
        <button
          className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/25 hover:border-white/40 text-white font-medium text-base sm:text-lg tracking-wide rounded-full px-8 py-4 sm:px-12 sm:py-5 backdrop-blur-md shadow-2xl shadow-black/40 transition-all duration-500 ease-out hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.12)] active:scale-[0.98] cursor-pointer"
          aria-label="Watch Full Video"
          onClick={() => window.open('https://www.trendingvideos.online/', '_blank', 'noopener,noreferrer')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-300 group-hover:translate-x-0.5 drop-shadow-lg"
          >
            <path
              fillRule="evenodd"
              d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
              clipRule="evenodd"
            />
          </svg>
          <span className="drop-shadow-md">Watch Full Video</span>
        </button>

        <button
          className="group flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 hover:border-white/40 text-white font-medium text-sm sm:text-base tracking-wide rounded-full px-6 py-2.5 sm:px-8 sm:py-3 backdrop-blur-md shadow-xl shadow-black/30 transition-all duration-500 ease-out hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.12)] active:scale-[0.98] cursor-pointer mt-3"
          aria-label="Visit Our Website"
          onClick={() => window.open('https://www.trendingvideos.online/', '_blank', 'noopener,noreferrer')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 drop-shadow-lg"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" x2="21" y1="14" y2="3" />
          </svg>
          <span className="drop-shadow-md">Visit Our Website</span>
        </button>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </main>
  );
}