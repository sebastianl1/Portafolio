import { useLanguage } from './contexts/LanguageContext'
import { t } from './i18n/translations'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Formation } from './components/sections/Formation'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Contact } from './components/sections/Contact'
import { BackgroundCanvas } from './components/BackgroundCanvas'
import { SocialFloating } from './components/SocialFloating'
import { ScrollToTop } from './components/ScrollToTop'
import { ErrorBoundary } from './components/ErrorBoundary'

export default function App() {
  const { language } = useLanguage()

  return (
    <>
      <a href="#main" className="skip-link">
        {t('a11y.skip', language)}
      </a>
      <BackgroundCanvas />
      <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <ErrorBoundary><Hero /></ErrorBoundary>
          <div className="section-divider" />
          <ErrorBoundary><Formation /></ErrorBoundary>
          <div className="section-divider" />
          <ErrorBoundary><Skills /></ErrorBoundary>
          <div className="section-divider" />
          <ErrorBoundary><Projects /></ErrorBoundary>
          <div className="section-divider" />
          <ErrorBoundary><Contact /></ErrorBoundary>
        </main>
        <Footer />
        <SocialFloating />
        <ScrollToTop />
      </div>
    </>
  )
}
