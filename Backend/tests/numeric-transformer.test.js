import assert from 'node:assert/strict';
import { test } from 'node:test';
import { numericTransformer } from '../src/infrastructure/orm/transformers/numeric.transformer.js';

test('convierte a número los montos que PostgreSQL entrega como texto', () => {
  assert.equal(numericTransformer.from('150.75'), 150.75);
});

test('conserva los montos vacíos como null', () => {
  assert.equal(numericTransformer.from(null), null);
  assert.equal(numericTransformer.from(undefined), null);
});
