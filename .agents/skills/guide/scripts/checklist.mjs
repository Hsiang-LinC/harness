import { readFileSync } from 'node:fs';

const usage = `Usage:
  node checklist.mjs init <playbook.md> <section>
  node checklist.mjs check <playbook.md> <section> <note.md|->

Init prints a Markdown section with editable todos for numbered playbook steps.
Check reads one named level-two heading; use - to read the note from stdin.
Keep the T IDs when editing, reordering, or checking off items. Extra unnumbered
todos are allowed. Use distinct section names for different runs of a playbook.

Exit 0: every expected ID occurs once; unchecked IDs are reported as pending.
Exit 1: a section or todo has a structural issue.
Exit 2: invalid input. If the playbook cannot be parsed, copy its steps manually.

Read the playbook for full instructions. The check verifies checklist structure.`;

function* markdownLines(text) {
  let fence;
  for (const line of text.split(/\r?\n/)) {
    const marker = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
    } else if (marker) {
      fence = marker[1];
    } else {
      yield line;
    }
  }
}

function label(text) {
  return text.match(/^\*\*(.+?)\*\*/)?.[1] ?? text.split(/(?<=\.)\s/)[0].trimEnd();
}

function playbookSteps(source) {
  const steps = [];
  let outer = 0;
  let checkpointItem = 0;
  for (const line of markdownLines(source)) {
    const step = /^(\d+)\. (\S.*)$/.exec(line);
    if (step) {
      outer++;
      checkpointItem = 0;
      if (step[1] !== String(outer)) {
        throw new Error('Expected consecutive numbered playbook steps starting at 1. Copy the playbook steps manually.');
      }
      steps.push({ id: `T${outer}`, text: label(step[2]) });
    } else if (outer && /^ {3}- \*\*\S.*?\*\*/.test(line)) {
      checkpointItem++;
      steps.push({ id: `T${outer}.${checkpointItem}`, text: label(line.trim().slice(2)), indent: '  ' });
    }
  }
  if (!outer) throw new Error('No numbered playbook steps found. Copy the playbook steps manually.');
  return steps;
}

function checkSection(steps, section, note) {
  const expected = new Set(steps.map(({ id }) => id));
  const seen = new Set();
  const pending = new Set();
  const problems = [];
  let active = false;
  let matches = 0;
  for (const line of markdownLines(note)) {
    const heading = /^ {0,3}(#{1,2})(?:[ \t]+(.*)|$)/.exec(line);
    if (heading) {
      const title = heading[2]?.trim().replace(/[ \t]+#+$/, '');
      active = heading[1] === '##' && title === section;
      if (active) matches++;
      continue;
    }
    if (!active) continue;

    const task = /^ {0,3}[-*+] \[([ xX])\][ \t]+(T\d+(?:\.\d+)?)(?:[ \t]+(.*)|$)/.exec(line);
    if (!task) continue;
    const [, state, id, label] = task;
    if (seen.has(id)) problems.push(`Duplicate ${id}`);
    if (!expected.has(id)) problems.push(`Unknown ${id}`);
    if (!label?.trim()) problems.push(`Missing label for ${id}`);
    seen.add(id);
    if (state === ' ' && expected.has(id)) pending.add(id);
  }

  if (matches !== 1) {
    console.error(`Expected exactly one section "${section}", found ${matches}.`);
    return 1;
  }
  for (const { id } of steps) {
    if (!seen.has(id)) problems.push(`Missing ${id}`);
  }
  for (const problem of problems) console.error(`${section}: ${problem}`);
  if (!problems.length) console.log(`${section}: all ${expected.size} expected IDs present once.`);
  console.log(`${section}: pending ${[...pending].join(', ') || 'none'}.`);
  return problems.length ? 1 : 0;
}

const args = process.argv.slice(2);
if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log(usage);
} else {
  const [command, playbook, section, note] = args;
  const validCommand = (command === 'init' && args.length === 3) || (command === 'check' && args.length === 4 && note);
  try {
    if (!validCommand || !playbook || !section?.trim() || section.trim() !== section || /[\r\n]|[ \t]+#+$/.test(section)) {
      throw new Error(usage);
    }
    const steps = playbookSteps(readFileSync(playbook, 'utf8'));
    if (command === 'init') {
      console.log(`## ${section}\n\n` + steps.map(({ id, text, indent = '' }) => `${indent}- [ ] ${id} ${text}`).join('\n'));
    } else {
      process.exitCode = checkSection(steps, section, readFileSync(note === '-' ? 0 : note, 'utf8'));
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
