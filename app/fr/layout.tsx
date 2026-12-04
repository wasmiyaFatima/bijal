import { metadataFor, RootShell } from "@/components/site/RootShell";

export { viewport } from "@/components/site/RootShell";
export const metadata = metadataFor("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
