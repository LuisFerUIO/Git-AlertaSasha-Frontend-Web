import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { CONTACT_EMAIL, CREATOR_LABEL, CREATOR_URL } from '../data/content'

export function SiteFooter() {
  const [copied, setCopied] = useState<boolean>(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL)
      } else {
        const temp = document.createElement('textarea')
        temp.value = CONTACT_EMAIL
        temp.setAttribute('readonly', '')
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        document.execCommand('copy')
        document.body.removeChild(temp)
      }

      setCopied(true)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2200)
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  }

  return (
    <footer
      className="site-footer reveal"
      style={{ '--reveal-delay': '120ms' } as CSSProperties}
    >
      <div className="container">
        <div className="footer-card">
          <div className="footer-grid">
            <div className="footer-opensource">
              <span className="opensource-pill">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>Proyecto Open Source &middot; Impacto social</span>
              </span>

              <h2 className="footer-heading">Tecnología abierta para el bienestar animal</h2>

              <p className="footer-description">
                Alerta Sasha es una iniciativa social que será publicada como proyecto de código
                abierto (<strong>Open Source</strong>) para que activistas, rescatistas y
                desarrolladores puedan usarla, auditarla y mejorarla en comunidad. Creada e
                impulsada por{' '}
                <a
                  className="inline-link"
                  href={CREATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CREATOR_LABEL}
                </a>
                .
              </p>
            </div>

            <div className="footer-contact">
              <p className="footer-contact-label">Contacto y colaboración</p>
              <p className="footer-contact-note">
                ¿Deseas colaborar en el proyecto, compartir ideas o sumarte a la red de activistas?
              </p>

              <div className="footer-actions">
                <div className="email-group">
                  <a
                    className="footer-link footer-link-primary"
                    href={`mailto:${CONTACT_EMAIL}`}
                    aria-label={`Enviar correo de contacto a ${CONTACT_EMAIL}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    className={`copy-btn ${copied ? 'is-copied' : ''}`.trim()}
                    onClick={() => void handleCopyEmail()}
                    aria-label={`Copiar correo ${CONTACT_EMAIL}`}
                    title="Copiar correo"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
                  </button>
                </div>

                <a
                  className="footer-link"
                  href={CREATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar el sitio web del creador en ${CREATOR_LABEL}`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                  <span>{CREATOR_LABEL}</span>
                  <svg
                    className="external-icon"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; 2026 Alerta Sasha &middot; Iniciativa social Open Source</span>
            <span className="footer-note">
              <span className="footer-pulse" aria-hidden="true" />
              <span>Hecho con vocación de servicio para cada mascota</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
