import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";
import { buildPageMetadata } from "@/lib/seo";
import { WEDDING_SERVICE_PAGES } from "@/lib/wedding-pages";

const pageData = WEDDING_SERVICE_PAGES["wedding-planner-jaipur"];

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: pageData.seoTitle,
  description: pageData.seoDescription,
  path: pageData.slug,
  keywords: pageData.keywords,
  ogImage: pageData.heroImage,
  ogAlt: pageData.heroImageAlt,
});

export default function WeddingPlannerJaipurPage() {
  return <ServicePageTemplate data={pageData} />;
}
