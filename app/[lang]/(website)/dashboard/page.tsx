"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AiOutlineRobot } from "react-icons/ai";

import { useActiveTab } from "@/src/state/userTabs";
import i18n from "@/lib/i18n/i18n";
import { LangProps } from "@/src/types/props";
import Transbot from "./transbot/transbot";

interface Props extends LangProps {}

interface TabObject {
  icon: React.ReactElement;
  element: React.ReactElement;
}
type TabSet = {
  [key: string]: TabObject;
};

export default function Dashboard(props: Props) {
  const router = useRouter();
  const { currentTab, tabs, setTab } = useActiveTab();
  setTab("bot");

  const tabsSet: TabSet = {
    bot: {
      icon: <AiOutlineRobot />,
      element: <Transbot />,
    },
    // 添加其他的 tab
  };

  return (
    <div>
      <div className="mt-4">
        <Transbot />
      </div>
    </div>
  );
}
