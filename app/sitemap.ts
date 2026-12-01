import type { MetadataRoute } from "next";
import { DELETE_ACCOUNT_PATH, PRIVACY_PATH, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/terminos-y-condiciones",
    PRIVACY_PATH.es,
    PRIVACY_PATH.en,
    DELETE_ACCOUNT_PATH.es,
    DELETE_ACCOUNT_PATH.en,
  ].map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
