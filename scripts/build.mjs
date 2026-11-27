import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
const tailwindCli = path.join(root, 'node_modules', 'tailwindcss', 'lib', 'cli.js');

if (!existsSync(tailwindCli)) {
  throw new Error('Tailwind CSS is missing. Run npm install before building.');
}

mkdirSync(output, { recursive: true });
execFileSync(process.execPath, [
  tailwindCli,
  '-c', path.join(root, 'tailwind.config.cjs'),
  '-i', path.join(root, 'tailwind.input.css'),
  '-o', path.join(output, 'tailwind.css'),
  '--minify',
], { cwd: root, stdio: 'inherit' });

const excludedDirectories = new Set(['.git', '.vercel', '.vscode', 'dist', 'node_modules', 'scripts']);
const excludedFiles = new Set([
  '.gitignore', '.vercelignore', 'README.md', 'package.json', 'package-lock.json',
  'tailwind.config.cjs', 'tailwind.css', 'tailwind.input.css', 'vercel.json',
]);

function copyTree(sourceDirectory, destinationDirectory) {
  mkdirSync(destinationDirectory, { recursive: true });
  for (const entry of readdirSync(sourceDirectory, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) continue;
    if (entry.isFile() && excludedFiles.has(entry.name)) continue;

    const source = path.join(sourceDirectory, entry.name);
    const destination = path.join(destinationDirectory, entry.name);
    if (entry.isDirectory()) copyTree(source, destination);
    else if (entry.isFile()) copyFileSync(source, destination);
  }
}

copyTree(root, output);
