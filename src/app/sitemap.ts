import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllServices, getPackagesWithTests } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/dna-paternity-testing",
    "/packages",
    "/book",
    "/contact",
    "/faqs",
    "/privacy",
    "/terms",
  ].map((path) => {
    const imagesByPath: Record<string, string[]> = {
      "/about": [
        `${base}/images/dexmedix-licensed-medical-team.png`,
        `${base}/images/dexmedix-official-opening-ceremony.png`,
      ],
      "/services": [`${base}/images/dexmedix-services-flyer.png`],
      "/dna-paternity-testing": [
        `${base}/images/dna-paternity-testing-benue.png`,
      ],
    };

    return {
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
      ...(imagesByPath[path] ? { images: imagesByPath[path] } : {}),
    };
  });

  const [services, packages] = await Promise.all([
    getAllServices(),
    getPackagesWithTests(),
  ]);
  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const packageRoutes: MetadataRoute.Sitemap = packages.map((p) => ({
    url: `${base}/packages/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...packageRoutes];
}
