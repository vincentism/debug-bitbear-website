"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/teshop/yourcopilot/knowledge");
  }, [router]);

  return <div></div>;
}
