import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { ActivistGallery } from './components/ActivistGallery'
import { LaunchProgress } from './components/LaunchProgress'
import { LightboxModal } from './components/LightboxModal'
import { PulseCanvas } from './components/PulseCanvas'
import { SashaVideoStage } from './components/SashaVideoStage'
import { SiteFooter } from './components/SiteFooter'
import { ROTATING_PHRASES } from './data/content'
import type { ActivistGalleryItem } from './data/content'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [phraseIndex, setPhraseIndex] = useState<number>(0)
  const [isSwitchingPhrase, setIsSwitchingPhrase] = useState<boolean>(false)
  const [selectedItem, setSelectedItem] = useState<ActivistGalleryItem | null>(null)

  /* Aparición escalonada con IntersectionObserver */
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    if (!elements.length) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
    }
  }, [prefersReducedMotion])

  /* Rotación suave de frases de propósito */
  useEffect(() => {
    if (prefersReducedMotion) return

    let timeoutId: number | null = null
    const intervalId = window.setInterval(() => {
      setIsSwitchingPhrase(true)
      timeoutId = window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length)
        setIsSwitchingPhrase(false)
      }, 340)
    }, 3800)

    return () => {
      window.clearInterval(intervalId)
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [prefersReducedMotion])

  return (
    <div className="page-shell">
      <PulseCanvas />

      <header>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W3B2V939"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
        <div className="container header-inner">
          <div className="brand" aria-label="Alerta Sasha">
            <span className="brand-mark" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 4v16" />
                <path d="M4 12h16" />
                <circle cx="12" cy="12" r="9.5" strokeOpacity="0.28" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">Alerta Sasha</span>
              <span className="brand-sub">Red pro bienestar animal</span>
            </span>
          </div>

          <div className="header-badge" aria-label="Estado de la plataforma">
            <span>Versión 1.0</span>
            <strong>Próximamente</strong>
          </div>
        </div>
      </header>

      <main>
        <div className="container">
          <section
            className="hero reveal"
            style={{ '--reveal-delay': '40ms' } as CSSProperties}
            aria-labelledby="titulo-principal"
          >
            <div className="hero-intro">
              <div className="status-pill" role="status">
                <span className="status-dot" aria-hidden="true" />
                <span>Sitio en desarrollo activo</span>
              </div>

              <h1 id="titulo-principal">Página en construcción</h1>

              <div className="rotating-focus" aria-live="polite">
                <span className="rotating-focus-line" aria-hidden="true" />
                <span
                  className={`rotating-phrase ${isSwitchingPhrase ? 'is-switching' : ''}`.trim()}
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </span>
              </div>

              <p className="lead">
                Estamos construyendo una herramienta digital minimalista y confiable para
                activistas, rescatistas y redes solidarias dedicadas a proteger a perros, gatos y
                mascotas en general.
              </p>
            </div>

            <SashaVideoStage />

            <LaunchProgress />
          </section>

          <ActivistGallery onSelectItem={setSelectedItem} />
        </div>
      </main>

      <SiteFooter />

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}

export default App
