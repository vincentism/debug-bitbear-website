"use client";

import React from "react";
import { BellIcon, PlusIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import i18n from "@/lib/i18n/i18n";
import { Button } from "@/src/ui/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";

export default function Page() {
  const router = useRouter();
  router.replace("/teshop/transchat/groups");
  return <div></div>;
}
