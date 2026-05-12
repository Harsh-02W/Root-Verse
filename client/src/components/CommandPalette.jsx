import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function CommandPalette({ open, onClose, items }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
  }, [items, query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-[#08111d]/95 shadow-2xl shadow-black/50"
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="border-b border-white/5 px-5 py-4">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan/70">Command Palette</p>
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search routes and actions..."
                className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-neon-cyan/40"
              />
            </div>
            <div className="max-h-80 overflow-auto p-2">
              {filtered.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    onClose();
                    setQuery('');
                  }}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-slate-600">Enter</span>
                </button>
              ))}
              {!filtered.length ? <p className="px-4 py-6 text-sm text-slate-500">No matching commands.</p> : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
