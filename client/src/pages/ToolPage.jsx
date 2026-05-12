import { Link, useParams } from 'react-router-dom';
import { tools } from '../data/demoData';
import { GlassCard, SectionTitle, ToolCard } from '../components/UI';

export default function ToolPage() {
  const { id } = useParams();
  const tool = tools.find((item) => item.id === id);

  if (!tool) {
    return <div className="text-slate-400">Tool not found.</div>;
  }

  const related = tools.filter((item) => item.category === tool.category && item.id !== tool.id).slice(0, 3);

  return (
    <div className="space-y-8">
      <GlassCard>
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-black/30 text-3xl">{tool.logo}</div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-neon-cyan/70">{tool.category}</p>
                <h1 className="mt-2 text-4xl font-semibold text-white">{tool.name}</h1>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">{tool.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={tool.officialUrl} className="rounded-full bg-neon-cyan px-5 py-3 text-sm font-medium text-black">
                Official site
              </a>
              <a href={tool.githubUrl} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200">
                GitHub repository
              </a>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/8 bg-black/30 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-500">GitHub data</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/5 bg-white/5 p-3">{tool.stars} stars</div>
                <div className="rounded-2xl border border-white/5 bg-white/5 p-3">{tool.forks} forks</div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/8 bg-black/30 p-5 font-mono text-sm text-neon-green">
              <p className="text-slate-500">Installation</p>
              <p className="mt-3">{tool.install}</p>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <SectionTitle eyebrow="Architecture" title="How the system is organized" />
          <p className="mt-4 text-slate-300">{tool.architecture}</p>
        </GlassCard>
        <GlassCard>
          <SectionTitle eyebrow="Screenshots" title="Visual reference points" />
          <div className="mt-4 grid gap-3">
            {tool.screenshots.map((shot) => (
              <div key={shot} className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-300">
                {shot}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <SectionTitle eyebrow="Alternatives" title="Comparable tools" />
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
          {tool.alternatives.map((alternative) => (
            <span key={alternative} className="rounded-full border border-white/8 bg-white/5 px-4 py-2">
              {alternative}
            </span>
          ))}
        </div>
      </GlassCard>

      <section className="space-y-4">
        <SectionTitle eyebrow="Related tools" title="More from the same category" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {related.map((item) => (
            <ToolCard key={item.id} tool={item} to={`/tools/${item.id}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
