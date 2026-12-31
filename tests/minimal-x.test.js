import { readFileSync } from 'node:fs'

import { expect, test } from 'vitest'

const minimalXKeys = [
  'centerTimeline',
  'centerVerticalNav',
  'floatingPostButton',
  'minimalXOptions',
  'navLabels',
  'option_always',
  'option_hover',
  'option_never',
  'timelineWidth',
]

test.each(['es', 'fr', 'it', 'ja', 'ko', 'zh_CN'])('%s has Minimal X translations', (locale) => {
  const messages = JSON.parse(
    readFileSync(new URL(`../_locales/${locale}/messages.json`, import.meta.url), 'utf8'),
  )

  for (const key of minimalXKeys) {
    expect(messages[key]?.message, key).toBeTruthy()
  }
})
