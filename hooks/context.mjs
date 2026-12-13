import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { access } from 'node:fs/promises';

const event = process.argv[2];
if (!['SessionStart', 'SubagentStart'].includes(event)) {
  throw new Error('Unsupported Harness hook event');
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cli = join(root, 'lib/harness.mjs');
await access(cli);
const quote = value => process.platform === 'win32'
  ? `'${value.replaceAll("'", "''")}'`
  : `'${value.replaceAll("'", "'\\''")}'`;
const base = `This repo uses Harness.`;
const cliPath = quote(cli);
const pointer = `The harness CLI is at ${cliPath}; unless \`harness\` is on PATH, run each \`harness <command>\` in the Harness skills as \`node ${cliPath} <command>\`.`;
const context = event === 'SessionStart'
  ? `${base} ${pointer} Advancing tracked work goes through the CLI: \`harness claim <issue>\` to start or continue it, \`harness read <issue>\` to see where it stands, \`leave\`, \`review save\` and \`complete\`. A merge needs the person's explicit request that names its scope ("merge #41"), or their answer to your question that names it, recorded verbatim with \`--authorized-by\`, or the person's merge policy (the \`merge-authorization\` block) with \`--policy\`; "go" or "ship" grants none. Creating or rearranging works, or changing an agreed Deliverable or Acceptance, is proposed first, and a request outside the Acceptance is recorded as a \`needs-triage\` work that starts only with the person's agreement.`
  : `${base} ${pointer}`;
const output = JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: context } });
if (Buffer.byteLength(output) > 16384) throw new Error('Harness installed entry context exceeds 16 KiB');
process.stdout.write(output + '\n');
