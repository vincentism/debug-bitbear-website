// export all
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

export interface Plan {
  label: string;
  name: string;
  description: string;
  monthly: {
    rmb: number;
    usd: number;
    variant_id: number;
  };
  annually: {
    rmb: number;
    usd: number;
    variant_id: number;
  };
  quarterly?: {
    rmb: number;
    usd: number;
    variant_id: number;
  };
  biannually?: {
    rmb: number;
    usd: number;
    variant_id: number;
  };
  features: {
    max_group: number;
    quality: number;
    tts: boolean;
    custom_bot: boolean;
    max_langs: number;
  };
}

export const usePlans = (product: string) => {
  const axios = useAxios();

  const {
    data: plans,
    isLoading,
    error,
  } = useSWR<Result<Plan[]>>(`/api/goods/${product}/plans`, (url: string) =>
    axios()
      .then((ax) => ax.get(url))
      .then((res) => res.data)
  );

  return { plans, isLoading, error };
};
