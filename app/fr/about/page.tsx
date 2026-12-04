import { AboutPage } from "@/components/site/AboutPage";
import { metadataForAbout } from "@/components/site/RootShell";

export const metadata = metadataForAbout("fr");

export default function Page() {
  return <AboutPage lang="fr" />;
}
