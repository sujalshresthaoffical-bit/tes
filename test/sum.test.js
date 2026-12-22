import test from 'node:test';
import assert from 'node:assert';
import {sum} from '../public/sum.js';

test('add two numbers',()=> {
    assert.strictEqual(sum(3,5),8);
});
