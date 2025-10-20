"use client";

import React, { useCallback, useState } from "react";
import { Knowledge } from "@/src/ui/components/knowledge/Knowledge";
import { AddOrUpdateKnowledge } from "@/src/ui/components/knowledge/AddOrUpdate";
import { Playground } from "@/src/ui/components/knowledge/Playground";
import { KnowledgeItem } from "@/src/ui/components/knowledge/types";

export default function Page() {
  const [editingKnowledge, setEditingKnowledge] = useState<
    KnowledgeItem | undefined
  >();
  const [refreshToken, setRefreshToken] = useState(0);

  const refreshKnowledgeList = useCallback(() => {
    setRefreshToken((token) => token + 1);
  }, []);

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
      <Knowledge onEdit={setEditingKnowledge} refreshToken={refreshToken} />
    </>
  );
}
