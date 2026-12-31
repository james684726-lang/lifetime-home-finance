import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LoanPage from "@/components/LoanPage";
import { LOAN_PAGES, SITE } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Only the pages listed in LOAN_PAGES exist. Any other address shows "not found".
export const dynamicParams = false;
export const generateStaticParams = () => LOAN_PAGES.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return LOAN_PAGES.find((p) => p.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await find(props);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: { canonical: `${SITE.url}/loans/${page.slug}` } };
}

export default async function LoanSpecialtyPage(props: Props) {
  const page = await find(props);
  if (!page) notFound();
  return <LoanPage page={page} />;
}
