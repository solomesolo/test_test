// Client for the marketplace API.
// With server.py running, every call goes to /api/... on that server.
// On a static host (for example Vercel) there is no server, so the same calls run in the
// browser instead: accounts, orders and connections are kept in this browser's localStorage.
window.GM_API = (function () {
  // ------------------------------------------------------------ server mode
  async function call(method, url, body) {
    const res = await fetch(url, {
      method: method,
      credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error(data.error || 'Request failed (' + res.status + ')');
    return data;
  }

  // Is server.py behind this site? Asked once, on the first call.
  let modePromise = null;
  function mode() {
    if (!modePromise) {
      modePromise = fetch('/api/health', { cache: 'no-store' })
        .then(r => r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : null)
        .then(d => (d && d.ok ? 'server' : 'local'))
        .catch(() => 'local');
    }
    return modePromise;
  }

  // ------------------------------------------------------------ browser mode
  const DB_KEY = 'gm-local-db-v1', SESSION_KEY = 'gm-local-session-v1';
  const nowIso = () => new Date().toISOString().slice(0, 19);
  const rid = (p) => p + Math.random().toString(16).slice(2, 14);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  let memDb = null; // used when localStorage is blocked

  // Demo-only: passwords are hashed in the browser, but this mode is not secure storage.
  async function hashPw(pw, salt) {
    salt = salt || rid('');
    let hex = pw;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
      hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return salt + '$' + hex;
  }
  async function checkPw(pw, stored) { return (await hashPw(pw, stored.split('$')[0])) === stored; }

  function seed() {
    return {
      users: [{ id: 'u_demo', firstName: 'Lena', lastName: 'Hoffmann', email: 'lena.hoffmann@example.de', password: 'demo',
        insurance: 'Private insurance', gp: 'Dr. Jonas Hoffmann' }],
      connections: [{ id: 'c_seed01', userId: 'u_demo', coId: 'probe', svcId: 'p1', since: 'Oct 2026', active: true, orderId: 'o_seed01',
        share: { to_res: true, to_note: true, from_lab: false }, lastSync: '2026-10-12T09:30:00' }],
      orders: [{ id: 'o_seed01', userId: 'u_demo', coId: 'probe', svcId: 'p1', pay: 'card', price: '€69',
        share: { to_res: true, to_note: true, from_lab: false }, createdAt: '2026-10-03T18:12:00', status: 'confirmed' }],
    };
  }
  function load() {
    if (memDb) return memDb;
    let db = null;
    try { db = JSON.parse(store.get(DB_KEY) || 'null'); } catch (e) {}
    memDb = db && db.users ? db : seed();
    return memDb;
  }
  function save(db) { memDb = db; store.set(DB_KEY, JSON.stringify(db)); }
  const strip = (x) => { const o = { ...x }; delete o.userId; return o; };
  function state(db, u) {
    if (!u) return { user: null, connections: [], orders: [] };
    const { password, ...user } = u;
    return { user, connections: db.connections.filter(c => c.userId === u.id).map(strip), orders: db.orders.filter(o => o.userId === u.id).map(strip) };
  }
  function current(db) { const id = store.get(SESSION_KEY); return db.users.find(u => u.id === id) || null; }
  function fail(msg) { throw new Error(msg); }
  function needUser(db) { return current(db) || fail('Please sign in.'); }
  function conn(db, u, id) { return db.connections.find(c => c.userId === u.id && c.id === id) || fail('Connection not found.'); }

  const local = {
    me: async () => { const db = load(); return state(db, current(db)); },
    login: async (email, password) => {
      const db = load(), u = db.users.find(x => x.email.toLowerCase() === String(email || '').trim().toLowerCase());
      const ok = u && (u.id === 'u_demo' ? password === 'demo-password' : await checkPw(password || '', u.password));
      if (!ok) fail('Email or password is incorrect.');
      store.set(SESSION_KEY, u.id); return state(db, u);
    },
    demo: async () => { const db = load(), u = db.users.find(x => x.id === 'u_demo'); store.set(SESSION_KEY, u.id); save(db); return state(db, u); },
    register: async (p) => {
      const db = load(), first = (p.firstName || '').trim(), last = (p.lastName || '').trim(), email = (p.email || '').trim().toLowerCase(), pw = p.password || '';
      if (!first || !last || !email.includes('@')) fail('Please fill in name and a valid email.');
      if (pw.length < 8) fail('Password must be at least 8 characters.');
      if (db.users.some(x => x.email.toLowerCase() === email)) fail('An account with this email already exists. Sign in instead.');
      const u = { id: rid('u_'), firstName: first, lastName: last, email, password: await hashPw(pw), insurance: 'Private insurance', gp: 'Dr. Jonas Hoffmann' };
      db.users.push(u); save(db); store.set(SESSION_KEY, u.id); return state(db, u);
    },
    logout: async () => { store.del(SESSION_KEY); return { ok: true }; },
    order: async (p) => {
      const db = load(), u = needUser(db);
      if (!p.coId || !p.svcId) fail('coId and svcId are required.');
      const share = {}; Object.keys(p.share || {}).forEach(k => { share[k] = !!p.share[k]; });
      const order = { id: rid('o_'), userId: u.id, coId: p.coId, svcId: p.svcId, pay: p.pay || 'card', price: p.price, share, createdAt: nowIso(), status: 'confirmed' };
      db.orders.push(order);
      // One connection per product; re-ordering the same product renews it.
      const old = db.connections.find(c => c.userId === u.id && c.coId === p.coId && c.svcId === p.svcId);
      const connId = old ? old.id : rid('c_');
      db.connections = db.connections.filter(c => c !== old);
      db.connections.push({ id: connId, userId: u.id, coId: p.coId, svcId: p.svcId, since: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        active: true, share, orderId: order.id, lastSync: null });
      order.connectionId = connId;
      save(db); return { ...state(db, u), order: strip(order) };
    },
    sync: async (connId) => { const db = load(), u = needUser(db); conn(db, u, connId).lastSync = nowIso(); save(db); return state(db, u); },
    patchConnection: async (connId, p) => {
      const db = load(), u = needUser(db), c = conn(db, u, connId);
      if ('active' in p) c.active = !!p.active;
      Object.keys(p.share || {}).forEach(k => { c.share[k] = !!p.share[k]; });
      save(db); return state(db, u);
    },
  };

  const server = {
    me: () => call('GET', '/api/me'),
    login: (email, password) => call('POST', '/api/auth/login', { email, password }),
    demo: () => call('POST', '/api/auth/demo'),
    register: (p) => call('POST', '/api/auth/register', p),
    logout: () => call('POST', '/api/auth/logout'),
    order: (p) => call('POST', '/api/orders', p),
    sync: (connId) => call('POST', '/api/connections/' + encodeURIComponent(connId) + '/sync'),
    patchConnection: (connId, p) => call('PATCH', '/api/connections/' + encodeURIComponent(connId), p),
  };

  const api = { mode };
  Object.keys(server).forEach(name => {
    api[name] = (...args) => mode().then(m => (m === 'server' ? server : local)[name](...args));
  });
  return api;
})();
