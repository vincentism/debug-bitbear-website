import TransChat from "@/ui/product/Transchat";

interface Props {
  params: {
    lang: string;
  };
}

export default function Home(props: Props) {
  return (
    <>
      <div className="mt-12">
        <TransChat lang={props.params.lang}></TransChat>
      </div>
    </>
  );
}
