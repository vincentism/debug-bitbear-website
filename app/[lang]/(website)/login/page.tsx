import type { Metadata } from "next";

import { LangProps } from "@/src/types/props";
import Login from "@/src/ui/components/auth/login";
import { SubPageTitle } from "@/src/types/constant";

interface Props extends LangProps {}

export const metadata: Metadata = {
  title: SubPageTitle("Login"),
};

export default function Page(props: Props) {
  return (
    <>
      <div>
        <Login></Login>
      </div>
    </>
  );
}
