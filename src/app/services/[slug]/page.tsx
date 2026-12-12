import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketingPage from "@/components/darkneo/MarketingPage";
import { allServices } from "@/data/company";

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = allServices.find((item) => item.slug === slug);
  if (!service) return { title: "Service not found | 64Labs" };
  return { title: `${service.title} | 64Labs`, description: service.summary };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = allServices.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <MarketingPage
      eyebrow={`${service.group} / Service`}
      title={service.title}
      intro={service.summary}
      cards={[
        {
          title: "How we approach it",
          description: service.details,
          label: "Approach",
        },
        ...service.outcomes.map((outcome, index) => ({
          title: `Outcome ${index + 1}`,
          description: outcome,
          label: "What we work toward",
        })),
      ]}
      callout={{
        title: "Make a useful first move.",
        description: "Share what you need and we can outline a sensible next conversation.",
        href: "/contact",
        action: "Talk with 64Labs",
      }}
    />
  );
}
