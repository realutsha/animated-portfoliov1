'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Code, Database, Compass, CheckCircle, Terminal, Wrench } from 'lucide-react';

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

const skillGroups = [
  {
    title: 'Programming & Development',
    icon: Terminal,
    skills: ['JavaScript ES6+', 'TypeScript', 'React.js', 'Next.js', 'HTML5', 'CSS3']
  },
  {
    title: 'Frontend',
    icon: Code,
    skills: ['Tailwind CSS', 'Framer Motion', 'Responsive Design', 'UI/UX Design', 'Modern Web Animations']
  },
  {
    title: 'Backend & Database',
    icon: Database,
    skills: ['Supabase', 'PostgreSQL', 'Authentication Systems', 'REST APIs', 'Realtime Applications', 'Database Security RLS']
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Vercel', 'VS Code', 'Figma', 'Postman']
  },
  {
    title: 'Additional Skills',
    icon: Compass,
    skills: ['Leadership', 'Team Management', 'Video Editing', 'Content Optimization', 'Presentation Design', 'Problem Solving', 'Communication', 'AI-Assisted Development']
  },
  {
    title: 'Technical Depth',
    icon: CheckCircle,
    skills: ['Component Architecture', 'State Management', 'Realtime Systems', 'Performance Optimization', 'Accessibility', 'Clean Code', 'Debugging', 'Deployment']
  }
];

export default function Skills() {
  return (
    <div className="w-full bg-[#050505] text-white min-h-screen pt-36 md:pt-44 pb-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle background glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl bg-orange-500/10 pointer-events-none" />

      {/* Global Section Wrapper */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-28 md:py-36 rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.025] border border-white/10 relative overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {/* Subtle glow directly behind the content */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

        {/* Section 1: Hero Header & Philosophy */}
        <motion.section 
          {...fadeUp}
          className="flex flex-col gap-4 text-left border-b border-white/10 pb-12"
        >
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#ff6a00] drop-shadow-[0_0_8px_rgba(255,106,0,0.35)] font-semibold">
            SKILLS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mt-2">
            Tools &amp; Technologies I Work With
          </h1>
          <div className="flex flex-col gap-3 mt-4 border-l-2 border-[#ff6a00]/40 pl-5 py-2 bg-orange-500/[0.01] rounded-r-lg max-w-2xl">
            <p className="text-lg md:text-xl text-neutral-300 font-light italic leading-relaxed">
              &ldquo;Skills aren&apos;t tools. They&apos;re decisions.&rdquo;
            </p>
            <p className="text-sm md:text-base text-neutral-500 font-light italic leading-relaxed">
              &ldquo;I don&apos;t start with code. I start with the problem.&rdquo;
            </p>
          </div>
        </motion.section>

        {/* Section 2: Skill Showcase Grid */}
        <motion.section 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col gap-8 mt-16"
        >
          {/* Responsive Grid: Desktop (lg:) 3 columns, Tablet (md:) 2 columns, Mobile 1 column */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div 
                  key={group.title}
                  className="rounded-[2rem] border border-white/10 bg-black/40 p-7 md:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_24px_90px_rgba(255,106,0,0.10)] flex flex-col justify-between group"
                >
                  <div>
                    <div className="mb-6 flex items-center gap-4">
                      <div className="h-14 w-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold tracking-wide text-white leading-tight">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2.5 mt-6">
                      {group.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-2 text-sm text-white/70 transition hover:bg-orange-500/10 hover:border-orange-500/35 hover:text-white cursor-default select-none"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Section 3: Closing Thought */}
        <motion.section 
          {...fadeUp}
          className="flex flex-col items-center justify-center py-16 text-center border-t border-b border-white/10 mt-16"
        >
          <p className="text-xl md:text-3xl text-neutral-300 font-light italic leading-relaxed">
            &ldquo;Technologies evolve. <span className="text-[#ff6a00] drop-shadow-[0_0_15px_rgba(255,106,0,0.25)] font-normal font-sans">Standards don&apos;t.</span>&rdquo;
          </p>
        </motion.section>

        {/* Section 4: CTAs */}
        <motion.section 
          {...fadeUp}
          className="flex items-center justify-center gap-6 mt-16"
        >
          <Link 
            href="/about" 
            className="px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-white font-medium text-xs uppercase tracking-widest hover:border-orange-500/50 hover:bg-orange-500/5 hover:shadow-[0_0_20px_rgba(255,106,0,0.15)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            Back to About
          </Link>
          <Link 
            href="/contact" 
            className="px-6 py-3 rounded-full bg-[#ff6a00] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#e65c00] hover:shadow-[0_0_25px_rgba(255,106,0,0.45)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(255,106,0,0.25)]"
          >
            Get in Touch <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
