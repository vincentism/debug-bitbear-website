"use client";

import { useRouter } from "next/navigation";
import { ChakraProvider } from "@chakra-ui/react";
import { RecoilRoot } from "recoil";

import { getSession } from "@/src/ui/product/utils/supabase";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  // 当前用户未登录时，跳转到首页
  getSession().catch((err) => {
    console.info("当前用户未登录，跳转到首页", err);
    router.push("/login");
  });

  return (
    <>
      <ChakraProvider>
        <RecoilRoot>{children}</RecoilRoot>
      </ChakraProvider>
    </>
  );
}
