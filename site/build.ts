import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { content } from './content.ts';
import { render } from './render.ts';

const outputDirectory = resolve(import.meta.dir, '../dist');

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'index.html'), render(content));

// T2: copy site/styles.css and site/fonts/ into outputDirectory here.

console.log(`Wrote ${join(outputDirectory, 'index.html')}`);
