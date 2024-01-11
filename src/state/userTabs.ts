import React from "react";
import { atom, useRecoilState } from "recoil";

const tabs = ["bot"];

const userTabState = atom({
  key: "user_tabs_state",
  default: "bot",
});

export function useActiveTab() {
  const [currentTab, setTab] = useRecoilState(userTabState);
  return {
    currentTab,
    tabs,
    setTab,
  };
}
