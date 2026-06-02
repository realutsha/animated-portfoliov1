'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { MessageSquare, Shield, HelpCircle, ArrowRight, FileText, Mail } from 'lucide-react';
import sequenceFrames from './sequence_mapping.json';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll progression for canvas rendering
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001
  });

  // Preload all 192 images
  useEffect(() => {
    let loaded = 0;
    const loadedImages: HTMLImageElement[] = [];
    const totalCount = sequenceFrames.length;

    sequenceFrames.forEach((frameFile, index) => {
      const img = new Image();
      img.src = `/sequence/${frameFile}`;
      img.onload = () => {
        loaded += 1;
        setLoadedCount(loaded);
        if (loaded === totalCount) {
          setImages(loadedImages);
          // Small delay for clean fade transition
          setTimeout(() => setIsLoading(false), 500);
        }
      };
      img.onerror = () => {
        // Still count failed images so loading is not blocked
        loaded += 1;
        setLoadedCount(loaded);
        if (loaded === totalCount) {
          setImages(loadedImages);
          setTimeout(() => setIsLoading(false), 500);
        }
      };
      loadedImages[index] = img;
    });
  }, []);

  // Frame scrubbing logic
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    const handleCanvasRender = (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const totalFrames = images.length;
      // Map scroll progress (0 to 1) to frame index (0 to 191)
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(progress * totalFrames))
      );

      const img = images[frameIndex];
      if (img && img.complete) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const dpr = window.devicePixelRatio || 1;

        // Apply high-DPI scaling
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        ctx.clearRect(0, 0, width, height);

        // Aspect ratio calculations for centering and covering screen without stretching
        const imgRatio = img.width / img.height;
        const viewRatio = width / height;

        let drawWidth = width;
        let drawHeight = height;
        let offsetX = 0;
        let offsetY = 0;

        if (viewRatio > imgRatio) {
          drawHeight = width / imgRatio;
          offsetY = (height - drawHeight) / 2;
        } else {
          drawWidth = height * imgRatio;
          offsetX = (width - drawWidth) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Render on progress change
    const unsubscribe = smoothScrollProgress.on('change', (latest) => {
      handleCanvasRender(latest);
    });

    // Render initial frame
    handleCanvasRender(smoothScrollProgress.get());

    // Re-render on window resize
    const handleResize = () => {
      handleCanvasRender(smoothScrollProgress.get());
    };
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoading, images, smoothScrollProgress]);

  const [activeSection, setActiveSection] = useState<number>(1);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      let section = 1;
      if (latest >= 0.25 && latest < 0.50) {
        section = 2;
      } else if (latest >= 0.50 && latest < 0.75) {
        section = 3;
      } else if (latest >= 0.75 && latest <= 1.00) {
        section = 4;
      }
      setActiveSection(section);
    });

    const current = scrollYProgress.get();
    let initialSection = 1;
    if (current >= 0.25 && current < 0.50) {
      initialSection = 2;
    } else if (current >= 0.50 && current < 0.75) {
      initialSection = 3;
    } else if (current >= 0.75 && current <= 1.00) {
      initialSection = 4;
    }
    setActiveSection(initialSection);

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative w-full bg-[#050505]" style={{ height: '450vh' }}>
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white">
          <div className="flex flex-col items-center gap-6 max-w-xs w-full px-6">
            <h2 className="text-sm uppercase tracking-widest text-neutral-400 font-medium">Madhurza Majumder Utsha</h2>
            <div className="w-full h-[1px] bg-neutral-800 relative overflow-hidden">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-white"
                style={{ width: `${(loadedCount / sequenceFrames.length) * 100}%` }}
              />
            </div>
            <span className="text-xs font-mono text-neutral-500 tracking-wider">
              Loading Sequence ({Math.round((loadedCount / sequenceFrames.length) * 100)}%)
            </span>
          </div>
        </div>
      )}

      {/* Canvas Viewport Pin */}
      <div className="scrolly-canvas-container" style={{ zIndex: 10 }}>
        <canvas ref={canvasRef} className="scrolly-canvas" style={{ zIndex: 0 }} />
        {/* Cinematic dark overlay to enhance text readability */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_40%,_rgba(5,5,5,0.7)_100%] bg-black/30 pointer-events-none" style={{ zIndex: 10 }} />

        {/* Dynamic DOM Overlays */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none w-full h-full" style={{ zIndex: 20 }}>
          <AnimatePresence mode="wait">
            {activeSection === 1 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-[14vh] text-center px-6 pointer-events-none text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                <div className="max-w-3xl flex flex-col items-center gap-3">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange-500/80 font-medium drop-shadow-[0_0_8px_rgba(249,115,22,0.2)]">
                    Introduction
                  </span>
                  <h1 
                    style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}
                    className="font-bold tracking-tight text-white/95"
                  >
                    Hi, I&apos;m <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">Madhurza Majumder Utsha</span>.
                  </h1>
                  <p 
                    style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)' }}
                    className="text-white/60 font-light max-w-xl leading-relaxed"
                  >
                    Software Engineering Student &amp; Full-Stack Web Developer
                  </p>
                </div>
              </motion.div>
            )}

            {activeSection === 2 && (
              <motion.div
                key="development"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-[14vh] text-center px-6 pointer-events-none text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                <div className="max-w-3xl flex flex-col items-center gap-3">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange-500/80 font-medium drop-shadow-[0_0_8px_rgba(249,115,22,0.2)]">
                    Development
                  </span>
                  <h2 
                    style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}
                    className="font-bold tracking-tight text-white/95"
                  >
                    I build <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">modern, scalable</span> web applications.
                  </h2>
                  <p 
                    style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)' }}
                    className="text-white/60 font-light max-w-xl leading-relaxed"
                  >
                    Next.js &middot; TypeScript &middot; Tailwind &middot; Supabase
                  </p>
                </div>
              </motion.div>
            )}

            {activeSection === 3 && (
              <motion.div
                key="showcase"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-[14vh] text-center px-6 pointer-events-none text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                <div className="max-w-3xl flex flex-col items-center gap-3">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange-500/80 font-medium drop-shadow-[0_0_8px_rgba(249,115,22,0.2)]">
                    Featured Project
                  </span>
                  <h2 
                    style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}
                    className="font-bold tracking-tight text-white/95"
                  >
                    Building <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">realtime anonymous</span> communication.
                  </h2>
                  <p 
                    style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)' }}
                    className="text-white/60 font-light max-w-xl leading-relaxed"
                  >
                    Daffgle &mdash; designed for student privacy, speed, and community.
                  </p>
                </div>
              </motion.div>
            )}

            {activeSection === 4 && (
              <motion.div
                key="vision"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-[14vh] text-center px-6 pointer-events-none text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                <div className="max-w-3xl flex flex-col items-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange-500/80 font-medium drop-shadow-[0_0_8px_rgba(249,115,22,0.2)]">
                      Vision
                    </span>
                    <h2 
                      style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.15 }}
                      className="font-bold tracking-tight text-white/95"
                    >
                      Turning <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">ideas into products</span>.
                    </h2>
                    <p 
                      style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)' }}
                      className="text-white/60 font-light max-w-xl leading-relaxed"
                    >
                      Building experiences that people actually use.
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-4 md:gap-8 mt-1 text-white/40 text-[10px] uppercase tracking-widest font-mono">
                    <span>Full-Stack</span>
                    <span className="text-orange-500/50">&middot;</span>
                    <span>Realtime Systems</span>
                    <span className="text-orange-500/50">&middot;</span>
                    <span>Modern Web</span>
                  </div>

                  {/* CTAs Segment */}
                  <div className="flex flex-wrap items-center justify-center gap-4 mt-3 pointer-events-auto">
                    <Link 
                      href="/contact" 
                      className="px-6 py-2.5 rounded-full bg-[#ff6a00] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#e65c00] hover:shadow-[0_0_25px_rgba(255,106,0,0.45)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(255,106,0,0.25)]"
                    >
                      Contact Me <Mail className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a 
                      href="https://github.com/realutsha" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="px-6 py-2.5 rounded-full border border-[#ff6a00]/20 bg-black/40 backdrop-blur-md text-white font-medium text-xs uppercase tracking-widest hover:border-[#ff6a00]/50 hover:bg-[#ff6a00]/5 hover:shadow-[0_0_20px_rgba(255,106,0,0.15)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" /> GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
