import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { PlatformViewTracker } from "@/components/analytics/PlatformViewTracker";
import { TrackedOutboundLink } from "@/components/analytics/TrackedLink";
import { FAQ } from "@/components/home/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { ToolExtraSection } from "@/lib/content/tools";
import type { LocaleDictionary } from "@/lib/i18n/types";
import { PLATFORM_LIST, PLATFORMS, type FormatMatrixRow, type SectionHeadings } from "@/lib/platforms/catalog";
import { SITE } from "@/lib/site";
import type { PlatformId } from "@/types/platform";
import { PlatformSelector } from "./PlatformSelector";
import { UrlInput } from "./UrlInput";

export interface RelatedLink {
  href: string;
  name: string;
  desc?: string;
}

interface Props {
  platform: PlatformId;
  toolSlug?: string;
  h1: string;
  lead: string;
  updatedAt?: string;
  noindexReason?: string;
  headings?: SectionHeadings;
  about: string[];
  urlFormats: string[];
  formatTable?: FormatMatrixRow[];
  extraSections?: ToolExtraSection[];
  steps: { title: string; body: string }[];
  supports: string[];
  limits: string[];
  tips?: string[];
  troubleshooting?: { issue: string; fix: string }[];
  permissionsNote?: string;
  faqs: { q: string; a: string }[];
  crumbs: { name: string; href: string }[];
  relatedTitle: string;
  related: RelatedLink[];
  jsonLd: object[];
  localePrefix?: string;
  ui?: Partial<LocaleDictionary["toolUi"]>;
  platformNames?: Record<string, string>;
  heroCopy?: Partial<LocaleDictionary["hero"]>;
}

/** Shared layout for platform landing pages and individual tool pages. */
export function ToolLayout(p: Props) {
  const prefix = p.localePrefix ?? "";
  const others = PLATFORM_LIST.filter((x) => x.id !== p.platform);
  const meta = PLATFORMS[p.platform];
  const headings = p.headings ?? meta.headings;
  const formatTable = p.formatTable ?? meta.formatTable;
  const troubleshooting = p.troubleshooting ?? meta.troubleshooting;
  const tips = p.tips ?? meta.tips;
  const permissionsNote = p.permissionsNote ?? meta.permissionsNote;
  const updatedDate = p.updatedAt ?? meta.updatedAt ?? SITE.updatedAt;
  const ui = p.ui ?? {};

  return (
    <>
      <JsonLd data={p.jsonLd} />
      <PlatformViewTracker platform={p.platform} tool={p.toolSlug} />

      <section className="hero-glow studio-grid border-b border-fg/10">
        <div className="container-x py-10 text-center sm:py-16">
          <Breadcrumbs items={p.crumbs} />
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            <span className="gradient-text">{p.h1}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{p.lead}</p>
          <div className="mx-auto mt-8 max-w-3xl">
            <UrlInput platformHint={p.platform} copy={p.heroCopy} localePrefix={prefix} />
          </div>
          <div className="mt-8">
            <PlatformSelector active={p.platform} localePrefix={prefix} platformNames={p.platformNames} />
          </div>
        </div>
      </section>

      <AdSlot placement="below-tool" className="pt-8" />

      <div className="below-fold">
        <div className="container-x">
          <article className="prose-vm max-w-3xl pt-8">
            <p className="!mb-6 text-xs text-muted">
              {ui.byLabel ?? "By"} <strong className="font-medium text-fg">{SITE.author}</strong> ·{" "}
              {ui.updatedLabel ?? "Updated"} <time dateTime={updatedDate}>{updatedDate}</time>
            </p>

            {p.noindexReason && (
              <div className="not-prose mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-fg/90">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-fg">Feature Availability Note</p>
                  <p className="mt-1 text-muted">{p.noindexReason}</p>
                </div>
              </div>
            )}

            <h2>{headings.about}</h2>
            {p.about.map((t) => (
              <p key={t.slice(0, 48)}>{t}</p>
            ))}

            <h2>{headings.formats}</h2>
            <ul className="not-prose mb-6 grid gap-2 sm:grid-cols-2">
              {p.urlFormats.map((fmt) => (
                <li
                  key={fmt}
                  className="break-all rounded-xl border border-fg/10 bg-surface/60 px-3.5 py-2.5 font-mono text-xs text-fg/90"
                >
                  {fmt}
                </li>
              ))}
            </ul>

            <h2>{headings.howTo}</h2>
            <ol className="not-prose mb-6 space-y-4">
              {p.steps.map((s, i) => (
                <li key={s.title} className="card flex gap-4 p-4">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient font-mono text-sm font-bold text-[#0b0f1f] tabular-nums"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="!mb-1 !mt-0 text-base font-semibold text-fg">{s.title}</h3>
                    <p className="!mb-0 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {formatTable && formatTable.length > 0 && (
              <>
                <h2>{headings.matrix}</h2>
                <div className="not-prose mb-6 overflow-x-auto rounded-2xl border border-fg/10 bg-surface/60">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-fg/10 bg-fg/[0.03] text-xs font-semibold uppercase tracking-wider text-muted">
                      <tr>
                        <th className="px-4 py-3">{ui.colFormat ?? "Format"}</th>
                        <th className="px-4 py-3">{ui.colQuality ?? "Quality"}</th>
                        <th className="px-4 py-3">{ui.colAudio ?? "Audio"}</th>
                        <th className="px-4 py-3">{ui.colNotes ?? "Notes"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-fg/10">
                      {formatTable.map((row) => (
                        <tr key={`${row.format}-${row.quality}`} className="align-top">
                          <td className="px-4 py-3 font-medium text-fg">{row.format}</td>
                          <td className="px-4 py-3 text-fg/90">{row.quality}</td>
                          <td className="px-4 py-3 text-muted">{row.audio}</td>
                          <td className="px-4 py-3 text-muted">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            <h2>{headings.capabilities}</h2>
            <ul>
              {p.supports.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <h2>{headings.tips}</h2>
            <ul>
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>

            <h2>{headings.limits}</h2>
            <ul>
              {p.limits.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {p.extraSections?.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((para) => (
                  <p key={para.slice(0, 48)}>{para}</p>
                ))}
              </section>
            ))}

            {troubleshooting.length > 0 && (
              <>
                <h2>{headings.troubleshooting}</h2>
                <div className="not-prose mb-6 space-y-3">
                  {troubleshooting.map((item) => (
                    <div key={item.issue} className="card p-4">
                      <h3 className="text-sm font-semibold text-fg">{item.issue}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.fix}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2>{headings.permissions}</h2>
            <div className="not-prose card mb-6 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0 space-y-2 text-sm leading-relaxed text-muted">
                  <p className="text-fg/90">{permissionsNote}</p>
                  <p>{meta.officialOptionsNote}</p>
                  <TrackedOutboundLink
                    href={meta.officialHelpUrl}
                    platform={p.platform}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
                  >
                    <span>{meta.officialDocsLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </TrackedOutboundLink>
                </div>
              </div>
            </div>

            <p>
              {ui.rightsFooterNote ??
                "Only save content you own or have permission to download. Review our"}{" "}
              <Link href="/terms">Terms of Service</Link>, <Link href="/privacy">Privacy Policy</Link>,{" "}
              <Link href="/dmca">DMCA Policy</Link>, or <Link href="/contact">Contact</Link>.
            </p>

            <div className="not-prose card mt-8 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold text-fg">{ui.guidesCtaTitle ?? "Need format tips or mobile help?"}</h2>
                <p className="mt-1 text-sm text-muted">
                  {ui.guidesCtaBody ??
                    "Browse 20 step-by-step guides on saving MP4 to iPhone Camera Roll, fixing DASH/HLS audio, and avoiding fake upscaling."}
                </p>
              </div>
              <Link href="/guides" className="btn-primary shrink-0 !px-4 !py-2.5 !text-xs">
                {ui.guidesCtaLink ?? "Browse Guides"}
              </Link>
            </div>
          </article>
        </div>

        <AdSlot placement="in-content" className="pt-12" />

        <FAQ faqs={p.faqs} heading={`${p.h1} FAQ`} id="tool-faq" />

        <section aria-labelledby="related-heading" className="container-x pt-20">
          <h2 id="related-heading" className="text-2xl font-bold tracking-tight">
            {p.relatedTitle}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="card block h-full p-5 transition hover:border-primary/50">
                  <span className="block font-semibold">{r.name}</span>
                  {r.desc && <span className="mt-1 block text-sm leading-relaxed text-muted">{r.desc}</span>}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-lg font-semibold">{ui.otherPlatformsTitle ?? "Other supported downloaders"}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  href={`${prefix}/${o.id}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-fg/10 bg-surface/60 px-3 py-2 text-sm text-muted transition hover:border-primary/40 hover:text-fg"
                >
                  <PlatformIcon id={o.id} size={20} />
                  {p.platformNames?.[o.id] ?? o.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <AdSlot placement="footer" className="pt-16" />
      </div>
    </>
  );
}
