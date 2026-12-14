import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forecasts, weatherSymbol } from '../src/worlds/forecast.js';

test('Weather controls and listening games have distinct pictures and prompts', () => {
  const values = Object.values(forecasts);
  for (const column of [0,1,2]) {
    const words = values.map(row => row[column]);
    assert.ok(words.every(text => typeof text === 'string' && text.trim()));
    assert.equal(new Set(words).size, values.length);
  }
  const symbols = Object.keys(forecasts).map(weatherSymbol);
  assert.equal(new Set(symbols).size, values.length);
  for (const svg of symbols) {
    assert.match(svg, /<path|<circle/);
    assert.doesNotMatch(svg, /undefined/);
  }
});

test('Weather presets stay within the station instrument ranges', () => {
  for (const [,,,wind,rain] of Object.values(forecasts)) {
    assert.ok(wind >= 0 && wind <= 100);
    assert.ok(rain >= 0 && rain <= 20);
  }
});
