"use client";

import Link, { type LinkProps } from "next/link";
import { safeHost, trackEvent, type VidoMateEventName } from "@/lib/analytics/events";

type EventProps = Record<string, string | number | boolean | undefined>;

export function TrackedLink({
  eventName,
  eventProps,
  onClick,
  ...props
}: LinkProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    eventName: VidoMateEventName;
    eventProps?: EventProps;
  }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventProps);
        onClick?.(e);
      }}
    />
  );
}

export function TrackedOutboundLink({
  platform,
  href,
  onClick,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  platform?: string;
  href: string;
}) {
  return (
    <a
      {...props}
      href={href}
      onClick={(e) => {
        trackEvent("outbound_click", {
          ...(platform ? { platform } : {}),
          link_domain: safeHost(href),
        });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
