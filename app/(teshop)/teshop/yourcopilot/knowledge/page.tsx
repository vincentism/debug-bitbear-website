"use client";

import React from "react";
import { Knowledge } from "@/src/ui/components/knowledge/Knowledge";
import { AddKnowledge } from "@/src/ui/components/knowledge/Add";
import { Playground } from "@/src/ui/components/knowledge/Playground";

export default function Page() {
  return (
    <>
      <AddKnowledge />
      <Playground />
      <Knowledge />
    </>
  );
}
