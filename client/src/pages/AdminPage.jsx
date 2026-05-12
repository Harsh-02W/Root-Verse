import { GlassCard, SectionTitle } from '../components/UI';

const actions = [
  'Add tool',
  'Edit tool metadata',
  'Delete entry',
  'Manage blogs',
  'Upload hero image',
  'Manage featured projects'
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Admin dashboard"
        title="Operate RootVerse like a production platform"
        description="CRUD surfaces, analytics tiles, and moderation controls styled like a premium infra console."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => (
          <GlassCard key={action}>
            <p className="font-medium text-white">{action}</p>
            <p className="mt-2 text-sm text-slate-400">Protected route placeholder ready for JWT-backed admin workflows.</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-500">Analytics</p>
          <p className="mt-4 text-3xl font-semibold text-white">12.4k</p>
          <p className="text-sm text-slate-400">Monthly active explorers</p>
        </GlassCard>
        <GlassCard>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-500">Content queue</p>
          <p className="mt-4 text-3xl font-semibold text-white">18</p>
          <p className="text-sm text-slate-400">Tools pending curation</p>
        </GlassCard>
        <GlassCard>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-500">Security</p>
          <p className="mt-4 text-3xl font-semibold text-white">Protected</p>
          <p className="text-sm text-slate-400">Role-based routes enabled</p>
        </GlassCard>
      </div>
    </div>
  );
}
