import type { ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

interface Props {
  id: string
  title?: string
  children: ReactNode
}

const s: Record<string, React.CSSProperties> = {
  section: {
    padding: 'var(--section-py) 24px',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
  },
  heading: {
    fontSize: '1.6rem',
    fontWeight: 700,
    marginBottom: 8,
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-display)',
    letterSpacing: -0.3,
  },
  accent: {
    color: 'var(--accent)',
  },
  underline: {
    width: 48,
    height: 3,
    borderRadius: 2,
    background: 'var(--accent-gradient)',
    marginBottom: 32,
  },
}

export function Section({ id, title, children }: Props) {
  const { ref, visible } = useScrollReveal()
  const headingId = `${id}-title`

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={title ? headingId : undefined}
      style={s.section}
    >
      {title && (
        <h2
          id={headingId}
          className={`title-curtain ${visible ? 'visible' : ''}`}
          style={s.heading}
        >
          {title}
        </h2>
      )}
      {title && (
        <div className={`reveal-stagger ${visible ? 'visible' : ''}`} style={s.underline} />
      )}
      <div className={`reveal ${visible ? 'visible' : ''}`}>
        {children}
      </div>
    </section>
  )
}
