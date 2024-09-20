
// export all
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";


export type Plan = {
  label: string,
  name: string,
  description: string,
  monthly: {
    "rmb": number,
    "usd": number,
    "variant_id": number
  },
  annually: {
    rmb: "200",
    usd: "30",
    variant_id: 130712
  },
  features: {
    max_group: number,
    quality: number,
    tts: boolean
  },
};

export const usePlans = () => {
  const axios = useAxios();

  const {
    data: plans,
    isLoading,
    error,
  } = useSWR<Result<Plan[]>>(`/api/goods/TransChat/plans`, (url: string) =>
    axios()
      .then((ax) => ax.get(url))
      .then((res) => res.data)
  );

  return { plans, isLoading, error };
};

export const handlePurchase = (plan: Plan) => {
  // 这里实现购买逻辑
  console.log("购买计划:", plan);
  // 可以添加更多的购买逻辑，比如调用API等
};
