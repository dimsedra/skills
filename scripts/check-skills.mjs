#!/usr/bin/env node
// Verifies skill frontmatter, internal file links, and skill list sync across the repository.
// Usage: node scripts/check-skills.mjs [repoRoot]

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ROOT = fileURLToPath(new URL('..', import.meta.url));
const NON_SKILL_DIRS = new Set(['personal', 'scripts']);
const MARKDOWN_LINK_PATTERN = /\[[^\]]*\]\(([^)]+)\)/g;
const INLINE_CODE_PATTERN = /`([^`\n]+)`/g;
const SLASH_SKILL_PATTERN = /\/([a-z0-9_-]+)/g;

function discoverSkills(repoRoot, errors) {
  const entries = readdirSync(repoRoot, { withFileTypes: true });
  const candidateDirs = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !NON_SKILL_DIRS.has(entry.name))
    .map((entry) => entry.name)
    .sort();

  const skills = [];
  for (const dirName of candidateDirs) {
    const files = readdirSync(join(repoRoot, dirName));
    if (!files.includes('SKILL.md')) {
      errors.push(`${dirName}: missing SKILL.md`);
      continue;
    }
    skills.push(dirName);
  }

  return skills;
}

function collectMarkdownFiles(repoRoot, skills) {
  const files = [];
  const rootReadme = join(repoRoot, 'README.md');
  if (existsSync(rootReadme)) files.push(rootReadme);

  for (const skillName of skills) {
    const skillDir = join(repoRoot, skillName);
    const entries = readdirSync(skillDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.md')) {
        files.push(join(skillDir, entry.name));
      }
    }
  }

  return files;
}

function stripFencedCodeBlocks(content) {
  const keptLines = [];
  let inFence = false;

  for (const line of content.split(/\r?\n/)) {
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) keptLines.push(line);
  }

  return keptLines.join('\n');
}

function parseYamlScalar(rawValue, fieldName, fileLabel, errors) {
  const trimmed = rawValue.trim();
  if (trimmed === '') {
    errors.push(`${fileLabel}: frontmatter is missing a non-empty ${fieldName}`);
    return '';
  }

  const startsQuoted = trimmed.startsWith('"') || trimmed.startsWith("'");
  if (startsQuoted) {
    const quote = trimmed[0];
    if (trimmed.length < 2 || !trimmed.endsWith(quote)) {
      errors.push(`${fileLabel}: quoted ${fieldName} is missing a closing quote`);
      return '';
    }
    return trimmed.slice(1, -1);
  }

  if (trimmed.includes(': ')) {
    errors.push(`${fileLabel}: unquoted ${fieldName} contains ": " (wrap it in quotes)`);
  }
  return trimmed;
}

function parseFrontmatter(content, fileLabel, errors) {
  const lines = content.split(/\r?\n/);
  if (lines[0] !== '---') {
    errors.push(`${fileLabel}: missing YAML frontmatter`);
    return null;
  }

  const closingIndex = lines.indexOf('---', 1);
  if (closingIndex === -1) {
    errors.push(`${fileLabel}: unclosed YAML frontmatter`);
    return null;
  }

  const fields = new Map();
  for (const line of lines.slice(1, closingIndex)) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) {
      errors.push(`${fileLabel}: invalid frontmatter line "${line}"`);
      continue;
    }
    const key = line.slice(0, colonIndex).trim();
    const rawValue = line.slice(colonIndex + 1);
    fields.set(key, rawValue);
  }

  return fields;
}

function checkFrontmatter(repoRoot, skillName, errors) {
  const fileLabel = `${skillName}/SKILL.md`;
  const content = readFileSync(join(repoRoot, fileLabel), 'utf8');
  const fields = parseFrontmatter(content, fileLabel, errors);
  if (!fields) return null;

  if (!fields.has('name')) {
    errors.push(`${fileLabel}: frontmatter is missing a non-empty name`);
  } else {
    const parsedName = parseYamlScalar(fields.get('name'), 'name', fileLabel, errors);
    if (parsedName && parsedName !== skillName) {
      errors.push(`${fileLabel}: frontmatter name "${parsedName}" does not match directory "${skillName}"`);
    }
  }

  if (!fields.has('description')) {
    errors.push(`${fileLabel}: frontmatter is missing a non-empty description`);
    return { description: '' };
  }

  const description = parseYamlScalar(fields.get('description'), 'description', fileLabel, errors);
  return { description };
}

function isExternalOrAnchor(target) {
  return (
    target.startsWith('http://') ||
    target.startsWith('https://') ||
    target.startsWith('mailto:') ||
    target.startsWith('#')
  );
}

function checkMarkdownLinks(filePath, fileLabel, strippedContent, errors) {
  const baseDir = dirname(filePath);
  for (const match of strippedContent.matchAll(MARKDOWN_LINK_PATTERN)) {
    const rawTarget = match[1].trim();
    if (rawTarget === '' || isExternalOrAnchor(rawTarget)) continue;

    const pathOnly = rawTarget.split('#')[0];
    if (pathOnly === '') continue;

    const resolvedTarget = resolve(baseDir, pathOnly);
    if (!existsSync(resolvedTarget)) {
      errors.push(`${fileLabel}: broken link "${rawTarget}"`);
    }
  }
}

function isSkillFileReference(token, skillSet) {
  if (token.includes(' ') || token.includes('<') || token.includes('*')) return false;
  if (token.startsWith('/') || token.endsWith('/')) return false;

  const slashIndex = token.indexOf('/');
  if (slashIndex === -1) return false;

  const prefix = token.slice(0, slashIndex);
  return skillSet.has(prefix);
}

function checkCrossSkillReferences(repoRoot, fileLabel, strippedContent, skillSet, errors) {
  for (const match of strippedContent.matchAll(INLINE_CODE_PATTERN)) {
    const token = match[1].trim();
    if (!isSkillFileReference(token, skillSet)) continue;

    if (!existsSync(join(repoRoot, token))) {
      errors.push(`${fileLabel}: broken file reference "${token}"`);
    }
  }
}

function checkReadmeSkillList(repoRoot, skills, errors) {
  const readmePath = join(repoRoot, 'README.md');
  if (!existsSync(readmePath)) {
    errors.push('README.md: file is missing');
    return;
  }

  const readme = readFileSync(readmePath, 'utf8');
  for (const skillName of skills) {
    const expectedLink = `./${skillName}/SKILL.md`;
    if (!readme.includes(`(${expectedLink})`)) {
      errors.push(`README.md: missing link to "${expectedLink}"`);
    }
  }
}

function checkSetupSkillList(skills, setupDescription, errors) {
  if (setupDescription === null) return;

  const mentionedSkills = new Set(
    Array.from(setupDescription.matchAll(SLASH_SKILL_PATTERN), (match) => match[1]),
  );

  for (const skillName of skills) {
    if (skillName === 'setup') continue;
    if (!mentionedSkills.has(skillName)) {
      errors.push(`setup/SKILL.md: frontmatter description is missing "/${skillName}"`);
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.length > 1) {
    throw new Error('Usage: node scripts/check-skills.mjs [repoRoot]');
  }

  const repoRoot = args.length === 1 ? resolve(args[0]) : DEFAULT_ROOT;
  const errors = [];
  const skills = discoverSkills(repoRoot, errors);
  if (skills.length === 0 && errors.length === 0) {
    throw new Error(`No skill directories containing SKILL.md found in ${repoRoot}`);
  }

  let setupDescription = null;
  for (const skillName of skills) {
    const parsed = checkFrontmatter(repoRoot, skillName, errors);
    if (skillName === 'setup' && parsed) {
      setupDescription = parsed.description;
    }
  }

  const skillSet = new Set(skills);
  for (const filePath of collectMarkdownFiles(repoRoot, skills)) {
    const fileLabel = relative(repoRoot, filePath).replaceAll('\\', '/');
    const strippedContent = stripFencedCodeBlocks(readFileSync(filePath, 'utf8'));
    checkMarkdownLinks(filePath, fileLabel, strippedContent, errors);
    checkCrossSkillReferences(repoRoot, fileLabel, strippedContent, skillSet, errors);
  }

  checkReadmeSkillList(repoRoot, skills, errors);
  checkSetupSkillList(skills, setupDescription, errors);

  if (errors.length > 0) {
    for (const message of errors) {
      console.error(`- ${message}`);
    }
    process.exit(1);
  }

  console.log(`Checked ${skills.length} skills: all checks passed.`);
}

try {
  main();
} catch (error) {
  console.error(`check-skills: ${error.message}`);
  process.exit(1);
}
