import { WHATSAPP_CHAT } from '../theme'
import { useLang } from '../i18n/LangProvider'

/** Single floating chat entry on every page. Opens the AiSensy WhatsApp agent. Replaces Kenyt. */
export default function WhatsAppFloat() {
  const { t } = useLang()
  return (
    <a
      className="rw-wa-float"
      href={WHATSAPP_CHAT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('cta.whatsappFloat')}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12.04 2c-5.5 0-9.96 4.45-9.96 9.94 0 1.76.46 3.47 1.34 4.99L2 22l5.23-1.37a9.94 9.94 0 0 0 4.81 1.23h.01c5.49 0 9.95-4.46 9.95-9.95A9.93 9.93 0 0 0 12.04 2zm5.78 14.23c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.13.1-1.82-.11-.42-.14-.96-.3-1.66-.59-2.92-1.26-4.82-4.2-4.97-4.4-.14-.19-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.59.82 2.01.89 2.16.07.15.12.32.02.52-.1.19-.14.32-.28.49-.14.17-.29.38-.41.51-.14.14-.28.29-.12.57.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.61-.13.25.09 1.58.75 1.85.88.27.14.45.2.52.31.07.11.07.64-.17 1.32z"
        />
      </svg>
    </a>
  )
}
