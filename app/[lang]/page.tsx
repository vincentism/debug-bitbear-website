import type { Metadata } from "next";
import { LangProps } from "@/src/types/props";
import TransChat from "@/src/ui/product/Transchat";
import { Title } from "@/src/types/constant";

interface Props extends LangProps {}

export default function Home(props: Props) {
  return (
    <>
      <div className="mt-12">
        <TransChat lang={props.params.lang}></TransChat>
      </div>
    </>
  );
}
