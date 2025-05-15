"use client";

import React, { useState } from "react";
import {
  Knowledge,
  useRefreshKnowledgeList,
} from "@/src/ui/components/knowledge/Knowledge";
import { AddOrUpdateKnowledge } from "@/src/ui/components/knowledge/AddOrUpdate";
import { Playground } from "@/src/ui/components/knowledge/Playground";
import { KnowledgeItem } from "@/src/ui/components/knowledge/types";

export default function Page() {
  const refreshKnowledgeList = useRefreshKnowledgeList();
  const [editingKnowledge, setEditingKnowledge] = useState<
    KnowledgeItem | undefined
  >();

  return (
    <>
      <AddOrUpdateKnowledge
        knowledge={editingKnowledge}
        onSuccess={() => {
          refreshKnowledgeList();
          setEditingKnowledge(undefined);
        }}
        onClose={() => {
          setEditingKnowledge(undefined);
        }}
      />
      <Playground />
      <Knowledge onEdit={setEditingKnowledge} />
    </>
  );
}
