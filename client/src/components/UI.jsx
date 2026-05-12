import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.45em] text-neon-cyan/65">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-6 text-slate-400 md:text-base">{description}</p> : null}
    </div>
  );
}

export function GlassCard({ children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`rounded-3xl border border-white/8 bg-white/5 p-5 shadow-glow backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ToolCard({ tool, to }) {
  return (
    <Link to={to} className="group block">
      <GlassCard className="h-full transition group-hover:border-neon-cyan/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-2xl">
              {tool.logo}
            </div>
            <p className="mt-4 text-lg font-semibold text-white">{tool.name}</p>
            <p className="mt-1 text-sm text-slate-400">{tool.summary}</p>
          </div>
          <div className="rounded-full border border-neon-green/20 bg-neon-green/10 px-3 py-1 text-xs font-mono text-neon-green">
            {tool.category}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-500">
          <span>{tool.stars} stars</span>
          <span>{tool.forks} forks</span>
          <span>{tool.featured ? 'featured' : 'community'}</span>
        </div>
      </GlassCard>
    </Link>
  );
}

export function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <p className="font-mono text-xs uppercase tracking-[0.32em] text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
