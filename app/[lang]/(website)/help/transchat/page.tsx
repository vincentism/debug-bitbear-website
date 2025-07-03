import { LangProps } from "@/src/types/props";
import TransChat from "@/src/ui/product/Transchat";
import { Title } from "@/src/types/constant";
import React from "react";

interface Props extends LangProps {}

export default function TransChatPage(props: Props) {
  return (
    <>
      <div className="mt-12">
        <TransChat lang={props.params.lang}></TransChat>
      </div>
    </>
  );
}
