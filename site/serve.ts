import { watch } from 'node:fs';
import { resolve, sep } from 'node:path';

const port = 4173;
const hostname = '127.0.0.1';

export const createHandler = (root: string) => async (request: Request) => {
  const { pathname } = new URL(request.url);
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return new Response('Not found', { status: 404 });
  }
  // A folder path such as /projects/sorare/ serves its index.html, as GitHub Pages does.
  const target = resolve(root, `.${decoded.endsWith('/') ? `${decoded}index.html` : decoded}`);
  if (target !== root && !target.startsWith(root + sep)) {
    return new Response('Not found', { status: 404 });
  }
  const file = Bun.file(target);
  if (!(await file.exists())) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(file);
};

const build = () => {
  const result = Bun.spawnSync(['bun', resolve(import.meta.dir, 'build.ts')], { stdout: 'inherit', stderr: 'inherit' });
  if (result.exitCode !== 0) {
    console.error('Build failed, serving the previous output');
  }
};

if (import.meta.main) {
  build();
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(import.meta.dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 100);
  });
  const server = Bun.serve({ hostname, port, fetch: createHandler(resolve(import.meta.dir, '../dist')) });
  console.log(`Serving dist/ at http://localhost:${server.port}`);
}
