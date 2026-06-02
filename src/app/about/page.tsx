'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Mail, BookOpen, Compass, Check } from 'lucide-react';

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
      staggerChildren: 0.1
    }
  },
  viewport: { once: true, margin: '-100px' }
};

export default function About() {
  return (
    <div className="w-full bg-[#050505] text-white min-h-screen pt-36 md:pt-44 pb-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle background glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl bg-orange-500/10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] rounded-full blur-3xl bg-orange-500/5 pointer-events-none" />

      {/* Global Section Wrapper */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-28 md:py-36 rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.025] border border-white/10 relative overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {/* Subtle glow directly behind the content */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

        {/* Section 1: Top Hero Header (Two-column Desktop, Single-column Mobile) */}
        <motion.section 
          {...fadeUp}
          className="flex flex-col gap-12"
        >
          {/* Top Label, Name, Role & Location Header */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#ff6a00] font-semibold drop-shadow-[0_0_8px_rgba(255,106,0,0.25)]">
              ABOUT ME
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Madhurza Majumder Utsha
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1 text-sm sm:text-base font-light text-white/60">
              <span className="text-white font-medium">Software Engineering Student &amp; Full-Stack Web Developer</span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span className="flex items-center gap-1.5 font-mono text-xs text-white/40">
                <Compass className="w-3.5 h-3.5 text-orange-400" />
                Kishoreganj, Bangladesh
              </span>
            </div>
          </div>

          {/* Editorial Two-Column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-white/10">
            {/* Left Side: Large editorial statement and quote */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                Building with purpose, learning with curiosity.
              </h2>
              <div className="italic text-white/95 font-light border-l-2 border-[#ff6a00] pl-5 py-2.5 text-base sm:text-lg bg-orange-500/[0.02] rounded-r-xl">
                &ldquo;I didn&apos;t start with experience. I started with curiosity.&rdquo;
              </div>
            </div>

            {/* Right Side: Professional Summary Paragraph */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-lg sm:text-xl leading-relaxed text-white/80 font-light">
                Software Engineering student at Daffodil International University with practical experience in developing modern, scalable web applications using Next.js, TypeScript, React, Tailwind CSS, Supabase, and PostgreSQL. Skilled in full-stack development, realtime systems, responsive UI design, authentication, and database security.
              </p>
              <p className="text-base leading-relaxed text-white/50 font-light">
                Growth came from building, debugging, learning, and improving every day. I don&apos;t start with technology. I start with purpose. I build with intent.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 2: Biography & Career Objective (Premium Grid with Glass panels) */}
        <motion.section 
          {...fadeUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-16"
        >
          {/* Career Objective */}
          <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group">
            <div>
              <div className="mb-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-wide text-white">
                  Career Objective
                </h3>
              </div>
              <p className="text-base leading-relaxed text-white/70 font-light">
                Seeking internship, remote, freelance, or junior software development opportunities where I can contribute to real-world projects, strengthen my technical expertise, and grow as a professional software developer.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group">
            <div>
              <div className="mb-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-wide text-white">
                  Education
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-lg font-medium text-white leading-snug">
                  Bachelor of Science in Software Engineering
                </h4>
                <p className="text-sm font-mono text-orange-400/80 tracking-wide">
                  Daffodil International University
                </p>
                <p className="text-xs text-white/40">
                  Bangladesh
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 3: Principles & Narrative */}
        <motion.section 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col gap-10 mt-16"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#ff6a00] drop-shadow-[0_0_8px_rgba(255,106,0,0.35)] font-semibold">
              CORE NARRATIVE
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              How I Build &amp; Learn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)]">
              <p className="text-base md:text-lg leading-relaxed text-white/70 font-light">
                &ldquo;Software Engineering taught me <span className="text-orange-400 font-medium">structure</span>. Projects taught me <span className="text-orange-400 font-medium">execution</span>. Users taught me <span className="text-orange-400 font-medium">perspective</span>. Building taught me <span className="text-orange-400 font-medium">discipline</span>.&rdquo;
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)]">
              <p className="text-base md:text-lg leading-relaxed text-white/70 font-light">
                &ldquo;I don&apos;t start with technology. I start with purpose. Performance over complexity. Clarity over clutter. Systems over shortcuts. User experience over trends.&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            {[
              { title: 'Performance', desc: 'over complexity' },
              { title: 'Clarity', desc: 'over clutter' },
              { title: 'Systems', desc: 'over shortcuts' },
              { title: 'User experience', desc: 'over trends' }
            ].map((p) => (
              <div 
                key={p.title} 
                className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] text-center flex flex-col justify-center gap-2 group"
              >
                <span className="text-base font-semibold text-white group-hover:text-orange-400 transition-colors duration-300">{p.title}</span>
                <span className="text-xs text-orange-400 font-light tracking-wide">{p.desc}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Section 4: Featured Project (Daffgle) */}
        <motion.section 
          {...fadeUp}
          className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] relative overflow-hidden group mt-16"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/[0.015] rounded-full blur-3xl pointer-events-none" />
          
          <div className="mb-6 flex items-center gap-5">
            <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
              <Compass className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-orange-400 font-semibold">Featured Project</span>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mt-1">
                Daffgle &mdash; Anonymous Realtime Student Communication Platform
              </h3>
            </div>
          </div>

          <p className="text-base md:text-lg leading-relaxed text-white/70 font-light mb-8 max-w-3xl">
            A realtime anonymous messaging platform for university students.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-2 border-t border-white/10 pt-8">
            <div>
              <h4 className="text-sm uppercase tracking-widest font-semibold text-neutral-200 mb-5 font-mono">Key Highlights</h4>
              <ul className="text-sm text-white/60 font-light flex flex-col gap-3.5">
                {[
                  'Realtime private chat',
                  'Typing indicators',
                  'Seen status',
                  'Unread message tracking',
                  'Secure authentication',
                  'Moderation tools',
                  'Supabase Row Level Security',
                  'Responsive modern UI',
                  'Deployment and scalability'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-widest font-semibold text-neutral-200 mb-5 font-mono">Tech Stack</h4>
              <div className="flex flex-wrap gap-2.5">
                {['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'PostgreSQL', 'Vercel'].map((t) => (
                  <span 
                    key={t} 
                    className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-2 text-sm text-white/70 transition hover:bg-orange-500/10 hover:border-orange-500/35 hover:text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 5: CTAs */}
        <motion.section 
          {...fadeUp}
          className="flex items-center justify-center gap-6 mt-16 border-t border-white/10 pt-16"
        >
          <Link 
            href="/skills" 
            className="px-6 py-3 rounded-full bg-[#ff6a00] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#e65c00] hover:shadow-[0_0_25px_rgba(255,106,0,0.45)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(255,106,0,0.25)]"
          >
            Explore Skills <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link 
            href="/contact" 
            className="px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-white font-medium text-xs uppercase tracking-widest hover:border-orange-500/50 hover:bg-orange-500/5 hover:shadow-[0_0_20px_rgba(255,106,0,0.15)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-orange-400" /> Get in Touch
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
