import { useState } from 'react';
import { MapPin, X, ExternalLink } from 'lucide-react';
import { brand } from '../../data/content';
import './OfficeNoticePopup.css';

export default function OfficeNoticePopup() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside className="office-notice-popup" role="status" aria-live="polite">
      <div className="onp-accent-bar" />
      <button
        type="button"
        className="onp-close"
        onClick={() => setDismissed(true)}
        aria-label="Cerrar aviso de nuevas oficinas"
      >
        <X size={16} />
      </button>

      <div className="onp-badge">
        <span className="onp-pulse" />
        <span>AVISO INFORMATIVO</span>
      </div>

      <p className="onp-title">
        A partir del <strong>01 de enero</strong> daremos atención en nuestras nuevas oficinas:
      </p>

      <a
        href={brand.contact.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="onp-address"
      >
        <MapPin size={16} className="onp-pin-icon" />
        <span>{brand.contact.address}</span>
        <ExternalLink size={13} className="onp-ext-icon" />
      </a>
    </aside>
  );
}
