// Tests run check-skills.mjs as a child process against temporary repo fixtures,
// matching how CI executes it without coupling to internal functions.
// Run with: node --test scripts/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_PATH = fileURLToPath(new URL('./check-skills.mjs', import.meta.url));

function runCheck(repoDir) {
  return spawnSync(process.execPath, [SCRIPT_PATH, repoDir], { encoding: 'utf8' });
}

function createValidRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'check-skills-'));

  mkdirSync(join(dir, 'align'));
  writeFileSync(
    join(dir, 'align', 'SKILL.md'),
    '---\nname: align\ndescription: Use when aligning on scope.\n---\n\n# Align\n',
  );

  mkdirSync(join(dir, 'setup'));
  writeFileSync(
    join(dir, 'setup', 'SKILL.md'),
    '---\nname: setup\ndescription: "Prerequisite before running any other skill (/align)."\n---\n\n# Setup\n',
  );

  writeFileSync(
    join(dir, 'README.md'),
    '# Skills\n\n- [`align`](./align/SKILL.md)\n- [`setup`](./setup/SKILL.md)\n',
  );

  return dir;
}

// Normal path

test('passes when all skills have valid frontmatter, working links, and synced lists', () => {
  const repoDir = createValidRepo();

  const result = runCheck(repoDir);

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Checked 2 skills: all checks passed\./);
});

// Frontmatter checks

test('fails when a SKILL.md is missing its YAML frontmatter block', () => {
  const repoDir = createValidRepo();
  writeFileSync(join(repoDir, 'align', 'SKILL.md'), '# Align\n\nNo frontmatter here.\n');

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/SKILL\.md: missing YAML frontmatter/);
});

test('fails when frontmatter name does not match the skill directory name', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'align', 'SKILL.md'),
    '---\nname: wrong-name\ndescription: Use when aligning.\n---\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/SKILL\.md: frontmatter name "wrong-name" does not match directory "align"/);
});

test('fails when frontmatter description is missing or empty', () => {
  const repoDir = createValidRepo();
  writeFileSync(join(repoDir, 'align', 'SKILL.md'), '---\nname: align\ndescription:\n---\n');

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/SKILL\.md: frontmatter is missing a non-empty description/);
});

test('fails when an unquoted description contains a colon followed by space', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'align', 'SKILL.md'),
    '---\nname: align\ndescription: Use when: something happens.\n---\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/SKILL\.md: unquoted description contains ": " \(wrap it in quotes\)/);
});

test('fails when a quoted description is missing its closing quote', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'align', 'SKILL.md'),
    '---\nname: align\ndescription: "Use when aligning.\n---\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/SKILL\.md: quoted description is missing a closing quote/);
});

// Internal link and file reference checks

test('fails when a markdown link points to a missing local file', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'align', 'README.md'),
    '# Align\n\nSee [missing](./DOES_NOT_EXIST.md).\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /align\/README\.md: broken link "\.\/DOES_NOT_EXIST\.md"/);
});

test('ignores external URLs, anchor links, and links inside fenced code blocks', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'align', 'README.md'),
    [
      '# Align',
      '',
      '[external](https://example.com)',
      '[section](#overview)',
      '[self](./SKILL.md#align)',
      '',
      '```markdown',
      '[example](./not-a-real-file.md)',
      '```',
      '',
    ].join('\n'),
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 0, result.stderr);
});

test('fails when a backticked cross-skill file reference does not exist', () => {
  const repoDir = createValidRepo();
  writeFileSync(
    join(repoDir, 'setup', 'SKILL.md'),
    '---\nname: setup\ndescription: "Prerequisite before running any other skill (/align)."\n---\n\nSee `align/MISSING.md`.\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /setup\/SKILL\.md: broken file reference "align\/MISSING\.md"/);
});

// Skill list sync checks

test('fails when a skill directory is missing from README.md', () => {
  const repoDir = createValidRepo();
  mkdirSync(join(repoDir, 'review'));
  writeFileSync(
    join(repoDir, 'review', 'SKILL.md'),
    '---\nname: review\ndescription: Use when reviewing PRs.\n---\n',
  );
  writeFileSync(
    join(repoDir, 'setup', 'SKILL.md'),
    '---\nname: setup\ndescription: "Prerequisite before running any other skill (/align, /review)."\n---\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /README\.md: missing link to "\.\/review\/SKILL\.md"/);
});

test('fails when a skill is missing from setup/SKILL.md description, even if a longer skill name shares its prefix', () => {
  const repoDir = createValidRepo();
  mkdirSync(join(repoDir, 'pr'));
  writeFileSync(
    join(repoDir, 'pr', 'SKILL.md'),
    '---\nname: pr\ndescription: Use when creating pull requests.\n---\n',
  );
  mkdirSync(join(repoDir, 'proof'));
  writeFileSync(
    join(repoDir, 'proof', 'SKILL.md'),
    '---\nname: proof\ndescription: Use when proving work.\n---\n',
  );
  writeFileSync(
    join(repoDir, 'README.md'),
    '# Skills\n\n- [`align`](./align/SKILL.md)\n- [`pr`](./pr/SKILL.md)\n- [`proof`](./proof/SKILL.md)\n- [`setup`](./setup/SKILL.md)\n',
  );
  writeFileSync(
    join(repoDir, 'setup', 'SKILL.md'),
    '---\nname: setup\ndescription: "Prerequisite before running any other skill (/align, /proof)."\n---\n',
  );

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /setup\/SKILL\.md: frontmatter description is missing "\/pr"/);
});

// Error paths

test('fails when a top-level skill directory is missing SKILL.md', () => {
  const repoDir = createValidRepo();
  mkdirSync(join(repoDir, 'draft'));
  writeFileSync(join(repoDir, 'draft', 'README.md'), '# Draft\n');

  const result = runCheck(repoDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /draft: missing SKILL\.md/);
});

test('ignores hidden directories and explicit non-skill directories without SKILL.md', () => {
  const repoDir = createValidRepo();
  mkdirSync(join(repoDir, 'personal'));
  writeFileSync(join(repoDir, 'personal', 'AGENTS.md'), '# Personal\n');
  mkdirSync(join(repoDir, 'scripts'));
  writeFileSync(join(repoDir, 'scripts', 'helper.mjs'), '// helper\n');
  mkdirSync(join(repoDir, '.github'));

  const result = runCheck(repoDir);

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Checked 2 skills: all checks passed\./);
});

test('fails clearly when no skill directories are found', () => {
  const emptyDir = mkdtempSync(join(tmpdir(), 'check-skills-empty-'));

  const result = runCheck(emptyDir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /No skill directories containing SKILL\.md found/);
});
