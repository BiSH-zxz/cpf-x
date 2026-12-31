import { initBackground } from './shared/background.js'

import { SETTINGS_MIGRATIONS } from './migrations.js'

// Suppress only the welcome tab that shared/background.js opens synchronously on install
let suppressWelcomeTab = false
const createTab = chrome.tabs.create
try {
  chrome.tabs.create = /** @type {any} */ (
    (options, ...args) => {
      if (
        suppressWelcomeTab &&
        typeof options?.url == 'string' &&
        /\/welcome(?:[?#]|$)/.test(options.url)
      )
        return
      return createTab.call(chrome.tabs, options, ...args)
    }
  )
  chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason != 'install') return
    suppressWelcomeTab = true
    queueMicrotask(() => {
      suppressWelcomeTab = false
    })
  })
} catch (error) {
  console.warn('[background] Could not block welcome tab', error)
}

initBackground({
  productPath: 'control-panel-for-twitter',
  significantVersions: ['5'],
  migrations: SETTINGS_MIGRATIONS,
})
