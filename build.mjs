import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const read = (name) => readFileSync(`css/${name}`, 'utf8').replaceAll('../fonts/', 'fonts/');

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('fonts', 'dist/fonts', { recursive: true });
cpSync('img', 'dist/img', { recursive: true });

writeFileSync('dist/kb.css', ['fonts.css', 'tokens.css', 'base.css', 'shell.css', 'components.css', 'footer.css'].map(read).join('\n'));
writeFileSync('dist/tokens.css', read('tokens.css'));
writeFileSync('dist/kb.js', ['theme.js', 'header.js', 'footer.js'].map((name) => readFileSync(`js/${name}`, 'utf8')).join('\n'));
