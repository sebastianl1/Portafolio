import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTheme } from '../../contexts/ThemeContext'
import { t } from '../../i18n/translations'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const links = [
  { key: 'nav.trayectoria', href: '#formation' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.proyectos', href: '#projects' },
  { key: 'nav.contacto', href: '#contact' },
]

const sections = links.map((l) => l.href.slice(1))

const s: Record<string, React.CSSProperties> = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 'var(--nav-height)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all var(--transition-slow)',
  },
  navScrolled: {
    background: 'var(--bg-glass-solid)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
    boxShadow: '0 1px 40px rgba(0, 0, 0, 0.5)',
  },
  progressBar: {
    position: 'fixed',
    top: 0,
    left: 0,
    height: 2,
    zIndex: 1001,
    background: 'var(--accent-gradient)',
    transition: 'width 0.1s linear',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--max-width)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
  },
  logo: {
    fontFamily: 'var(--font-mono)',
    fontWeight: 800,
    fontSize: '1rem',
    color: 'var(--accent)',
    letterSpacing: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    textDecoration: 'none',
  },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    background: 'var(--accent-dim)',
    border: '1px solid var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: 700,
    color: 'var(--accent)',
    transition: 'all var(--transition)',
  },
  linkContainer: {
    display: 'flex',
    gap: 2,
    padding: '3px',
    borderRadius: 'var(--radius)',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid var(--accent-dim)',
    transition: 'all var(--transition)',
    alignItems: 'center',
  },
  link: {
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: '0.82rem',
    fontWeight: 500,
    textDecoration: 'none',
    transition: 'all var(--transition)',
    position: 'relative',
  } as React.CSSProperties,
  linkActive: {
    color: 'var(--accent)',
    background: 'var(--accent-dim)',
  },
  linkInactive: {
    color: 'var(--text-secondary)',
    background: 'transparent',
  },
  langToggle: {
    padding: '6px 10px',
    borderRadius: 6,
    fontSize: '0.72rem',
    fontWeight: 700,
    fontFamily: 'var(--font-mono)',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    transition: 'all var(--transition)',
    letterSpacing: 0.5,
    marginLeft: 6,
  },
  themeToggle: {
    padding: '6px 8px',
    borderRadius: 6,
    fontSize: '0.82rem',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    transition: 'all var(--transition)',
    lineHeight: 1,
    display: 'flex',
    alignItems: 'center',
  },
  hamburger: {
    background: 'none',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: '8px 10px',
    transition: 'all var(--transition)',
  },
  mobileMenu: {
    position: 'fixed',
    top: 'var(--nav-height)',
    left: 0,
    right: 0,
    background: 'var(--bg-glass-solid)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
    padding: '12px 24px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    zIndex: 999,
  },
  mobileLink: {
    padding: '10px 14px',
    borderRadius: 8,
    fontSize: '0.9rem',
    fontWeight: 500,
    textDecoration: 'none',
    transition: 'all var(--transition)',
    display: 'block',
  },
  mobileLangBtn: {
    padding: '10px 14px',
    borderRadius: 8,
    fontSize: '0.9rem',
    fontWeight: 600,
    fontFamily: 'var(--font-mono)',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    transition: 'all var(--transition)',
    marginTop: 4,
    textAlign: 'center',
  },
}

export function Navbar() {
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min((window.scrollY / total) * 100, 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    for (const id of sections) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMobile) {
      const id = requestAnimationFrame(() => setMobileOpen(false))
      return () => cancelAnimationFrame(id)
    }
  }, [isMobile])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      hamburgerRef.current?.focus()
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen || !isMobile) return
    const menu = document.getElementById('mobile-menu')
    if (!menu) return
    const focusable = menu.querySelectorAll<HTMLElement>('a, button')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first?.focus()

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onTab)
    return () => document.removeEventListener('keydown', onTab)
  }, [mobileOpen, isMobile])

  const linkEls = (isMobileStyle: boolean) =>
    links.map((link) => {
      const isActive = active === link.href.slice(1)
      return (
        <a
          key={link.href}
          href={link.href}
          onClick={() => setMobileOpen(false)}
          aria-current={isActive ? 'location' : undefined}
          style={
            isMobileStyle
              ? {
                  ...s.mobileLink,
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--accent-dim)' : 'transparent',
                }
              : {
                  ...s.link,
                  ...(isActive ? s.linkActive : s.linkInactive),
                }
          }
        >
          {t(link.key, language)}
        </a>
      )
    })

  return (
    <>
      <div style={{ ...s.progressBar, width: `${progress}%` }} />
      <nav
        style={{
          ...s.nav,
          ...(scrolled ? s.navScrolled : {}),
        }}
      >
        <div style={s.container}>
          <a href="#hero" style={s.logo}>
            <span
              style={s.badge}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)'
                e.currentTarget.style.borderColor = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.borderColor = 'var(--accent)'
              }}
            >
              SL
            </span>
          </a>

          {isMobile ? (
            <button
              ref={hamburgerRef}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? t('nav.cerrar-menu', language) : t('nav.abrir-menu', language)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              style={s.hamburger}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                  </>
                )}
              </svg>
            </button>
          ) : (
            <div
              style={s.linkContainer}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-dim-strong)'
                e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-dim)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {linkEls(false)}
              <button
                onClick={toggleTheme}
                style={s.themeToggle}
                aria-label={theme === 'dark' ? t('nav.tema-claro', language) : t('nav.tema-oscuro', language)}
                title={theme === 'dark' ? t('nav.tema-claro', language) : t('nav.tema-oscuro', language)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-muted)'
                }}
              >
                {theme === 'dark' ? '☀' : '☾'}
              </button>
              <button
                onClick={toggleLanguage}
                style={s.langToggle}
                aria-label={t('nav.idioma', language)}
                title={t('nav.idioma', language)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-muted)'
                }}
              >
                {language === 'en' ? 'ES' : 'EN'}
              </button>
            </div>
          )}
        </div>
      </nav>

      {isMobile && mobileOpen && (
        <div id="mobile-menu" style={s.mobileMenu}>
          {linkEls(true)}
          <button
            onClick={toggleTheme}
            style={s.mobileLangBtn}
            aria-label={theme === 'dark' ? t('nav.tema-claro', language) : t('nav.tema-oscuro', language)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            {theme === 'dark' ? `☀ ${t('theme.claro', language)}` : `☾ ${t('theme.oscuro', language)}`}
          </button>
          <button
            onClick={toggleLanguage}
            style={s.mobileLangBtn}
            aria-label={t('nav.idioma', language)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            {language === 'en' ? 'ES' : 'EN'}
          </button>
        </div>
      )}
    </>
  )
}
