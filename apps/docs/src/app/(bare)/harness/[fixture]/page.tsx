import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { harnessNames, type HarnessName } from "@/components/harness/names";
import { HarnessFixture } from "@/components/harness/fixtures";

/** Fixtures for the behaviour tests (tests/behaviour). Not linked anywhere and not indexed. */
export function generateStaticParams() {
  return harnessNames.map((fixture) => ({ fixture }));
}

export const metadata: Metadata = { title: "Test harness", robots: { index: false, follow: false } };

export default async function HarnessPage({ params }: { params: Promise<{ fixture: string }> }) {
  const { fixture } = await params;
  if (!(harnessNames as readonly string[]).includes(fixture)) notFound();
  return (
    <main id="main">
      <HarnessFixture name={fixture as HarnessName} />
    </main>
  );
}
