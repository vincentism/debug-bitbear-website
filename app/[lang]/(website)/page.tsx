import { LangProps } from "@/src/types/props";
import TransChat from "@/src/ui/product/Transchat";
import { Title } from "@/src/types/constant";
import React, { use } from "react";

interface Props extends LangProps {}

export default function Home(props: Props) {
  const { lang } = use(props.params);

  return (
    <>
      <div className="mt-12">
        <TransChat lang={lang}></TransChat>
      </div>
    </>
  );
}
