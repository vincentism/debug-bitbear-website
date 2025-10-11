"use client";

import React from "react";

const tabs = ["bot"];

type TabsContextValue = {
  currentTab: string;
  tabs: typeof tabs;
  setTab: (next: string) => void;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

export function TabsProvider({ children }: { children: React.ReactNode }) {
  const [currentTab, setCurrentTab] = React.useState<string>(tabs[0]);

  const value = React.useMemo(
    () => ({
      currentTab,
      tabs,
      setTab: setCurrentTab,
    }),
    [currentTab]
  );

  return (
    <TabsContext.Provider value={value}> {children} </TabsContext.Provider>
  );
}

export function useActiveTab() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("useActiveTab must be used within TabsProvider");
  }
  return context;
}
