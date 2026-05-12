import { Link } from 'react-router-dom';
import { categories, tools } from '../data/demoData';
import { GlassCard, SectionTitle, ToolCard } from '../components/UI';

export default function CategoriesPage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Categories"
        title="Browse RootVerse by discipline"
        description="Filter the discovery surface by the infrastructure layers your team cares about most."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <GlassCard key={category} className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-white">{category}</p>
              <p className="text-sm text-slate-400">Explore curated tools and tutorials.</p>
            </div>
            <Link to={`/search?category=${encodeURIComponent(category)}`} className="text-sm text-neon-cyan">
              Open
            </Link>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} to={`/tools/${tool.id}`} />
        ))}
      </div>
    </div>
  );
}
