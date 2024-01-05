import { useRouter } from 'next/router'
import 'server-only'

export const i18n = {
  defaultLocale: 'zh-CN',
  locales: ['en-US', 'zh-CN'],
} as const

export type Locale = (typeof i18n)['locales'][number]

// We enumerate all dictionaries here for better linting and typescript support
// We also get the default import for cleaner types
const dictionaries = {
  "en-US": () => import('./locales/en.json').then((module) => module.default),
  "zh-CN": () => import('./locales/zh-CN.json').then((module) => module.default),
}

export const getDictionary = async (locale: string) => {
  // 如果有传入locale，就用传入的locale，否则就用默认的locale
  return locale ? dictionaries[locale as Locale]?.() : dictionaries['zh-CN']()
}