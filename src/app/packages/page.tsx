import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { getPackagesWithTests } from "@/lib/queries";
import { PackagesClient } from "./packages-client";

export const metadata: Metadata = {
  title: "Test Packages",
  description:
    "Compare DexMedix health screening packages in Makurdi, including complete men's and women's health packages, Basic Health Check and Executive Check.",
};

export default async function PackagesPage() {
  const packageOrder = [
    "mens-health",
    "womens-health",
    "basic-health-check",
    "executive-check",
  ];
  const packages = (await getPackagesWithTests()).sort(
    (a, b) => {
      const aOrder = packageOrder.indexOf(a.slug);
      const bOrder = packageOrder.indexOf(b.slug);
      return (
        (aOrder < 0 ? packageOrder.length : aOrder) -
        (bOrder < 0 ? packageOrder.length : bOrder)
      );
    }
  );

  const popularSlug = packages.some((p) => p.slug === "executive-check")
    ? "executive-check"
    : (packages.reduce(
        (best, p) => (p.price > best.price ? p : best),
        packages[0]
      )?.slug ?? null);

  return (
    <>
      <PageHeader
        eyebrow="Bundles"
        title="Test packages,"
        accent="better value"
        description="Compare the tests included in each health screening package. Testing provides information to support clinical decisions—our guiding principle is diagnosis before medications."
        crumbs={[{ label: "Packages" }]}
      />

      <PackagesClient packages={packages} popularSlug={popularSlug} />
    </>
  );
}
