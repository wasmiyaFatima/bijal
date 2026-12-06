// The association's registered address, as given by the client. The legal name and form stay in French in all languages.
// The contact number has not been supplied yet: add it here and it appears on the home page and in the footer.
import type { Lang } from "./copy";

export const org = {
  legalName: "Business Initiative Japan-Luxembourg",
  legalForm: "Association sans but lucratif",
  street: "24, boulevard des Scillas",
  postalCode: "L-2529",
  city: "Howald",
  country: "Grand-Duché de Luxembourg",
  /** the contact number, e.g. "+352 ..." (not supplied yet) */
  phone: "" as string,
};

export const addressLabels: Record<Lang, { address: string; directions: string; phone: string }> = {
  en: { address: "Address", directions: "Get directions", phone: "Phone" },
  fr: { address: "Adresse", directions: "Itinéraire", phone: "Téléphone" },
  ja: { address: "所在地", directions: "地図で見る", phone: "電話" },
};

export const directionsUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${org.street}, ${org.postalCode} ${org.city}, Luxembourg`)}`;
