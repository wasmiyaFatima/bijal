// The association's registered address, as given by the client. The legal name and form stay in French in all languages.
// The contact number appears on the home page, in the footer and on the About page.
import type { Lang } from "./copy";

export const org = {
  legalName: "Business Initiative Japan-Luxembourg",
  legalForm: "Association sans but lucratif",
  street: "24, boulevard des Scillas",
  postalCode: "L-2529",
  city: "Howald",
  country: "Grand-Duché de Luxembourg",
  /** the contact number, e.g. "+352 ..." (not supplied yet) */
  phone: "+352 661 45 88 88" as string,
};

export const addressLabels: Record<Lang, { address: string; directions: string; phone: string }> = {
  en: { address: "Address", directions: "Get directions", phone: "Phone" },
  fr: { address: "Adresse", directions: "Itinéraire", phone: "Téléphone" },
  ja: { address: "所在地", directions: "地図で見る", phone: "電話" },
};

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${org.street}, ${org.postalCode} ${org.city}, Luxembourg`)}`;

const waText: Record<Lang, string> = {
  en: "Hello BIJAL, I would like to know more about the association.",
  fr: "Bonjour BIJAL, je souhaiterais en savoir plus sur l’association.",
  ja: "BIJALについて詳しく知りたいのですが。",
};
/** Opens WhatsApp (app or web) with a short message to the association's number. */
export const whatsappUrl = (lang: Lang) => `https://wa.me/${org.phone.replace(/\D/g, "")}?text=${encodeURIComponent(waText[lang])}`;
