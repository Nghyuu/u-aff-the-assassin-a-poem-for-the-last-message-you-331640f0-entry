import { writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

// "The House Keeps the Light On" — a goodbye to the childhood home,
// typed in the family group chat the night the sale closed, never sent.
const POEM = `I typed it in the driveway, engine running,
the For Sale sign already gone from the lawn:
Goodbye, house. Thank you for keeping us.

The kitchen wall still knows my height in pencil,
every birthday marked in the doorframe's grain.
I wanted to tell the rooms they did their work —
held the arguments, the fevers, the burnt-toast Sundays,
the dog asleep in the doorway like a held door.

Instead I watched the porch light come on
with no one left to come home to it,
and deleted the sentence like a tenant
leaving the key under the mat one last time.

Somewhere inside, the radiators tick their old code.
The house keeps the light on for a family
that has already moved out.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error('MAKEFUN_OUTPUT_DIR is not set');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, POEM, 'utf8');
try {
  chmodSync(outFile, 0o644);
} catch {
  // file permissions are best-effort; the poem itself is already written
}
