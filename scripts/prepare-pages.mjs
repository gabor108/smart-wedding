import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// GitHub Pages serves real route directories, so direct demo links and refreshes
// work without a server-side SPA fallback.
const output = resolve('dist');
for (const route of ['demo/botanika', 'demo/pillanat', 'demo/romanca', 'admin', 'login']) {
  const directory = resolve(output, route);
  await mkdir(directory, { recursive: true });
  await copyFile(resolve(output, 'index.html'), resolve(directory, 'index.html'));
}
await writeFile(resolve(output, '.nojekyll'), '');
