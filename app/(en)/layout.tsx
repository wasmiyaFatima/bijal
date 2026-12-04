import { metadataFor, RootShell } from "@/components/site/RootShell";

export { viewport } from "@/components/site/RootShell";
export const metadata = metadataFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
