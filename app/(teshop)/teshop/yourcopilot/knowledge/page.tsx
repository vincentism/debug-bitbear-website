"use client";

import React, { useState } from "react";
import {
  Knowledge,
  useRefreshKnowledgeList,
} from "@/src/ui/components/knowledge/Knowledge";
import { AddOrUpdateKnowledge } from "@/src/ui/components/knowledge/AddOrUpdate";
import { Playground } from "@/src/ui/components/knowledge/Playground";
import { useTranslation } from "react-i18next";

export default function Page() {
  const refreshKnowledgeList = useRefreshKnowledgeList();
  const { t } = useTranslation();

  return (
    <>
      <>{t("common_no_groups_available")}</>
      <AddOrUpdateKnowledge onSuccess={() => refreshKnowledgeList()} />
      <Playground />
      <Knowledge />
    </>
  );
}
