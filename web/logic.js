// Pure rules: streaks, review scheduling and lesson building. No DOM, so Node can test it.
(function (root) {
  const MAX_FREEZES = 3;      // freezes held at most
  const RECHARGE_DAYS = 5;    // practice days that earn one back
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // days until review, by box
  const LESSON_SIZE = 4;

  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dayNum = k => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const numDay = n => new Date(n * 864e5).toISOString().slice(0, 10); // n is already a calendar day, so UTC is right here
  const addDays = (k, n) => numDay(dayNum(k) + n);

  // Replays every practice day, so two devices can never disagree about the streak.
  function streak(days, today) {
    const list = [...new Set(days)].filter(k => k <= today).sort();
    let count = 0, best = 0, freezes = MAX_FREEZES, charge = 0, prev = null;
    const frozen = [];
    const cover = (from, missed) => {
      if (missed <= 0) return;
      if (missed <= freezes) {
        freezes -= missed;
        for (let i = 1; i <= missed; i++) frozen.push(numDay(from + i));
      } else count = 0; // too long a gap: the streak ends and unspent freezes are kept
    };
    for (const k of list) {
      const n = dayNum(k);
      if (prev !== null) cover(prev, n - prev - 1);
      count++;
      best = Math.max(best, count);
      if (freezes < MAX_FREEZES && ++charge >= RECHARGE_DAYS) { freezes++; charge = 0; }
      prev = n;
    }
    if (prev !== null) cover(prev, dayNum(today) - prev - 1);
    return {
      count, best, freezes, frozen,
      doneToday: list.includes(today),
      toRecharge: freezes < MAX_FREEZES ? RECHARGE_DAYS - charge : 0,
    };
  }

  function grade(card, correct, today) {
    const box = correct ? Math.min((card ? card.b : 0) + 1, INTERVALS.length - 1) : 1;
    return { b: box, d: addDays(today, INTERVALS[box]) };
  }

  const shuffle = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const lessonCount = unit => Math.ceil(unit.items.length / LESSON_SIZE);

  function choice(unit, i, style) {
    const it = unit.items[i], base = { t: 'choice', u: unit.id, i };
    if (unit.kind !== 'vocab') {
      return { ...base, prompt: it.q, ans: it.a, opts: shuffle([it.a, ...it.w]), note: it.note };
    }
    const others = shuffle(unit.items.filter((_, j) => j !== i)).slice(0, 3);
    const note = `${it.word}: ${it.def}.`;
    if (style === 'def') return { ...base, ask: 'What does this mean?', prompt: it.word, big: 1, ans: it.def, opts: shuffle([it.def, ...others.map(o => o.def)]), note: it.ex.replace('___', it.word) };
    if (style === 'blank') return { ...base, ask: 'Fill the gap', prompt: it.ex, ans: it.word, opts: shuffle([it.word, ...others.map(o => o.word)]), note };
    return { ...base, ask: 'Which word means this?', prompt: it.def, ans: it.word, opts: shuffle([it.word, ...others.map(o => o.word)]), note };
  }
  const typed = (unit, i) => {
    const it = unit.items[i];
    return { t: 'type', u: unit.id, i, ask: 'Type the word', prompt: it.def, hint: `Starts with ${it.word[0]}, ${it.word.length} letters`, ans: it.word, note: it.ex.replace('___', it.word) };
  };
  const match = (unit, ids) => ({ t: 'match', u: unit.id, left: shuffle(ids), right: shuffle(ids), done: [] });
  function order(unit, ids) {
    const seen = new Set();
    const ok = ids.filter(i => { const it = unit.items[i]; if (!Number.isFinite(it.y) || !it.ev || seen.has(it.y)) return false; seen.add(it.y); return true; });
    if (ok.length < 3) return null;
    return { t: 'order', u: unit.id, ids: shuffle(ok), picked: [], ans: [...ok].sort((a, b) => unit.items[a].y - unit.items[b].y) };
  }

  // n < lessonCount: teach and test four items. n === lessonCount: checkpoint on the whole unit.
  function buildLesson(unit, n) {
    const all = unit.items.map((_, i) => i), vocab = unit.kind === 'vocab';
    if (n >= lessonCount(unit)) {
      const q = shuffle(all).map((i, k) => vocab ? (k % 2 ? typed(unit, i) : choice(unit, i, 'blank')) : choice(unit, i));
      const o = !vocab && order(unit, shuffle(all).slice(0, 5));
      return o ? [...q, o] : q;
    }
    const ids = all.slice(n * LESSON_SIZE, (n + 1) * LESSON_SIZE), out = [];
    ids.forEach((i, k) => {
      out.push({ t: 'teach', u: unit.id, i });
      if (k % 2 || k === ids.length - 1) ids.slice(k - (k % 2), k + 1).forEach(j => out.push(choice(unit, j, 'def')));
    });
    if (vocab) {
      if (ids.length > 1) out.push(match(unit, ids));
      shuffle(ids).forEach(i => out.push(choice(unit, i, 'blank')));
    } else {
      const o = order(unit, ids);
      if (o) out.push(o);
    }
    return out;
  }

  // progress: { unitId: { cards: { index: {b, d} } } }
  function dueCards(units, progress, today) {
    const out = [];
    for (const u of units) for (const [i, c] of Object.entries((progress[u.id] || {}).cards || {})) {
      if (u.items[i] && c.d <= today) out.push({ u, i: +i, c });
    }
    return out.sort((a, b) => (a.c.d < b.c.d ? -1 : a.c.d > b.c.d ? 1 : 0));
  }
  const buildReview = due => shuffle(due.slice(0, 12)).map(({ u, i, c }) =>
    u.kind === 'vocab' && c.b >= 2 ? typed(u, i) : choice(u, i, Math.random() < .5 ? 'blank' : 'word'));

  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

  // Checks a unit written by Claude before it is saved. Returns null if it is unusable.
  function cleanUnit(raw, kind, id) {
    const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
    if (!raw || !Array.isArray(raw.items)) return null;
    const seen = new Set();
    const items = raw.items.map(r => {
      if (!r) return null;
      if (kind === 'vocab') {
        const it = { word: s(r.word, 40), pos: s(r.pos, 20), def: s(r.def, 120).replace(/\.$/, ''), ex: s(r.ex, 240) };
        return it.word && it.def && it.ex.includes('___') ? it : null;
      }
      const a = s(r.a, 120);
      const w = [...new Set((Array.isArray(r.w) ? r.w : []).map(x => s(x, 120)))].filter(x => x && norm(x) !== norm(a)).slice(0, 3);
      const it = { q: s(r.q, 240), a, w, note: s(r.note, 400) };
      if (Number.isInteger(r.y) && s(r.ev, 80)) { it.y = r.y; it.ev = s(r.ev, 80); }
      return it.q && it.a && it.w.length === 3 && it.note ? it : null;
    }).filter(it => {
      const key = it && norm(it.word || it.q);
      if (!it || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 8);
    return items.length >= 4 ? { id, kind, title: s(raw.title, 60) || 'My unit', items } : null;
  }

  const api = { MAX_FREEZES, RECHARGE_DAYS, dayKey, addDays, dayNum, streak, grade, shuffle, lessonCount, buildLesson, buildReview, dueCards, norm, cleanUnit };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Logic = api;
})(typeof self !== 'undefined' ? self : this);
