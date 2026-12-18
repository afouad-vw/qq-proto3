// Search engines are kept out until launch: the landing site, with counsel's confirmation recorded.
import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const open = process.env.SITE_MODE === "landing" && process.env.LEGAL_CONFIRMED === "true";
  return { rules: open ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" } };
}
