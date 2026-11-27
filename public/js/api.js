// Thin client for the local marketplace API (see server.py).
window.GM_API = (function () {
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
  return {
    me: () => call('GET', '/api/me'),
    login: (email, password) => call('POST', '/api/auth/login', { email, password }),
    demo: () => call('POST', '/api/auth/demo'),
    register: (p) => call('POST', '/api/auth/register', p),
    logout: () => call('POST', '/api/auth/logout'),
    order: (p) => call('POST', '/api/orders', p),
    sync: (connId) => call('POST', '/api/connections/' + encodeURIComponent(connId) + '/sync'),
    patchConnection: (connId, p) => call('PATCH', '/api/connections/' + encodeURIComponent(connId), p),
  };
})();
