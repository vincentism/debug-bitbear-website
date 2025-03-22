"use client";

import React from "react";
import { Button } from "@/src/ui/components/ui/button";
import { Settings } from "lucide-react";
import { PlayButton, PlusButton } from "@/src/ui/components/libraries/Button";
import { Knowledge } from "@/src/ui/components/knowledge/Knowledge";

export default function Page() {
  return (
    <>
      <PlusButton onClick={() => {}} />
      <PlayButton onClick={() => {}} />

      <Knowledge />
    </>
  );
}
