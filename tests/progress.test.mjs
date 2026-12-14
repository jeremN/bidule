import { test } from 'node:test';
import assert from 'node:assert/strict';
import { complete, progress, challenge, review, save } from '../src/components/progress.ts';

test('Local progression, legacy counters, difficulty and review intervals', t => {
  const values = new Map([['bidule.puzzle','4']]);
  Object.defineProperty(globalThis, 'localStorage', { configurable:true, value: { getItem: k => values.get(k) ?? null, setItem: (k,v) => values.set(k,v) } });
  t.after(() => { delete globalThis.localStorage; });
  let now = 100000;
  t.mock.method(Date, 'now', () => now);
  const day = 86400000;
  assert.equal(review('jouer'), undefined);
  complete('puzzle');
  assert.deepEqual(progress('puzzle'), {count:5, streak:1, due:now+day});
  assert.equal(challenge('puzzle'), false);
  now += day;
  assert.equal(review('jouer'), 'puzzle');
  assert.equal(review('anglais'), undefined);
  complete('puzzle');
  assert.equal(progress('puzzle').due, now+3*day);
  assert.equal(review('jouer'), undefined);
  assert.equal(challenge('puzzle'), true);
  assert.equal(challenge('odd'), false);
  save('level','easy');
  assert.equal(challenge('puzzle'), false);
  save('level','auto');
  complete('puzzle');
  assert.equal(progress('puzzle').due, now+7*day);
  complete('puzzle',true);
  assert.equal(challenge('puzzle'), false);
  assert.equal(progress('puzzle').due, now+day);
  save('level','plus');
  assert.equal(challenge('puzzle'), true);
});

test('Activities remain playable if browser storage is unavailable', () => {
  assert.doesNotThrow(() => complete('count'));
  assert.equal(review('apprendre'), undefined);
});
