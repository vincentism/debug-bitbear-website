import { Metadata, ResolvingMetadata } from "next";

import AIReports from "@/src/ui/product/AIReports";
import { SubPageTitle } from "@/src/types/constant";
import { getDictionary } from "@/lib/i18n/dictionary";
import { LangProps } from "@/src/types/props";

interface Props extends LangProps {}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const dictionary = await getDictionary(params.lang);
  return {
    title: dictionary.product.ai.reports.name,
    description: dictionary.product.ai.reports.description,
    keywords: ["generate", "reports", "ai", "openai"],
    category: "ai-reports",
  };
}

export default function Page() {
  return (
    <>
      <AIReports />
    </>
  );
}
