#!/usr/bin/env node
// Prints implementation status of every OpenSpec change and the next change to pick up.
// Usage: node scripts/openspec-status.mjs [--check]
//   --check  exit 1 if docs/openspecs/README.md Status Board disagrees with the folders/tasks.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const changesDir = join(root, 'docs/openspecs/changes');
const archiveDir = join(changesDir, 'archive');
const specsDir = join(root, 'docs/openspecs/specs');
const readmePath = join(root, 'docs/openspecs/README.md');
const specsReadmePath = join(specsDir, 'README.md');

const subdirs = (p) =>
  existsSync(p) ? readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];

function countTasks(dir) {
  const file = join(dir, 'tasks.md');
  if (!existsSync(file)) return { done: 0, total: 0 };
  const lines = readFileSync(file, 'utf8').split('\n');
  let done = 0;
  let total = 0;
  for (const line of lines) {
    const m = line.match(/^\s*- \[( |x|X)\]/);
    if (!m) continue;
    total++;
    if (m[1] !== ' ') done++;
  }
  return { done, total };
}

function readMeta(dir) {
  const file = join(dir, 'proposal.md');
  if (!existsSync(file)) return { deps: [], capability: null };
  const text = readFileSync(file, 'utf8');
  const depMatch = text.match(/\*\*Depends on:\*\*\s*([^\n·]*)/);
  const deps = depMatch ? depMatch[1].split(',').map((s) => s.trim()).filter((s) => /^\d+$/.test(s)) : [];
  const capMatch = text.match(/\*\*Capability:\*\*\s*`([^`]+)`/);
  return { deps, capability: capMatch ? capMatch[1] : null };
}

const changes = [];
for (const name of subdirs(changesDir)) {
  if (name === 'archive') continue;
  const dir = join(changesDir, name);
  const { done, total } = countTasks(dir);
  const { deps, capability } = readMeta(dir);
  const status =
    total > 0 && done === total ? 'Implemented (unarchived)' : done > 0 ? 'In progress' : 'Not started';
  changes.push({ id: name, num: name.slice(0, 2), status, done, total, deps, capability });
}
for (const name of subdirs(archiveDir)) {
  const m = name.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (!m) continue;
  const dir = join(archiveDir, name);
  const { done, total } = countTasks(dir);
  const { deps, capability } = readMeta(dir);
  changes.push({ id: m[2], num: m[2].slice(0, 2), status: `Archived ${m[1]}`, done, total, deps, capability });
}
changes.sort((a, b) => a.num.localeCompare(b.num));

const archived = new Set(changes.filter((c) => c.status.startsWith('Archived')).map((c) => c.num));
const problems = [];

console.log('Change'.padEnd(42) + 'Tasks'.padEnd(9) + 'Deps'.padEnd(20) + 'Status');
for (const c of changes) {
  const deps = c.deps.map((d) => (archived.has(d) ? `${d}✓` : d)).join(',') || '—';
  console.log(c.id.padEnd(42) + `${c.done}/${c.total}`.padEnd(9) + deps.padEnd(20) + c.status);
  if (c.status.startsWith('Archived') && c.done !== c.total)
    problems.push(`${c.id}: archived with ${c.total - c.done} unticked task(s)`);
  if (!c.status.startsWith('Archived') && c.done > 0 && c.deps.some((d) => !archived.has(d)))
    problems.push(`${c.id}: in progress but dependencies not archived (${c.deps.filter((d) => !archived.has(d)).join(', ')})`);
}

const next = changes.find((c) => !c.status.startsWith('Archived') && c.deps.every((d) => archived.has(d)));
console.log('\nNext change to work on: ' + (next ? `${next.id} (${next.status})` : 'none — all changes archived or blocked'));

if (process.argv.includes('--check')) {
  const readme = readFileSync(readmePath, 'utf8');
  const specsReadme = existsSync(specsReadmePath) ? readFileSync(specsReadmePath, 'utf8') : '';
  for (const c of changes) {
    const row = readme.split('\n').find((l) => l.startsWith('|') && l.includes(`\`${c.id}\``));
    if (!row) {
      problems.push(`${c.id}: no row in docs/openspecs/README.md Status Board`);
      continue;
    }
    const cells = row.split('|').map((s) => s.trim());
    const statusCell = cells[cells.length - 2];
    if (statusCell !== c.status) problems.push(`${c.id}: README says "${statusCell}", actual "${c.status}"`);
    if (c.status.startsWith('Archived')) {
      if (!row.includes('changes/archive/'))
        problems.push(`${c.id}: README link should point into changes/archive/`);
      if (c.capability) {
        const specPath = join(specsDir, c.capability, 'spec.md');
        if (!existsSync(specPath))
          problems.push(`${c.id}: archived but missing docs/openspecs/specs/${c.capability}/spec.md`);
        if (!specsReadme.includes(c.capability))
          problems.push(`${c.id}: archived but ${c.capability} not listed in docs/openspecs/specs/README.md`);
      }
    }
  }
}

if (problems.length) {
  console.error('\nProblems:\n' + problems.map((p) => '  - ' + p).join('\n'));
  if (process.argv.includes('--check')) process.exit(1);
}
