import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = "BUG: App deleted my draft after I clicked 'Delete draft' three times to check whether it was really sure.";
test('writes the exact entry within 200 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 200, `${expected.length} chars`);
  assert.ok(!expected.includes('\n'));
  for (const cue of ["BUG:", "Delete draft", "three times"]) assert.ok(expected.includes(cue), cue);
});
