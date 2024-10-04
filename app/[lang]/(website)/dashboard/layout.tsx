"use client";

import { useRouter } from "next/navigation";
import { RecoilRoot } from "recoil";
import { getSession } from "@/src/ui/utils/supabase";
import { Toaster } from "@/src/ui/components/ui/toaster";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  // 当前用户未登录时，跳转到首页
  useEffect(() => {
    getSession().catch((err) => {
      console.info("当前用户未登录，跳转到首页", err);
      router.push("/login");
    });
  }, []);

  return (
    <div>
      <RecoilRoot>{children}</RecoilRoot>
      <Toaster />
    </div>
  );
}
