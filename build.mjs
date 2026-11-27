// Copies ONLY the web-app files into dist/ so personal images/PDF from the old game are never published.
import { mkdirSync, copyFileSync, rmSync, writeFileSync } from 'node:fs';

const files = ['index.html', 'view.html', 'app.css', 'app.js', 'avatars.js', 'profile.js', 'photos.js', 'viewer.js', 'cloud.js', 'nozoom.js', 'logo.svg', 'icon.png'];
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const f of files) copyFileSync(f, `dist/${f}`);
writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log(`dist/ ready: ${files.length} files`);
