// GoMedicus marketplace AI assistant - floating chat widget.
// Talks to POST /api/assistant; renders product picks as cards that open the product page.
(function () {
  const STORE = 'gm-assistant-v1';
  const WELCOME = { role: 'assistant', content: "Hi, I'm your GoMedicus assistant. Tell me what you'd like to improve or check, and I'll find matching programs and tests from verified partners.",
    suggestions: ['I sleep badly', 'Check my thyroid', 'Lose weight with a doctor', 'What does my GP see?'] };
  let msgs = [], busy = false, open = false;
  try { msgs = JSON.parse(sessionStorage.getItem(STORE) || '[]'); } catch (e) {}
  if (!msgs.length) msgs = [WELCOME];
  const save = () => { try { sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-30))); } catch (e) {} };

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SPARK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';

  function product(p) {
    const cat = (window.GM_PARTNERS || {}).CO || [];
    const co = cat.find(c => c.id === p.coId); if (!co) return null;
    const s = co.services.find(v => v.id === p.svcId); if (!s) return null;
    return { co, s };
  }

  function build() {
    const launcher = el('button', 'gma-launch', SPARK + '<span>Ask AI</span>');
    launcher.setAttribute('aria-label', 'Open the AI health assistant');
    const panel = el('section', 'gma-panel');
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'GoMedicus AI assistant');
    panel.innerHTML =
      '<header class="gma-head"><span class="gma-orb">' + SPARK + '</span>' +
      '<span class="gma-title"><strong>GoMedicus Assistant</strong><small>Finds programs and tests · not medical advice</small></span>' +
      '<button class="gma-icon gma-reset" title="New chat" aria-label="Start a new chat"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>' +
      '<button class="gma-icon gma-close" aria-label="Close assistant"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="gma-log" aria-live="polite"></div>' +
      '<form class="gma-form"><input class="gma-input" placeholder="Describe your goal or symptoms…" autocomplete="off" aria-label="Message">' +
      '<button class="gma-send" aria-label="Send"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
      '<div class="gma-foot">In an emergency call 112 · <span class="gma-engine"></span></div>';
    document.body.append(launcher, panel);

    const log = panel.querySelector('.gma-log'), form = panel.querySelector('form'), input = panel.querySelector('.gma-input');
    const setOpen = (v) => { open = v; panel.classList.toggle('is-open', v); launcher.classList.toggle('is-hidden', v); if (v) { render(); setTimeout(() => input.focus(), 150); } };
    launcher.onclick = () => setOpen(true);
    panel.querySelector('.gma-close').onclick = () => setOpen(false);
    panel.querySelector('.gma-reset').onclick = () => { msgs = [WELCOME]; save(); render(); };
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) setOpen(false); });
    form.onsubmit = (e) => { e.preventDefault(); send(input.value); input.value = ''; };

    function render() {
      log.innerHTML = '';
      msgs.forEach((m, i) => {
        const row = el('div', 'gma-row gma-' + m.role);
        row.append(el('div', 'gma-bubble', esc(m.content)));
        (m.picks || []).forEach(p => {
          const x = product(p); if (!x) return;
          const card = el('button', 'gma-pick',
            '<span class="gma-tile" style="--c:' + x.co.color + ';--t:' + x.co.tint + '"><b>' + esc(x.co.mono) + '</b></span>' +
            '<span class="gma-pick-body"><strong>' + esc(x.s.name) + '</strong><small>' + esc(x.co.name) + ' · ' + esc(x.s.price) + (x.s.period === 'one-time' ? '' : ' ' + esc(x.s.period)) +
            ' · ★ ' + x.co.rating.toFixed(1) + '</small>' + (p.why ? '<em>' + esc(p.why) + '</em>' : '') + '</span><span class="gma-go">→</span>');
          card.onclick = () => { location.hash = '#/partner/' + x.co.id + '/product/' + x.s.id; if (innerWidth < 640) setOpen(false); };
          row.append(card);
        });
        if (i === msgs.length - 1 && m.suggestions && m.suggestions.length && !busy) {
          const chips = el('div', 'gma-chips');
          m.suggestions.forEach(s => { const c = el('button', 'gma-chip', esc(s)); c.onclick = () => send(s); chips.append(c); });
          row.append(chips);
        }
        log.append(row);
      });
      if (busy) log.append(el('div', 'gma-row gma-assistant', '<div class="gma-bubble gma-typing"><i></i><i></i><i></i></div>'));
      const last = [...msgs].reverse().find(m => m.engine);
      panel.querySelector('.gma-engine').textContent = last ? (last.engine === 'claude' ? 'Powered by Claude' : 'Built-in assistant') : 'AI assistant';
      log.scrollTop = log.scrollHeight;
    }

    async function send(text) {
      text = (text || '').trim(); if (!text || busy) return;
      msgs.push({ role: 'user', content: text }); busy = true; render();
      try {
        const history = msgs.map(m => ({ role: m.role, content: m.content }));
        let d = null;
        const onServer = window.GM_API && GM_API.mode ? (await GM_API.mode()) === 'server' : true;
        if (onServer) {
          const res = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: history, context: location.hash }) });
          if (res.ok) d = await res.json();
        }
        // Static hosting (no server.py): answer in the browser with the built-in assistant.
        if (!d && window.GMLocalAssistant) { await new Promise(r => setTimeout(r, 350)); d = GMLocalAssistant.answer(history); }
        if (!d) throw new Error('no answer');
        msgs.push({ role: 'assistant', content: d.reply || 'Sorry, something went wrong.', picks: d.picks || [], suggestions: d.suggestions || [], engine: d.engine });
      } catch (e) {
        msgs.push({ role: 'assistant', content: 'I could not reach the server. Please try again.', suggestions: [text] });
      }
      busy = false; save(); render();
    }

    window.GMAssistant = { open: (prefill) => { setOpen(true); if (prefill) send(prefill); } };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
