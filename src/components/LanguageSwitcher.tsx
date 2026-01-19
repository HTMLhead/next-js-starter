'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/routing'

export default function LanguageSwitcher() {
  const t = useTranslations('HomePage')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const handleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={() => handleChange('ko')}
        className={`rounded px-3 py-1 text-sm transition-colors ${
          locale === 'ko'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'
        }`}
      >
        한국어
      </button>
      <button
        type="button"
        onClick={() => handleChange('en')}
        className={`rounded px-3 py-1 text-sm transition-colors ${
          locale === 'en'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'
        }`}
      >
        English
      </button>
    </div>
  )
}
