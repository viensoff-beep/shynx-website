import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/data/artist";
import "./globals.css";

const title = "SHYNX — Music without boundaries";
const description = "The official home of independent music artist SHYNX. Listen to releases and see what is coming next.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, siteName: "SHYNX", type: "website", url: "/" },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { themeColor: "#080808", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
