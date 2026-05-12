import { GlassCard, SectionTitle } from '../components/UI';

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="About"
        title="GitHub-grade discovery for the modern infrastructure stack"
        description="RootVerse combines editorial curation, GitHub signals, and premium UX patterns into one control center for technical teams."
      />

      <GlassCard className="space-y-4">
        <p className="text-slate-300">
          The platform is designed to feel like a hybrid of GitHub, Vercel, and a futuristic DevOps operations console. The architecture is intentionally modular so the same shapes can power a marketplace, a tutorial hub, or a team-internal knowledge base.
        </p>
        <p className="text-slate-400">
          Future expansion points include MongoDB persistence, JWT-backed user favorites, richer GitHub metadata, upload pipelines, and a markdown-first editorial CMS.
        </p>
      </GlassCard>
    </div>
  );
}
