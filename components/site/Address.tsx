import { addressLabels, directionsUrl, org } from "@/lib/contact";
import type { Lang } from "@/lib/copy";
import { Icon } from "./Icon";

/** The registered address (and the contact number, once it is supplied). Real <address> markup. */
export function Address({ lang, variant = "card" }: { lang: Lang; variant?: "card" | "footer" }) {
  const L = addressLabels[lang];
  return (
    <address className={`address address--${variant}`}>
      <span className="address__icon" aria-hidden="true"><Icon name="pin" size={variant === "footer" ? 20 : 24} /></span>
      <div className="address__body">
        <span className="label">{L.address}</span>
        <strong>{org.legalName}</strong>
        <span>{org.legalForm}</span>
        <span>{org.street}, {org.postalCode} {org.city}</span>
        <span>{org.country}</span>
        {org.phone && (
          <span className="address__phone">
            <Icon name="phone" size={16} /> <a href={`tel:${org.phone.replace(/[^+\d]/g, "")}`}>{org.phone}</a>
          </span>
        )}
        <a className="link address__link" href={directionsUrl} target="_blank" rel="noopener noreferrer">{L.directions}</a>
      </div>
    </address>
  );
}
