"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Metadata } from "next";
import { AiOutlineRobot } from "react-icons/ai";
import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";

import { useActiveTab } from "@/src/state/userTabs";
import i18n from "@/lib/i18n/i18n";
import { LangProps } from "@/src/types/props";
import Transbot from "./transbot/transbot";

interface Props extends React.PropsWithChildren, LangProps {
  defaultChild?: React.ReactElement;
}

interface TabObject {
  icon: React.ReactElement;
  element: React.ReactElement;
}
type TabSet = {
  [key: string]: TabObject;
};

export default function Page(props: Props) {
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
        <Tabs defaultIndex={0}>
          <TabList>
            {tabs.map((tabItem, index) => (
              <Tab
                aria-controls={`panel-${tabItem}`}
                value={tabItem}
                onSelect={() => {
                  setTab(tabItem);
                  router.push(`/dashboard/${tabItem}`);
                }}
              >
                {tabsSet[tabItem].icon}
                {i18n.t(`user.products.${tabItem}`)}
              </Tab>
            ))}
          </TabList>
          <TabPanels>
            {tabs.map((tabItem, index) => (
              <TabPanel
                id={tabItem}
                key={tabItem}
                onSelect={() => {
                  setTab(tabItem);
                  router.push(`/dashboard/${tabItem}`);
                }}
              >
                <div>{tabsSet[tabItem].element}</div>
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </div>
    </div>
  );
}
