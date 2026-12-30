import { initBackground } from './shared/background.js'

import { SETTINGS_MIGRATIONS } from './migrations.js'

// Block the welcome tab that shared/background.js opens on install
const createTab = chrome.tabs.create
try {
  chrome.tabs.create = /** @type {any} */ (
    (options, ...args) => {
      if (typeof options?.url == 'string' && /\/welcome(?:[?#]|$)/.test(options.url)) return
      return createTab.call(chrome.tabs, options, ...args)
    }
  )
} catch (error) {
  console.warn('[background] Could not block welcome tab', error)
}

initBackground({
  productPath: 'control-panel-for-twitter',
  significantVersions: ['5'],
  migrations: SETTINGS_MIGRATIONS,
})
