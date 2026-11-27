// Built-in assistant that runs in the browser, for static hosting without server.py.
// A port of local_answer() / answer() in assistant.py: keep the two in step when changing one.
window.GMLocalAssistant = (function () {
  const EMERGENCY = /chest pain|heart attack|stroke|can'?t breathe|cannot breathe|short(ness)? of breath|suicid|kill myself|end my life|overdose|unconscious|severe bleeding|brustschmerz|notfall/i;
  const EMERGENCY_REPLY = 'This sounds like it could be an emergency. Please call 112 now, or go to the nearest emergency room. ' +
    'For urgent but non-life-threatening problems in Germany, call the on-call medical service on 116117. ' +
    'If you are having thoughts of ending your life, you can reach the Telefonseelsorge any time on 0800 111 0 111.';
  const DEFAULT_SUGGESTIONS = ['I sleep badly', 'Check my thyroid', 'Lose weight with a doctor', 'What does my GP see?'];
  const TOPICS = [
    [/gp|doctor see|share|sync|privacy|data|consent|datenschutz/, 'data'],
    [/^\s*(hi|hello|hey|hallo|guten tag|moin)\b|how (does|do) (it|this|the marketplace) work|what is this|help me|what can you/, 'about'],
    [/compare|difference|vs\.?|versus|which is better/, 'compare'],
  ];
  const price = (p) => parseFloat(String(p).replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;

  function localAnswer(cat, text) {
    const q = text.toLowerCase();
    let budget = null;
    const m = q.match(/(under|below|less than|max(imum)?|up to|bis)\s*€?\s*(\d+)/);
    if (m) budget = parseFloat(m[3]); else if (/cheap|budget|affordable|günstig/.test(q)) budget = 50;

    const words = (q.match(/[a-zäöüß0-9]+/g) || []).filter(w => w.length > 2);
    const scored = [];
    cat.CO.forEach(co => {
      const kws = (cat.KEYWORDS || {})[co.id] || [];
      let coHit = kws.filter(k => q.includes(k)).length * 2 + (q.includes(co.name.toLowerCase()) ? 3 : 0);
      coHit += words.filter(w => co.cat.toLowerCase().includes(w) || co.tagline.toLowerCase().includes(w)).length;
      co.services.forEach(s => {
        const hay = [s.name, s.desc || '', s.sub || '', s.badge || ''].join(' ').toLowerCase();
        let score = coHit + words.filter(w => hay.includes(w)).length * 2;
        if (score <= 0) return;
        if (budget !== null && price(s.price) > budget) return;
        if (s.badge === 'Most popular') score += 0.5;
        scored.push([score, co, s]);
      });
    });
    scored.sort((a, b) => b[0] - a[0]);

    const topicHit = TOPICS.find(([re]) => re.test(q)), topic = topicHit ? topicHit[1] : null;
    if (topic === 'data' && !scored.length) return {
      reply: 'You decide what is shared. When you order, you switch each item on or off. For example, lab results can go to your GP, ' +
        'and your medication plan can go to the partner. Items you share sync into your GoMedicus profile after the partner sends its first ' +
        'results. You can change or revoke this at any time under My health services, and "What your GP sees" shows exactly what your GP can see.',
      picks: [], suggestions: ['Show me lab tests', 'Open my health services', 'Is my data stored in Germany?'] };
    if (topic === 'about' && !scored.length) return {
      reply: 'I can help you find the right health program or test from our verified partners. Tell me what is bothering you or what you ' +
        'want to check, for example "I wake up at night" or "vitamin test under €70", and I\'ll suggest options. I\'ll also explain what data ' +
        'each one can share with your GP.',
      picks: [], suggestions: DEFAULT_SUGGESTIONS };
    if (!scored.length) {
      const cats = [...new Set(cat.CO.map(c => c.cat))].sort().join(', ');
      return { reply: "I couldn't find a matching product" + (budget !== null ? ' within that budget' : '') + '. Our partners cover ' + cats +
        '. Could you describe your goal or symptoms in a few words?', picks: [], suggestions: DEFAULT_SUGGESTIONS };
    }

    const top = [], seen = new Set();
    for (const [, co, s] of scored) { // prefer variety across partners
      if (seen.has(co.id) && scored.length > 3) continue;
      seen.add(co.id); top.push([co, s]);
      if (top.length === 3) break;
    }
    const first = top[0][0];
    const lines = ['Here are good matches from verified partners' + (budget !== null ? ' within your budget' : '') + ':'];
    const picks = top.map(([co, s]) => ({ coId: co.id, svcId: s.id, why: s.desc || '' }));
    lines.push('With your consent, ' + first.name + ' can sync ' + first.toGp.slice(0, 2).map(d => d.label.toLowerCase()).join(', ') + ' to your GoMedicus profile.');
    if (topic === 'compare' && top.length > 1) {
      const [a, b] = top;
      lines.push(a[1].name + ' costs ' + a[1].price + ' ' + a[1].period + ', and ' + b[1].name + ' costs ' + b[1].price + ' ' + b[1].period + '.');
    }
    return { reply: lines.join(' '), picks, suggestions: ['Something cheaper', 'What data is shared?', 'Compare these'] };
  }

  function answer(messages) {
    const cat = window.GM_PARTNERS;
    const users = messages.filter(m => m.role === 'user' && m.content).map(m => m.content);
    const last = (users[users.length - 1] || '').trim();
    if (!last) return { reply: 'Hi! What would you like to improve or check about your health?', picks: [], suggestions: DEFAULT_SUGGESTIONS, engine: 'local' };
    if (EMERGENCY.test(last)) return { reply: EMERGENCY_REPLY, picks: [], suggestions: [], engine: 'safety' };
    let out = localAnswer(cat, last);
    if (!out.picks.length && users.length > 1) { // follow-ups like "something cheaper": reuse the previous request
      const again = localAnswer(cat, users[users.length - 2] + ' ' + last);
      if (again.picks.length) out = again;
    }
    out.picks = out.picks.slice(0, 3);
    out.engine = 'local';
    return out;
  }

  return { answer };
})();
