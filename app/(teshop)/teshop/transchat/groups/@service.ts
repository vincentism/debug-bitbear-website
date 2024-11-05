import { Result, useAxios } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

export const getBotName = () => {
  if (window.Telegram.WebApp.initDataUnsafe.user.username === "moli520") {
    return "transchatbot";
  }
  return "TransChat_bot";
};

