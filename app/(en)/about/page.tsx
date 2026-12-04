import { AboutPage } from "@/components/site/AboutPage";
import { metadataForAbout } from "@/components/site/RootShell";

export const metadata = metadataForAbout("en");

export default function Page() {
  return <AboutPage lang="en" />;
}
