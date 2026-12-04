import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHandler } from './serve.ts';

let root = '';
let handler: ReturnType<typeof createHandler>;

const get = (path: string) => handler(new Request(`http://127.0.0.1:4173${path}`));

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), 'serve-test-'));
  const dist = join(root, 'dist');
  mkdirSync(join(dist, 'fonts'), { recursive: true });
  mkdirSync(join(dist, 'projects', 'demo'), { recursive: true });
  writeFileSync(join(dist, 'projects', 'demo', 'index.html'), '<h1>demo</h1>');
  writeFileSync(join(dist, 'index.html'), '<h1>home</h1>');
  writeFileSync(join(dist, 'styles.css'), 'body{}');
  writeFileSync(join(dist, 'fonts', 'a.txt'), 'font');
  writeFileSync(join(root, 'secret.txt'), 'secret');
  handler = createHandler(dist);
});

afterAll(() => rmSync(root, { recursive: true, force: true }));

describe('dev server request handling', () => {
  test('serves a file for its path', async () => {
    const response = await get('/styles.css');
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('body{}');
  });

  test('serves nested files', async () => {
    expect(await (await get('/fonts/a.txt')).text()).toBe('font');
  });

  test('serves index.html for the root path', async () => {
    const response = await get('/');
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('<h1>home</h1>');
  });

  test('serves the index.html of a folder path, as GitHub Pages does', async () => {
    const response = await get('/projects/demo/');
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('<h1>demo</h1>');
  });

  test('answers 404 for a folder without index.html', async () => {
    expect((await get('/fonts/')).status).toBe(404);
  });

  test('answers 404 for a missing file', async () => {
    expect((await get('/nope.css')).status).toBe(404);
  });

  test('never serves files outside dist', async () => {
    expect((await get('/../secret.txt')).status).toBe(404);
    expect((await get('/%2e%2e/secret.txt')).status).toBe(404);
    expect((await get('/fonts/../../secret.txt')).status).toBe(404);
  });
});
