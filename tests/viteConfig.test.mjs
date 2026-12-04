import assert from 'node:assert/strict';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';
import { REPO_ROOT } from '../core/tooling/presentations.js';
import { cacheDirOf, createViteConfig } from '../core/tooling/viteConfig.js';

const presentation = { id: 'demo', dir: join(REPO_ROOT, 'presentations', 'demo'), manifest: { title: 'Demo' } };

describe('cacheDirOf', () => {
  it('is inside the checkout\'s node_modules when the variable is not set', () => {
    assert.equal(cacheDirOf(presentation, {}), join(REPO_ROOT, 'node_modules/.vite', 'demo'));
    assert.equal(cacheDirOf(presentation, { PRESENTATION_CACHE_DIR: '' }), join(REPO_ROOT, 'node_modules/.vite', 'demo'));
  });

  it('is under PRESENTATION_CACHE_DIR when it is set, one directory per presentation', () => {
    const outside = resolve('outside-the-synced-folder');
    assert.equal(cacheDirOf(presentation, { PRESENTATION_CACHE_DIR: outside }), join(outside, 'demo'));
    assert.notEqual(
      cacheDirOf(presentation, { PRESENTATION_CACHE_DIR: outside }),
      cacheDirOf({ id: 'other' }, { PRESENTATION_CACHE_DIR: outside }),
    );
  });

  it('takes a relative path from the working directory', () => {
    assert.equal(cacheDirOf(presentation, { PRESENTATION_CACHE_DIR: 'cache' }), join(process.cwd(), 'cache', 'demo'));
  });
});

describe('createViteConfig', () => {
  it('gives Vite the cache directory that cacheDirOf names', () => {
    const config = createViteConfig({ presentation, base: '/', live: false });
    assert.equal(config.cacheDir, cacheDirOf(presentation));
  });
});
