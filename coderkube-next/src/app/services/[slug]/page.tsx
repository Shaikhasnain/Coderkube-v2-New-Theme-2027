import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_OFFERINGS } from "@/data/services";
import { getServiceBySlug } from "@/data/serviceDetails";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_OFFERINGS.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getServiceBySlug(slug);
  if (!result) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${result.service.title} · Services`,
    description: result.service.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const result = getServiceBySlug(slug);
  if (!result) {
    notFound();
  }
  return (
    <ServiceDetailClient
      service={result.service}
      supplement={result.supplement}
      nextService={result.nextService}
    />
  );
}
