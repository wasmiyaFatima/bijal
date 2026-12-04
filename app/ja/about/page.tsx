import { AboutPage } from "@/components/site/AboutPage";
import { metadataForAbout } from "@/components/site/RootShell";

export const metadata = metadataForAbout("ja");

export default function Page() {
  return <AboutPage lang="ja" />;
}
