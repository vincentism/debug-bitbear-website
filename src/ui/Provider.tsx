"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { RecoilRoot } from "recoil";

function Provider(props: { children: React.ReactNode }) {
  return (
    <ChakraProvider>
      <RecoilRoot>{props.children}</RecoilRoot>
    </ChakraProvider>
  );
}

export default Provider;
