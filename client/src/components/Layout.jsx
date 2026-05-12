import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CommandPalette from './CommandPalette';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Categories', to: '/categories' },
  { label: 'Search', to: '/search' },
  { label: 'Blog', to: '/blog' },
  { label: 'Admin', to: '/admin' },
  { label: 'About', to: '/about' }
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const commandItems = useMemo(
    () => [
      { label: 'Landing Page', action: () => navigate('/') },
      { label: 'Categories', action: () => navigate('/categories') },
      { label: 'Search', action: () => navigate('/search') },
      { label: 'Blog', action: () => navigate('/blog') },
      { label: 'Admin Dashboard', action: () => navigate('/admin') },
      { label: 'Authentication', action: () => navigate('/auth') },
      { label: 'About RootVerse', action: () => navigate('/about') }
    ],
    [navigate]
  );

  return (
    <div className="min-h-screen bg-ink text-slate-100 selection:bg-neon-cyan/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 bg-grid bg-[length:56px_56px] opacity-20" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(61,242,255,0.13),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(178,119,255,0.09),transparent_28%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
          <div className="flex items-center justify-between py-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-neon-cyan/35 bg-white/5 text-lg shadow-glow">
                RV
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.42em] text-neon-cyan/70">RootVerse</p>
                <p className="text-sm text-slate-400">DevOps discovery control center</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/5 p-1 lg:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm transition ${
                      isActive ? 'bg-neon-cyan/15 text-white shadow-glow' : 'text-slate-400 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-neon-cyan/40 hover:bg-white/10 md:inline-flex"
              >
                Search <span className="ml-2 font-mono text-xs text-slate-500">Ctrl K</span>
              </button>
              <Link
                to="/auth"
                className="rounded-full border border-neon-green/30 bg-neon-green/10 px-4 py-2 text-sm font-medium text-neon-green transition hover:bg-neon-green/20"
              >
                Sign in
              </Link>
            </div>
          </div>
        </header>

        <main className="relative flex-1 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-white/5 py-6 text-sm text-slate-500">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>RootVerse builds a premium open-source discovery layer for modern infrastructure teams.</p>
            <p className="font-mono uppercase tracking-[0.28em] text-slate-600">GitHub x Vercel x Control Plane</p>
          </div>
        </footer>
      </div>

      <CommandPalette open={open} onClose={() => setOpen(false)} items={commandItems} />
    </div>
  );
}
