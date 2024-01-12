import type { Metadata } from "next";
import { LangProps } from "@/src/types/props";
import TransChat from "@/src/ui/product/Transchat";
import { Title } from "@/src/types/constant";

interface Props extends LangProps {}

export const metadata: Metadata = {
  title: Title,
  description:
    "BitBear Studio is dedicated to developing fun software and services for users worldwide.",
  icons: {
    icon: "/favicon.png",
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "zh-CN": "/zh-CN",
    },
  },
};

export default function Home(props: Props) {
  return (
    <>
      <div className="mt-12">
        <TransChat lang={props.params.lang}></TransChat>
      </div>
    </>
  );
}
