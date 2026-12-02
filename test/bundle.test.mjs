/**
 * Structural tests for the browser half.
 *
 * The package ships a hand-written lazy-CJS bundle, so there is no build step
 * to fail. These tests execute the bundle against a minimal module-loader and
 * React stub instead: they catch syntax errors, a broken registration, and a
 * changed slot contract without needing a full DSH installation.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

/** Execute lib/client.js the way the DSH web shell would, but with stubs. */
function loadBundle() {
  let entry = null
  globalThis.window = {
    __ModuleLoader__: {
      load: (registration) => {
        entry = registration
      },
    },
  }
  const source = readFileSync(join(root, 'lib/client.js'), 'utf8')
  // eslint-disable-next-line no-new-func -- the bundle is not an ES module
  new Function('window', source)(globalThis.window)
  assert.ok(entry !== null, 'bundle registers itself with window.__ModuleLoader__')
  return entry
}

function reactStub() {
  return {
    createElement: () => null,
    useEffect: () => {},
    useRef: () => ({ current: null }),
    useState: () => [undefined, () => {}],
  }
}

test('bundle registers the session-overview module id', () => {
  const entry = loadBundle()
  assert.equal(entry.id, 'dsh-session-overview')
  assert.equal(typeof entry.factory, 'function')
})

test('factory exposes the slot and locale injections', () => {
  const entry = loadBundle()
  const exports = entry.factory((specifier) => {
    assert.equal(specifier, 'react')
    return reactStub()
  })
  assert.deepEqual(exports.inject, ['slots', 'locale'])
  assert.equal(typeof exports.apply, 'function')
})

test('apply registers the overview tab on conversation.view', () => {
  const entry = loadBundle()
  const exports = entry.factory(() => reactStub())

  const dictionaries = new Map()
  const views = []
  const ctx = {
    effect: (fn) => {
      fn()
      return () => {}
    },
    locale: {
      register: (namespace, value) => {
        dictionaries.set(namespace, value)
        return () => {}
      },
      bind: (namespace) => (key) => `${namespace}.${key}`,
    },
    slots: {
      inject: (name, fn) => fn(),
      register: (spec, component) => {
        views.push({ spec, component })
        return () => {}
      },
    },
  }

  exports.apply(ctx)

  assert.equal(views.length, 1)
  const { spec, component } = views[0]
  assert.equal(spec.name, 'conversation.view')
  assert.equal(spec.id, 'overview')
  assert.equal(typeof spec.label, 'function')
  assert.equal(spec.label(), 'sessionOverview.view.label')
  assert.equal(typeof component, 'function')

  const english = dictionaries.get('sessionOverview')
  assert.ok(english !== undefined, 'registers its dictionary')
  for (const key of ['zh', 'en']) {
    assert.equal(typeof english[key], 'object')
    assert.equal(english[key]['view.label'], key === 'zh' ? '概览' : 'Overview')
  }
})

test('package manifest points at the shipped files', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.equal(manifest.name, 'dsh-session-overview')
  assert.equal(manifest.type, 'module')
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(manifest.dsh.client.platform, 'web')
  for (const file of ['lib/index.js', 'lib/client.js', 'cordis.patch.yml', 'README.md', 'LICENSE']) {
    assert.ok(manifest.files.includes(file), `${file} ships with the package`)
  }
})
