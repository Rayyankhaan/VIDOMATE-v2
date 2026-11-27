import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export function GET() {
  const customLines = (process.env.ADS_TXT_LINE || "").trim();
  const lines: string[] = [];

  if (customLines) {
    lines.push(customLines);
  }
  if (/^ca-pub-\d{10,20}$/.test(SITE.adsenseClient)) {
    const pubId = SITE.adsenseClient.replace(/^ca-/, "");
    lines.push(`google.com, ${pubId}, DIRECT, f08c47fec0942fa0`);
  }

  const body =
    lines.length > 0
      ? `${lines.join("\n")}\n`
      : "# VidoMate ads.txt\n# Ads are currently disabled. Configure ADS_TXT_LINE or NEXT_PUBLIC_ADSENSE_CLIENT when activating ads.\n";

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
