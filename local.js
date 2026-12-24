// Stockage local : hors de Claude, l'app garde ses données dans le navigateur (localStorage).
if (!window.claude?.use) {
  const KEY = 'mes-abonnements';
  const sub = (name, day, icon, color, img) =>
    ({ name, day, from: '2026-12-01', to: '', prices: [], freq: 'month', icon, color, img });

  // Contenu du premier lancement : les prix et le portefeuille se saisissent dans l'app.
  const START = {
    netflix: sub('Netflix', 11, 'film', '#c4203a', ''),
    apple: sub('Apple', 17, 'cloud', '#1769d2', ''),
    youtube: sub('YouTube', 22, 'video', '#b52a85', ''),
    claude: sub('Claude', 30, 'chat', '#b4532f', ''),
  };

  const read = () => JSON.parse(localStorage.getItem(KEY) || 'null') || START;
  let listener = null;
  const emit = () => listener?.({
    docs: Object.entries(read()).map(([id, d]) => ({ id, data: () => d })),
    metadata: { fromCache: false },
  });
  const change = fn => { const all = { ...read() }; fn(all); localStorage.setItem(KEY, JSON.stringify(all)); emit(); };

  const collection = () => ({
    doc: id => ({
      set: async d => change(all => { all[id] = d; }),
      delete: async () => change(all => { delete all[id]; }),
    }),
    add: async d => change(all => { all['x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)] = d; }),
    onSnapshot: (next, error) => { listener = next; try { emit(); } catch (e) { error?.(e); } },
  });
  addEventListener('storage', e => { if (e.key === KEY) emit(); });
  window.claude = { use: async name => name === 'db' ? { collection } : null };
}
