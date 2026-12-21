"use client";

import { Analytics as VercelAnalytics, type BeforeSendEvent } from "@vercel/analytics/react";

const beforeSend = (event: BeforeSendEvent) => {
  const url = new URL(event.url);
  const hi = url.searchParams.get("hi");

  if (!hi) return event;

  url.searchParams.delete("hi");
  url.pathname = `${url.pathname.replace(/\/$/, "")}/${encodeURIComponent(hi)}`;

  return { ...event, url: url.toString() };
};

/**
 * Serve the script and its endpoints from a neutral first-party path, so ad
 * blockers that match `/_vercel/insights/*` let them through. `next.config.mjs`
 * rewrites `/m/*` back to Vercel's endpoints. Only in production: the rewrite
 * target exists on Vercel alone, and in development the package loads its
 * debug script from Vercel's CDN.
 */
const firstParty =
  process.env.NODE_ENV === "production" ? { scriptSrc: "/m/s.js", endpoint: "/m" } : {};

export const Analytics = () => <VercelAnalytics beforeSend={beforeSend} {...firstParty} />;
