'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const ROOT = path.resolve(__dirname, '..')
const CLIENT = path.join(ROOT, 'client.js')
const NS = 'dsh-page-reload'
const SLOT = 'conversation.session.header.utilities'
const ZH_TITLE = '刷新页面（重新加载界面与会话列表）'
const ZH_DESCRIPTION = '重新加载当前页面并重新连接 Host；不会重启 Host，未提交的输入或未持久化的附件可能丢失。'
const EN_TITLE = 'Reload the page (refreshes the UI and the session list)'
const EN_DESCRIPTION = 'Reloads the current page and reconnects to the Host. The Host is not restarted; unsent input and unsaved attachments may be lost.'

const { JSDOM } = require('jsdom')
const dom = new JSDOM('<!doctype html><html lang="zh"><body><div id="mount"></div></body></html>', {
  url: 'http://dsh.test/',
  pretendToBeVisual: true,
})
const { window } = dom

globalThis.window = window
globalThis.document = window.document
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true })
globalThis.HTMLElement = window.HTMLElement
globalThis.Node = window.Node
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const React = require('react')
const { createRoot } = require('react-dom/client')

function mountPlugin(options = {}) {
  const reloadCalls = []
  const timerCalls = []
  let reloadFailure = options.reloadFailure || null
  const fakeWindow = {
    location: {
      reload() {
        reloadCalls.push(Date.now())
        if (reloadFailure) {
          const error = reloadFailure
          reloadFailure = null
          throw error
        }
      },
    },
    setTimeout(fn, delay) {
      timerCalls.push(delay)
      return window.setTimeout(fn, delay)
    },
    clearTimeout(id) {
      window.clearTimeout(id)
    },
    matchMedia() {
      return { matches: false }
    },
  }
  let definition
  fakeWindow.__ModuleLoader__ = {
    load(loaded) {
      definition = loaded
    },
  }

  vm.runInNewContext(fs.readFileSync(CLIENT, 'utf8'), {
    window: fakeWindow,
    document: window.document,
    navigator: window.navigator,
    console,
    setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window),
  }, { filename: CLIENT })

  assert.equal(definition.id, NS)
  const plugin = definition.factory((name) => {
    if (name === 'react') return React
    throw new Error(`unexpected client require: ${name}`)
  })

  const dicts = new Map()
  const disposers = []
  let activeLocale = options.locale || 'zh'
  let registration
  let injected

  const translate = (locale, key) => {
    const dictionary = dicts.get(NS)
    return dictionary?.[locale]?.[key] ?? dictionary?.en?.[key] ?? key
  }

  const ctx = {
    locale: {
      register(namespace, dictionaries) {
        if (dicts.has(namespace)) throw new Error(`duplicate locale namespace: ${namespace}`)
        dicts.set(namespace, dictionaries)
        return () => {
          if (dicts.get(namespace) === dictionaries) dicts.delete(namespace)
        }
      },
      bind(namespace) {
        return key => translate(activeLocale, key)
      },
    },
    effect(setup) {
      const dispose = setup()
      if (typeof dispose === 'function') disposers.push(dispose)
      return dispose
    },
    slots: {
      inject(slotName, setup) {
        injected = slotName
        return setup()
      },
      register(opts, component) {
        registration = { opts, component }
        return () => {}
      },
    },
  }

  plugin.apply(ctx)

  const container = window.document.createElement('div')
  window.document.body.appendChild(container)
  const root = createRoot(container)

  function render(locale = activeLocale) {
    activeLocale = locale
    // The slot renderer supplies a fresh t function on each locale revision.
    const t = key => translate(activeLocale, key)
    React.act(() => {
      root.render(React.createElement(registration.component, { t, wide: false }))
    })
    const button = container.querySelector('button.dsh-page-reload')
    assert.ok(button, 'refresh button rendered')
    return button
  }

  function unmount() {
    React.act(() => root.unmount())
    container.remove()
  }

  function dispose() {
    while (disposers.length) disposers.pop()()
  }

  return {
    plugin,
    fakeWindow,
    ctx,
    dicts,
    inject: () => injected,
    registration: () => registration,
    reloadCalls,
    timerCalls,
    render,
    unmount,
    dispose,
  }
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

test('manifest is 1.0.7 with DSH 0.4.x coverage, tests, and isolated dev dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  assert.equal(pkg.version, '1.0.7')
  assert.equal(pkg.engines.node, '>=20')
  assert.equal(pkg.engines.dsh, '>=0.3.0-rc.4 <0.5.0-0')
  assert.equal(pkg.scripts.test, 'node --test test/plugin.test.cjs')
  assert.deepEqual(pkg.devDependencies, {
    jsdom: '24.1.3',
    react: '18.3.1',
    'react-dom': '18.3.1',
  })
})

test('documentation and listing copy describe the real reload boundary and risks', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8')
  const detail = fs.readFileSync(path.join(ROOT, 'docs', 'DETAIL.md'), 'utf8')
  const changelog = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8')
  const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'locale', 'zh.json'), 'utf8'))
  const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'locale', 'en.json'), 'utf8'))

  assert.doesNotMatch(readme, /插件状态从磁盘重扫|立刻从磁盘重扫|不丢会话/)
  assert.match(readme, /不会重启 Host/)
  assert.match(readme, /未提交/)
  assert.match(readme, /\*\*1\.0\.6\*\*/)
  assert.match(detail, /does not restart the Host/i)
  assert.match(detail, /unsent|unpersisted|transient/i)
  assert.match(detail, /prefers-reduced-motion/i)
  assert.match(changelog, /^## 1\.0\.6 — 2026-12-20/m)
  assert.doesNotMatch(zh.meta.description, /从磁盘重扫/)
  assert.match(zh.meta.description, /不会重启 Host/)
  assert.match(zh.meta.description, /未提交/)
  assert.doesNotMatch(en.meta.description, /re-scanned from disk/i)
  assert.match(en.meta.description, /does not restart the Host/i)
  assert.match(en.meta.description, /unsent/i)
})

test('repository line endings are normalized', () => {
  const attrs = fs.readFileSync(path.join(ROOT, '.gitattributes'), 'utf8')
  assert.match(attrs, /^\* text=auto eol=lf$/m)
  const textFiles = [
    '.gitattributes', '.gitignore', 'CHANGELOG.md', 'LICENSE', 'README.md',
    'client.js', 'cordis.patch.yml', 'docs/DETAIL.md', 'icon.svg', 'index.js',
    'locale/en.json', 'locale/zh.json', 'package.json', 'screenshots.json',
    'test/plugin.test.cjs',
  ]
  for (const file of textFiles) {
    const content = fs.readFileSync(path.join(ROOT, file))
    assert.equal(content.includes(0x0d), false, `${file} should use LF line endings`)
  }
})

test('registers the refresh control with the framework locale seat and no dead fallback injection', () => {
  const harness = mountPlugin()
  try {
    assert.deepEqual(Array.from(harness.plugin.inject), ['slots', 'locale'])
    assert.equal(harness.inject(), SLOT)
    const { opts } = harness.registration()
    assert.equal(opts.name, SLOT)
    assert.equal(opts.id, NS)
    assert.equal(opts.order, -20)
    assert.equal(opts.locale, NS)
  } finally {
    harness.unmount()
    harness.dispose()
  }
})

test('renders a localized native button with a risk description', () => {
  const harness = mountPlugin()
  try {
    let button = harness.render('zh')
    assert.equal(button.getAttribute('type'), 'button')
    assert.equal(button.getAttribute('title'), ZH_TITLE)
    assert.equal(button.getAttribute('aria-label'), ZH_TITLE)
    assert.equal(button.getAttribute('aria-description'), ZH_DESCRIPTION)
    assert.equal(button.getAttribute('data-spinning'), null)
    const icon = button.querySelector('svg')
    assert.ok(icon)
    assert.equal(icon.getAttribute('aria-hidden'), 'true')

    button = harness.render('en')
    assert.equal(button.getAttribute('title'), EN_TITLE)
    assert.equal(button.getAttribute('aria-label'), EN_TITLE)
    assert.equal(button.getAttribute('aria-description'), EN_DESCRIPTION)
  } finally {
    harness.unmount()
    harness.dispose()
  }
})

test('click calls reload synchronously, without a fake delay, spinner, or timer', () => {
  const harness = mountPlugin()
  try {
    const button = harness.render('zh')
    React.act(() => button.click())
    assert.equal(harness.reloadCalls.length, 1)
    assert.deepEqual(harness.timerCalls, [])
    const style = harness.registration() && button.parentElement.querySelector('style')
    assert.ok(style)
    assert.doesNotMatch(style.textContent, /@keyframes|animation:/)
    assert.match(style.textContent, /prefers-reduced-motion:\s*reduce/)
    assert.match(style.textContent, /transition:\s*none/)
  } finally {
    harness.unmount()
    harness.dispose()
  }
})

test('rapid repeated clicks are coalesced into one reload', () => {
  const harness = mountPlugin()
  try {
    const button = harness.render('zh')
    React.act(() => {
      button.click()
      button.click()
      button.click()
    })
    assert.equal(harness.reloadCalls.length, 1)
  } finally {
    harness.unmount()
    harness.dispose()
  }
})

test('a synchronous reload error leaves the button retryable instead of stuck', () => {
  const harness = mountPlugin({ reloadFailure: new Error('navigation refused') })
  const originalError = console.error
  const logged = []
  console.error = (...args) => logged.push(args)
  try {
    const button = harness.render('zh')
    React.act(() => button.click())
    assert.equal(harness.reloadCalls.length, 1)
    assert.equal(logged.length, 1)
    assert.match(String(logged[0][0]), /dsh-page-reload/)
    React.act(() => button.click())
    assert.equal(harness.reloadCalls.length, 2)
  } finally {
    console.error = originalError
    harness.unmount()
    harness.dispose()
  }
})

test('unmounting after a click leaves no pending reload behind', async () => {
  const harness = mountPlugin()
  try {
    const button = harness.render('zh')
    React.act(() => button.click())
    assert.equal(harness.reloadCalls.length, 1)
    harness.unmount()
    await wait(320)
    assert.equal(harness.reloadCalls.length, 1)
    assert.deepEqual(harness.timerCalls, [])
  } finally {
    harness.dispose()
  }
})

test('locale registration is disposed with the plugin lifecycle', () => {
  const harness = mountPlugin()
  try {
    assert.ok(harness.dicts.has(NS))
    harness.dispose()
    assert.equal(harness.dicts.has(NS), false)
  } finally {
    harness.unmount()
  }
})
