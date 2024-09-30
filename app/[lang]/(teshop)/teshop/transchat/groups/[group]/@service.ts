import { Result, useAxios } from "@/src/ui/utils/useAxios";
import useSWR from "swr";
import { PurchasedTicket } from "../../tickets/checkout/@service";
import { AxiosInstance } from "axios";

export const getBotName = () => {
  if (window.Telegram.WebApp.initDataUnsafe.user.username === "moli520") {
    return "transchatbot";
  }
  return "TransChat_bot";
};


export interface BoundGroup {
  id: number;
  name: string;
  avatar: string;
  related_ticket_id?: number;
  product: string;
  bind_target: string;
  config: TargetConfig;
  metadata: {
    supported_languages: { [code: string]: string };
  };
};


export interface TargetConfig {
  enabled: boolean;
  targets:
  {
    source: string,
    target: string,
  }[];
}

export interface UpdateTargetConfig {
  id: number;
  product: string;
  bind_target: string;
  config: TargetConfig;
}

export interface TargetDetail {
  target: BoundGroup;
  ticket?: PurchasedTicket;
}

export const useTargetDetail = (targetId: string) => {
  const axios = useAxios();

  const {
    data: group,
    isLoading,
    error,
    mutate,
  } = useSWR(`/api/target/TransChat/${targetId}`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<TargetDetail>>(url))
      .then((res) => res.data.data)
  );

  return { group, isLoading, error, mutate };
};