import { GlassCard, SectionTitle } from '../components/UI';

export default function AuthPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <GlassCard>
        <SectionTitle eyebrow="Authentication" title="Sign in to manage favorites and admin tools" />
        <form className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-slate-600" placeholder="Email" />
          <input type="password" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-slate-600" placeholder="Password" />
          <button className="rounded-2xl bg-neon-cyan px-5 py-3 text-sm font-medium text-black">Continue</button>
        </form>
      </GlassCard>

      <GlassCard>
        <SectionTitle eyebrow="Demo accounts" title="Use the seeded identities" />
        <div className="mt-6 space-y-4 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="font-medium text-white">Admin</p>
            <p className="text-slate-400">admin@rootverse.dev / admin123</p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="font-medium text-white">User</p>
            <p className="text-slate-400">user@rootverse.dev / user123</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
