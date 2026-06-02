'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Mail, MapPin, Copy, Check, Compass, ArrowRight } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.05
    }
  },
  viewport: { once: true, margin: '-100px' }
};

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'utsha.swe@gmail.com';

  const copyToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    {
      name: 'GitHub',
      url: 'https://github.com/realutsha',
      handle: 'realutsha',
      aria: 'GitHub Profile of Madhurza Majumder Utsha',
      icon: GithubIcon
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/realutsha',
      handle: 'realutsha',
      aria: 'LinkedIn Profile of Madhurza Majumder Utsha',
      icon: LinkedinIcon
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/realutsha',
      handle: 'realutsha',
      aria: 'Facebook Profile of Madhurza Majumder Utsha',
      icon: FacebookIcon
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/realutsha',
      handle: 'realutsha',
      aria: 'Instagram Profile of Madhurza Majumder Utsha',
      icon: InstagramIcon
    },
    {
      name: 'Email',
      url: 'mailto:utsha.swe@gmail.com',
      handle: 'utsha.swe@gmail.com',
      aria: 'Email Madhurza Majumder Utsha directly',
      icon: MailIcon
    }
  ];

  return (
    <div className="w-full bg-[#050505] text-white min-h-screen pt-36 md:pt-44 pb-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle background glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl bg-orange-500/10 pointer-events-none" />

      {/* Global Section Wrapper */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-28 md:py-36 rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.025] border border-white/10 relative overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {/* Subtle glow directly behind the content */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

        {/* Section 1: Hero Header */}
        <motion.section 
          {...fadeUp}
          className="flex flex-col gap-4 text-left border-b border-white/10 pb-12"
        >
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#ff6a00] drop-shadow-[0_0_8px_rgba(255,106,0,0.35)] font-semibold">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mt-2">
            Let&apos;s Connect
          </h1>
          <div className="flex flex-col gap-2 mt-4 max-w-2xl text-white/70 font-light text-base md:text-lg leading-relaxed border-l-2 border-[#ff6a00]/40 pl-5 py-1">
            <p className="font-semibold text-white">Madhurza Majumder Utsha</p>
            <p className="text-sm text-white/50">
              Based in Kishoreganj, Bangladesh. Open to internship, remote, freelance, and junior software development opportunities.
            </p>
          </div>
        </motion.section>

        {/* Section 2: Three Premium Info Cards */}
        <motion.section 
          {...fadeUp}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mt-16"
        >
          {/* Email Card */}
          <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold tracking-wide text-white">Email</h3>
              </div>
              <div className="flex flex-col gap-3 mt-4">
                <a 
                  href={`mailto:${email}`} 
                  className="text-xs md:text-sm font-mono text-neutral-300 hover:text-orange-400 transition-colors truncate select-all font-semibold"
                  aria-label="Send direct email"
                >
                  {email}
                </a>
                <div className="flex items-center justify-between gap-3 px-3 py-1.5 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-[10px] text-white/40 uppercase tracking-wider font-mono">Copy Email</span>
                  <button 
                    onClick={copyToClipboard}
                    className="p-1.5 hover:bg-orange-500/10 rounded-lg text-neutral-400 hover:text-orange-500 transition-colors cursor-pointer relative shrink-0"
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold tracking-wide text-white">Location</h3>
              </div>
              <div className="flex flex-col gap-2 mt-4 text-xs md:text-sm leading-relaxed text-white/60 font-light">
                <p className="font-semibold text-white">Kishoreganj, Bangladesh</p>
                <p className="text-white/40 text-[11px]">Open to worldwide remote work and local contracts.</p>
              </div>
            </div>
          </div>

          {/* Current Role Card */}
          <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold tracking-wide text-white">Current Role</h3>
              </div>
              <div className="flex flex-col gap-2 mt-4 text-xs md:text-sm leading-relaxed text-white/60 font-light">
                <p className="font-semibold text-white">Software Engineering Student &amp; Full-Stack Web Developer</p>
                <p className="text-white/40 text-[11px]">Building realtime web platforms at Daffodil International University.</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 3: Clickable Social Profiles with Orange Glow */}
        <motion.section 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col gap-8 mt-16"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#ff6a00] drop-shadow-[0_0_8px_rgba(255,106,0,0.35)] font-semibold">
              CHANNELS
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              Social Profiles &amp; Links
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={social.aria}
                  className="rounded-2xl border border-white/10 bg-black/40 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex items-center gap-4 group w-full text-left cursor-pointer"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400 shrink-0 shadow-[0_0_10px_rgba(255,106,0,0.05)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5 text-orange-400" />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-semibold text-white group-hover:text-orange-400 transition-colors duration-300">
                      {social.name}
                    </span>
                    <span className="text-xs text-white/50 font-mono truncate">
                      {social.handle}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.section>

        {/* Section 4: Return to Main */}
        <motion.section 
          {...fadeUp}
          className="flex items-center justify-center gap-6 mt-16 border-t border-white/10 pt-16"
        >
          <Link 
            href="/" 
            className="px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-white font-medium text-xs uppercase tracking-widest hover:border-orange-500/50 hover:bg-orange-500/5 hover:shadow-[0_0_20px_rgba(255,106,0,0.15)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            Back to Home
          </Link>
          <Link 
            href="/about" 
            className="px-6 py-3 rounded-full bg-[#ff6a00] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#e65c00] hover:shadow-[0_0_25px_rgba(255,106,0,0.45)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(255,106,0,0.25)]"
          >
            Explore Biography <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
