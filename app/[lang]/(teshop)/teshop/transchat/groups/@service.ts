import { Result, useAxios } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

export const getBotName = () => {
  if (window.Telegram.WebApp.initDataUnsafe.user.username === "moli520") {
    return "transchatbot";
  }
  return "TransChat_bot";
};


export interface BoundGroup {
  id: string;
  name: string;
  avatar: string;
}

export const useBoundGroups = () => {
  const axios = useAxios();

  const {
    data: groups,
    isLoading,
    error,
    mutate
  } = useSWR(`/api/target/TransChat/all`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<{ targets: BoundGroup[] }>>(url))
      .then((res) => res.data.data)
  );

  return { groups, isLoading, error, mutate };
};
