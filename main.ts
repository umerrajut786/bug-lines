// Self-incriminating bug-report subject line, max 200 chars, to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  "BUG: App deleted my draft after I clicked 'Delete draft' three times to check whether it was really sure.";
// Why this line, in detail:
// - The "BUG:" prefix and subject-line shape make it read instantly as
//   a real ticket, which the brief asks for before any joke lands.
// - The complaint is aimed at the app, but the evidence in the same
//   breath convicts the reporter: they clicked "Delete draft" themselves.
// - Three times is the self-incriminating escalation — one click could
//   be a slip, three is a deliberate experiment on their own work.
// - "To check whether it was really sure" gives the reporter a motive
//   that is somehow both logical and indefensible, the core of the gag.
// - Quoting the button label keeps it visual and general-audience:
//   everyone has stared down a delete confirmation and lost.
const cap = 200;
for (const cue of ['BUG:', 'Delete draft', 'three times']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
