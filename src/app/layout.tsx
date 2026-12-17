import "./globals.css";
import { vi } from "@/content/vi";
import { RootHtml, buildMetadata } from "@/lib/root-layout";

export { viewport } from "@/lib/root-layout";
export const metadata = buildMetadata(vi);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="vi">{children}</RootHtml>;
}
