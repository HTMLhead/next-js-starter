import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import LanguageSwitcher from '@/components/LanguageSwitcher'

export default function HomePage() {
  const t = useTranslations('HomePage')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-center">{t('title')} 🚀</h1>
          <LanguageSwitcher />
        </div>
        <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-white shadow-lg">
          <h2 className="mb-4 text-2xl font-semibold">{t('subtitle')}</h2>
          <ul className="space-y-2">
            <li>✅ {t('features.nextjs')}</li>
            <li>✅ {t('features.react')}</li>
            <li>✅ {t('features.typescript')}</li>
            <li>✅ {t('features.tailwind')}</li>
            <li>✅ {t('features.biome')}</li>
            <li>✅ {t('features.appRouter')}</li>
          </ul>
        </div>
        <div className="mt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">{t('cta')}</p>
        </div>
      </div>
    </main>
  )
}
