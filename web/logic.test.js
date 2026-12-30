// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('./logic.js');
const C = require('./content.js');

const run = (start, offsets) => offsets.map(n => L.addDays(start, n));
const S = '2026-12-20';

test('new user has no streak and three freezes', () => {
  const s = L.streak([], S);
  assert.deepEqual([s.count, s.freezes, s.doneToday], [0, 3, false]);
});

test('consecutive days count, across a year boundary, and today is not missed until it is over', () => {
  const days = run('2026-12-30', [0, 1, 2]);
  assert.equal(L.streak(days, '2027-01-01').count, 3);
  const next = L.streak(days, '2027-01-02');
  assert.deepEqual([next.count, next.freezes, next.doneToday], [3, 3, false]);
});

test('a missed day spends a freeze and keeps the streak', () => {
  const s = L.streak(run(S, [0, 1, 3]), L.addDays(S, 3));
  assert.deepEqual([s.count, s.freezes, s.frozen], [3, 2, [L.addDays(S, 2)]]);
});

test('three missed days survive, four do not', () => {
  const three = L.streak(run(S, [0, 1]), L.addDays(S, 5));
  assert.deepEqual([three.count, three.freezes], [2, 0]);
  const four = L.streak(run(S, [0, 1]), L.addDays(S, 6));
  assert.equal(four.count, 0);
  assert.equal(four.best, 2);
});

test('five practice days earn a freeze back, never above three', () => {
  const four = L.streak(run(S, [0, 2, 3, 4, 5]), L.addDays(S, 5));
  assert.deepEqual([four.freezes, four.toRecharge], [2, 1]);
  const five = L.streak(run(S, [0, 2, 3, 4, 5, 6]), L.addDays(S, 6));
  assert.deepEqual([five.freezes, five.toRecharge], [3, 0]);
  assert.equal(L.streak(run(S, [...Array(40).keys()]), L.addDays(S, 39)).freezes, 3);
});

test('review intervals grow when right and reset when wrong', () => {
  let c;
  const gaps = [];
  for (let i = 0; i < 6; i++) { c = L.grade(c, true, S); gaps.push(L.dayNum(c.d) - L.dayNum(S)); }
  assert.deepEqual(gaps, [1, 3, 7, 14, 30, 30]);
  assert.deepEqual(L.grade(c, false, S), { b: 1, d: L.addDays(S, 1) });
});

test('built-in content is well formed', () => {
  const ids = new Set();
  for (const u of [...C.vocab, ...C.history]) {
    assert.ok(!ids.has(u.id)); ids.add(u.id);
    assert.equal(u.items.length, 8, u.id);
    for (const it of u.items) {
      if (u.kind === 'vocab') assert.equal(it.ex.split('___').length, 2, it.word);
      else {
        assert.equal(new Set([it.a, ...it.w]).size, 4, it.q);
        assert.ok(it.note && it.ev && Number.isInteger(it.y), it.q);
      }
    }
    assert.ok(L.cleanUnit(u, u.kind, u.id).items.length === 8, u.id);
  }
});

test('every lesson question has its answer among four options, and orders are chronological', () => {
  for (const u of [...C.vocab, ...C.history]) for (let n = 0; n <= L.lessonCount(u); n++) {
    const q = L.buildLesson(u, n);
    const taught = q.filter(e => e.t === 'teach').map(e => e.i);
    assert.equal(taught.length, n < 2 ? 4 : 0);
    for (const e of q) {
      if (e.t === 'choice') { assert.equal(new Set(e.opts).size, 4); assert.ok(e.opts.includes(e.ans)); }
      if (e.t === 'order') assert.deepEqual(e.ans.map(i => u.items[i].y), e.ans.map(i => u.items[i].y).sort((a, b) => a - b));
    }
    if (n < 2) taught.forEach(i => assert.ok(q.findIndex(e => e.t === 'teach' && e.i === i) < q.findIndex(e => e.t === 'choice' && e.i === i)));
  }
});

test('only due cards are reviewed', () => {
  const p = { v1: { cards: { 0: { b: 1, d: S }, 1: { b: 1, d: L.addDays(S, 1) }, 99: { b: 1, d: S } } } };
  const due = L.dueCards([...C.vocab], p, S);
  assert.deepEqual(due.map(d => d.i), [0]);
  assert.equal(L.buildReview(due).length, 1);
});

test('malformed generated units are rejected or trimmed', () => {
  assert.equal(L.cleanUnit({ items: 'x' }, 'facts', 'c'), null);
  assert.equal(L.cleanUnit({ items: [null, { q: 'a' }] }, 'facts', 'c'), null);
  const good = C.history[0].items.slice(0, 5);
  assert.equal(L.cleanUnit({ title: 'T', items: [...good, good[0], { q: 'bad' }] }, 'facts', 'c').items.length, 5);
});
