import { metadataFor, RootShell } from "@/components/site/RootShell";

export { viewport } from "@/components/site/RootShell";
export const metadata = metadataFor("ja");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ja">{children}</RootShell>;
}
