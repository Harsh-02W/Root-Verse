import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories, stats, tools } from '../data/demoData';
import { GlassCard, SectionTitle, StatPill, ToolCard } from '../components/UI';

export default function HomePage() {
  const [search, setSearch] = useState('');

  const featuredTools = useMemo(
    () => tools.filter((tool) => tool.featured).slice(0, 4),
    []
  );

  const filteredFeatured = featuredTools.filter((tool) =>
    [tool.name, tool.summary, tool.category].join(' ').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-16 pb-10">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(14,22,35,0.92),rgba(6,10,16,0.96))] p-6 shadow-2xl shadow-black/40 md:p-10">
        <div className="absolute inset-0 bg-grid bg-[length:44px_44px] opacity-20" />
        <div className="relative grid gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:items-center">
          <div className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.45em] text-neon-cyan/70">Terminal-ready DevOps discovery</p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Explore the infrastructure stack that powers modern product teams.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-400 md:text-lg">
              RootVerse is a futuristic directory for DevOps tools, cloud-native platforms, self-hosted software, monitoring systems, Linux utilities, and AI developer tools.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-full bg-neon-cyan px-5 py-3 text-sm font-medium text-black shadow-glow transition hover:scale-[1.02]" to="/categories">
                Browse categories
              </Link>
              <Link className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200 transition hover:border-neon-green/40 hover:bg-white/10" to="/search">
                Search tools
              </Link>
            </div>
            <div className="max-w-xl rounded-3xl border border-white/8 bg-black/30 p-4 font-mono text-sm text-neon-green/90">
              <span className="text-slate-500">rootverse@core</span>:~$ discover --mode=infra --signal=high
            </div>
          </div>

          <GlassCard className="relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,242,255,0.15),transparent_28%)]" />
            <div className="relative space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-500">Live search</p>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Docker, Kubernetes, Grafana..."
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />
              <div className="space-y-3">
                {filteredFeatured.map((tool) => (
                  <div key={tool.id} className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">{tool.name}</p>
                        <p className="text-sm text-slate-400">{tool.summary}</p>
                      </div>
                      <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-xs text-neon-green">
                        {tool.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <StatPill key={stat.label} {...stat} />
        ))}
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Featured tools"
          title="Curated infrastructure essentials"
          description="A premium spotlight on the tools most teams keep in their critical path."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filteredFeatured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} to={`/tools/${tool.id}`} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
        <GlassCard>
          <SectionTitle eyebrow="Trending projects" title="Projects teams are tracking right now" />
          <div className="mt-6 space-y-4">
            {tools.filter((tool) => tool.trending).map((tool) => (
              <div key={tool.id} className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
                <div>
                  <p className="font-medium text-white">{tool.name}</p>
                  <p className="text-sm text-slate-400">{tool.summary}</p>
                </div>
                <span className="font-mono text-xs text-slate-500">{tool.stars} stars</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionTitle eyebrow="Categories" title="Navigate the infrastructure landscape" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <div key={category} className="rounded-2xl border border-white/5 bg-black/30 px-4 py-5 text-sm text-slate-300">
                {category}
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="rounded-[2rem] border border-white/8 bg-white/5 p-8 backdrop-blur-xl">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Newsletter"
              title="Get the next wave of infra tooling"
              description="A weekly feed of release notes, platform patterns, and tools worth adopting."
            />
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-slate-600" placeholder="you@company.dev" />
            <motion.button whileHover={{ scale: 1.02 }} className="rounded-2xl bg-neon-purple px-5 py-3 text-sm font-medium text-white">
              Subscribe
            </motion.button>
          </form>
        </div>
      </section>
    </div>
  );
}
