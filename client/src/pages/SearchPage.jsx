import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../lib/api';
import { blogs, tools } from '../data/demoData';
import { GlassCard, SectionTitle, ToolCard } from '../components/UI';

export default function SearchPage() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [results, setResults] = useState({ tools: [], blogs: [] });

  useEffect(() => {
    const controller = new AbortController();
    api
      .get('/search', { params: { q: query }, signal: controller.signal })
      .then((response) => setResults(response.data))
      .catch(() => {
        const text = query.toLowerCase();
        setResults({
          tools: tools.filter((tool) => [tool.name, tool.summary, tool.category].join(' ').toLowerCase().includes(text)),
          blogs: blogs.filter((blog) => [blog.title, blog.excerpt, blog.category].join(' ').toLowerCase().includes(text))
        });
      });

    return () => controller.abort();
  }, [query]);

  const total = useMemo(() => results.tools.length + results.blogs.length, [results]);

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Search"
        title="Find tools, blogs, and categories instantly"
        description="This page connects to the REST search endpoint and falls back to local demo data for a smooth first-run experience."
      />

      <GlassCard>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-slate-600"
          placeholder="Search DevOps, Kubernetes, Grafana, Terraform..."
        />
        <p className="mt-3 text-sm text-slate-500">{total} results matched.</p>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
        <div className="space-y-4">
          {results.tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} to={`/tools/${tool.id}`} />
          ))}
        </div>
        <div className="space-y-4">
          {results.blogs.map((blog) => (
            <GlassCard key={blog.id} className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-neon-green/70">{blog.category}</p>
              <h3 className="text-lg font-semibold text-white">{blog.title}</h3>
              <p className="text-sm text-slate-400">{blog.excerpt}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
