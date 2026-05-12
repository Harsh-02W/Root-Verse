import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { blogs } from '../data/demoData';
import { GlassCard, SectionTitle } from '../components/UI';

export default function BlogPage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Blog system"
        title="Tutorials and deep dives for infrastructure teams"
        description="MDX-ready content rendered with markdown styling and layered editorial cards."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {blogs.map((blog) => (
          <GlassCard key={blog.id} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full border border-neon-purple/30 bg-neon-purple/10 px-3 py-1 text-xs text-neon-purple">
                {blog.category}
              </span>
              <span className="text-xs text-slate-500">By {blog.author}</span>
            </div>
            <h3 className="text-2xl font-semibold text-white">{blog.title}</h3>
            <p className="text-sm leading-6 text-slate-400">{blog.excerpt}</p>
            <article className="space-y-3 text-sm leading-7 text-slate-300">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{blog.body}</ReactMarkdown>
            </article>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
