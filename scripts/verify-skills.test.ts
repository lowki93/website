import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

interface SkillsLock {
  readonly skills?: Readonly<Record<string, unknown>>;
}

const script = resolve(import.meta.dir, 'verify-skills.ts');
const skillNames = ['tdd', 'ponytail'] as const;

let root = '';

const addSkill = (name: string) => {
  mkdirSync(join(root, '.agents/skills', name), { recursive: true });
  writeFileSync(join(root, '.agents/skills', name, 'SKILL.md'), `# ${name}\n`);
};

const linkSkill = (name: string, target = `../../.agents/skills/${name}`) => {
  symlinkSync(target, join(root, '.claude/skills', name));
};

const writeLock = (lock: SkillsLock) => writeFileSync(join(root, 'skills-lock.json'), JSON.stringify(lock));

const run = async () => {
  const proc = Bun.spawn(['bun', script, root], { stdout: 'pipe', stderr: 'pipe' });
  const [stdout, stderr, exitCode] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited]);
  return { stdout, stderr, exitCode };
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'verify-skills-'));
  mkdirSync(join(root, '.claude/skills'), { recursive: true });
  writeLock({ skills: Object.fromEntries(skillNames.map((name) => [name, {}])) });
  for (const name of skillNames) {
    addSkill(name);
    linkSkill(name);
  }
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

describe('verify-skills', () => {
  test('passes on a complete tree', async () => {
    const result = await run();
    expect(result.exitCode).toBe(0);
    expect(result.stdout).toContain('skills ok');
  });

  test('fails when a locked skill folder is missing', async () => {
    rmSync(join(root, '.agents/skills/tdd'), { recursive: true });
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tdd: locked but missing from .agents/skills');
  });

  test('fails when a locked skill has no link', async () => {
    rmSync(join(root, '.claude/skills/tdd'));
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tdd: no .claude/skills link');
  });

  test('fails on a dangling link', async () => {
    rmSync(join(root, '.claude/skills/tdd'));
    linkSkill('tdd', '../../.agents/skills/gone');
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tdd: .claude/skills entry does not resolve to a SKILL.md');
  });

  test('fails when a link points to another skill', async () => {
    rmSync(join(root, '.claude/skills/tdd'));
    linkSkill('tdd', '../../.agents/skills/ponytail');
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tdd: .claude/skills link does not point to ../../.agents/skills/tdd');
  });

  test('fails on an absolute link', async () => {
    rmSync(join(root, '.claude/skills/tdd'));
    linkSkill('tdd', join(root, '.agents/skills/tdd'));
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tdd: .claude/skills link does not point to ../../.agents/skills/tdd');
  });

  test('fails when the lock has no "skills"', async () => {
    writeLock({});
    const result = await run();
    expect(result.exitCode).toBe(1);
    expect(result.stderr.trim()).toBe('skills-lock.json has no "skills" object');
  });

  test('ignores dot entries in .claude/skills', async () => {
    writeFileSync(join(root, '.claude/skills/.DS_Store'), '');
    const result = await run();
    expect(result.exitCode).toBe(0);
    expect(result.stdout).toContain('skills ok');
  });
});
