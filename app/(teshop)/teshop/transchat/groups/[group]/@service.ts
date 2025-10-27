import { Result, useAxios } from "@/src/ui/utils/useAxios";
import useSWR from "swr";
import { PurchasedTicket } from "../../tickets/checkout/@service";
import { BoundGroup } from "@/src/ui/components/product/common";

export const getBotName = () => {
  if (window.Telegram.WebApp.initDataUnsafe.user.username === "moli520") {
    return "transchatbot";
  }
  return "TransChat_bot";
};

export enum TranslateMode {
  AUTO = "auto",
  MANUAL = "manual",
}


export interface TargetConfig {
  translate_mode?: TranslateMode;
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
  target: BoundGroup<TargetConfig>;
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