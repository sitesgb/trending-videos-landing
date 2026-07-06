'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

const EXTERNAL_URL = 'https://www.trendingvideos.online/';

/* ------------------------------------------------------------------ */
/*  Live Badge                                                         */
/* ------------------------------------------------------------------ */
function LiveBadge({ visible }: { visible: boolean }) {
  return (
    <div
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50"
      aria-label="Live broadcast indicator"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease 0.1s' }}
      aria-live="polite"
    >
      <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-md shadow-lg shadow-black/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
        </span>
        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-white/80 uppercase select-none">
          LIVE
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA Button                                                         */
/* ------------------------------------------------------------------ */
function CtaButton({ visible }: { visible: boolean }) {
  const handleClick = useCallback(() => {
    window.open(EXTERNAL_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <div
      className="w-full max-w-md"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease 0.15s' }}
    >
      <a
        href={EXTERNAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center gap-3 w-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/20 hover:border-white/35 text-white font-medium text-base sm:text-lg tracking-wide rounded-2xl px-8 py-4 sm:px-10 sm:py-[18px] backdrop-blur-xl shadow-2xl shadow-black/40 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(255,255,255,0.08)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label="Watch Full Video on HubVideo"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
            clipRule="evenodd"
          />
        </svg>
        <span>Watch Full Video</span>
      </a>

      <p className="mt-4 text-center text-xs sm:text-sm text-white/40 leading-relaxed px-4">
        By continuing, you&apos;ll be taken to HubVideo to watch the complete video.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 right-0 z-20 px-6 py-4 sm:px-8 sm:py-5">
      <nav aria-label="Legal">
        <ul className="flex items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-white/35">
          <li>
            <a
              href="/privacy"
              className="hover:text-white/60 transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </li>
          <li className="w-px h-3 bg-white/15" aria-hidden="true" />
          <li>
            <a
              href="/terms"
              className="hover:text-white/60 transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-2"
            >
              Terms of Service
            </a>
          </li>
          <li className="w-px h-3 bg-white/15" aria-hidden="true" />
          <li>
            <a
              href="/contact"
              className="hover:text-white/60 transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-2"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <p className="mt-2 text-center text-[10px] sm:text-[11px] text-white/25">
        &copy; 2026 HubVideo. All rights reserved.
      </p>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onReady = () => {
      setReady(true);
      v.play().catch(() => {});
    };

    if (v.readyState >= 3) {
      onReady();
    } else {
      v.addEventListener('canplay', onReady, { once: true });
    }
    return () => v.removeEventListener('canplay', onReady);
  }, []);

  return (
    <main className="relative flex flex-col items-center justify-center w-full min-h-dvh overflow-hidden bg-black select-none">
      {/* ---- Video Background ---- */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover scale-[1.05]"
        aria-hidden="true"
      >
        <source
          src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* ---- Dark Overlay (45%) ---- */}
      <div
        className="absolute inset-0 bg-black/45 transition-opacity duration-300"
        style={{ opacity: ready ? 1 : 0 }}
        aria-hidden="true"
      />

      {/* ---- LIVE Badge ---- */}
      <LiveBadge visible={ready} />

      {/* ---- Center Content ---- */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.3s ease 0.12s' }}
      >
        {/* Logo */}
        <span className="text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-white/60 mb-6 sm:mb-8">
          HubVideo
        </span>

        {/* Headline */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white mb-3 sm:mb-4 max-w-2xl">
          Watch the Full Video
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-white/50 max-w-md mb-8 sm:mb-10 leading-relaxed">
          Continue to watch this video on HubVideo.
        </p>

        {/* CTA */}
        <CtaButton visible={ready} />
      </div>

      {/* ---- Bottom Gradient ---- */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* ---- Footer ---- */}
      <Footer />
    </main>
  );
}