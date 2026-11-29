import type { Metadata, Viewport } from "next";
import { DocumentShell } from "@/components/layout/DocumentShell";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

const verification: Metadata["verification"] = {};
if (SITE.googleVerification) verification.google = SITE.googleVerification;
if (SITE.bingVerification) verification.other = { "msvalidate.01": SITE.bingVerification };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – Multi-Platform Video & Media Downloader`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.author }],
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06070d",
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell>{children}</DocumentShell>;
}
