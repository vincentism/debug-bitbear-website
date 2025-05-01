"use client";

import React, { useState } from "react";
import {
  Knowledge,
  useRefreshKnowledgeList,
} from "@/src/ui/components/knowledge/Knowledge";
import { AddOrUpdateKnowledge } from "@/src/ui/components/knowledge/AddOrUpdate";
import { Playground } from "@/src/ui/components/knowledge/Playground";

export default function Page() {
  const refreshKnowledgeList = useRefreshKnowledgeList();

  return (
    <>
      <AddOrUpdateKnowledge onSuccess={() => refreshKnowledgeList()} />
      <Playground />
      <Knowledge />
    </>
  );
}
