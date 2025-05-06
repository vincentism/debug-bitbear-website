"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const hash = typeof window !== "undefined" ? window.location.hash : "";
  router.replace(`/teshop/transchat/tickets${hash}`);
  return <div></div>;
}
