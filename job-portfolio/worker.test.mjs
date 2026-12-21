// Run: node job-portfolio/worker.test.mjs
import assert from 'node:assert/strict';
import { parseRange } from './worker.js';

const size = 1000;
assert.deepEqual(parseRange('bytes=0-1', size), { start: 0, end: 1 });        // Safari's first probe
assert.deepEqual(parseRange('bytes=100-', size), { start: 100, end: 999 });   // open end
assert.deepEqual(parseRange('bytes=-200', size), { start: 800, end: 999 });   // last 200 bytes
assert.deepEqual(parseRange('bytes=-5000', size), { start: 0, end: 999 });    // suffix longer than the file
assert.deepEqual(parseRange('bytes=990-5000', size), { start: 990, end: 999 }); // end past the file is clamped
assert.equal(parseRange('bytes=1000-', size), 'bad');                          // starts past the end: 416
assert.equal(parseRange('bytes=5-2', size), 'bad');
assert.equal(parseRange(null, size), null);                                    // no Range: whole file
assert.equal(parseRange('bytes=0-1,5-9', size), null);                         // multi-range: whole file
assert.equal(parseRange('items=0-1', size), null);
assert.equal(parseRange('bytes=-', size), null);
console.log('parseRange: all cases pass');
