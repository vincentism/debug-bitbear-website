"use client";

import React from "react";
import { Knowledge } from "@/src/ui/components/knowledge/Knowledge";
import { AddOrUpdateKnowledge } from "@/src/ui/components/knowledge/AddOrUpdate";
import { Playground } from "@/src/ui/components/knowledge/Playground";

export default function Page() {
  return (
    <>
      <AddOrUpdateKnowledge />
      <Playground />
      <Knowledge />
    </>
  );
}
