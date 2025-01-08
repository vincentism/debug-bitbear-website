"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const hash = window?.location.hash;
  router.replace(`/teshop/transchat/groups${hash}`);
  return <div></div>;
}
