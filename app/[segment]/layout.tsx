import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DocumentShell } from "@/components/layout/DocumentShell";
import { LOCALES, getDictionary, isLocale } from "@/lib/i18n";
import { PLATFORM_LIST, getPlatform } from "@/lib/platforms/catalog";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...LOCALES.map((segment) => ({ segment })), ...PLATFORM_LIST.map((p) => ({ segment: p.id }))];
}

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

export default async function SegmentRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;

  if (isLocale(segment)) {
    const dict = getDictionary(segment);
    return <DocumentShell dict={dict}>{children}</DocumentShell>;
  }

  if (getPlatform(segment)) {
    return <DocumentShell>{children}</DocumentShell>;
  }

  notFound();
}
