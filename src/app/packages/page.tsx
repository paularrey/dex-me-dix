import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { getPackagesWithTests } from "@/lib/queries";
import { PackagesClient } from "./packages-client";

export const metadata: Metadata = {
  title: "Test Packages",
  description:
    "Compare DexMedix health screening packages in Makurdi, including Basic, Executive, Women's Health and Men's Health checks. Clear test lists support informed conversations about diagnosis and care.",
};

export default async function PackagesPage() {
  const packages = await getPackagesWithTests();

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
