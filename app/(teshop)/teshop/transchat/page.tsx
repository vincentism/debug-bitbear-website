"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const hash = typeof window !== "undefined" ? window.location.hash : "";

  useEffect(() => {
    router.replace(`/teshop/transchat/groups${hash}`);
  }, [router, hash]);

  return <div></div>;
}
