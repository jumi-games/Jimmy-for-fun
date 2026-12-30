#!/usr/bin/env node
// Install Jumi Games agent skills into a skills directory.
// Usage: npx jumi-games [target-dir]   (default: ./.claude/skills)
//        npx jumi-games --list
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const skills = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

if (process.argv.includes('--list') || process.argv.includes('-l')) {
  console.log(skills.join('\n'));
  process.exit(0);
}

const target = process.argv[2] || join(process.cwd(), '.claude', 'skills');
mkdirSync(target, { recursive: true });
for (const name of skills) {
  cpSync(join(skillsDir, name), join(target, name), { recursive: true });
  console.log(`installed ${name} -> ${join(target, name)}`);
}
console.log(`\n${skills.length} Jumi skills installed. Play: https://jumi-games.pages.dev/`);
console.log('MCP server (21 tools, no key): npx jumi-mcp');
