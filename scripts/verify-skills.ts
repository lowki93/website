// Checks the agent skills install: every skill in skills-lock.json is in
// .agents/skills, and every .claude/skills entry resolves to a SKILL.md.
// Exits 1 and names each broken skill.
import { existsSync, lstatSync, readdirSync, readlinkSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? process.cwd();

const lockedSkills = async () => {
  const lock: unknown = await Bun.file(join(root, 'skills-lock.json')).json();
  if (typeof lock !== 'object' || lock === null || !('skills' in lock) || typeof lock.skills !== 'object' || lock.skills === null) {
    throw new Error('skills-lock.json has no "skills" object');
  }
  return Object.keys(lock.skills);
};

const listDir = (path: string) => (existsSync(path) ? readdirSync(path) : []);

// lstat, not existsSync: a dangling link still counts as an entry here.
const entryExists = (path: string) => {
  try {
    lstatSync(path);
    return true;
  } catch {
    return false;
  }
};

const problems: string[] = [];

for (const name of await lockedSkills()) {
  if (!existsSync(join(root, '.agents/skills', name, 'SKILL.md'))) problems.push(`${name}: locked but missing from .agents/skills`);
  if (!entryExists(join(root, '.claude/skills', name))) problems.push(`${name}: no .claude/skills link`);
}

for (const name of listDir(join(root, '.claude/skills'))) {
  // existsSync follows the symlink, so a dangling link fails here.
  const link = join(root, '.claude/skills', name);
  if (!existsSync(join(link, 'SKILL.md'))) problems.push(`${name}: .claude/skills entry does not resolve to a SKILL.md`);
  // Relative target only: an absolute link works locally and breaks on a fresh clone.
  else if (!lstatSync(link).isSymbolicLink() || readlinkSync(link) !== `../../.agents/skills/${name}`) problems.push(`${name}: .claude/skills link does not point to ../../.agents/skills/${name}`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('skills ok');
