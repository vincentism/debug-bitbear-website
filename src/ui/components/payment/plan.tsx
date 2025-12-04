// export all
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

// 目前仅适用于 TransChat的购买流程，后续应该改造成下面的通用格式输出
interface basesku {
  rmb: number;
  usd: number;
  variant_id: number;
}
interface _legend_sku {
  monthly: basesku;
  annually: basesku;
  quarterly?: basesku;
  biannually?: basesku;
}

export const convertPlan = (plan: Plan) => {
  const monthly = {
    label: "monthly",
    ...plan.monthly,
  };
  const annually = {
    label: "annually",
    ...plan.annually,
  };
  return {
    ...plan,
    sku: [monthly, annually],
  };
};

interface sku {
  sku: {
    label: string;
    rmb: number;
    usd: number;
    variant_id: number;
  }[];
}

export interface Plan extends sku, _legend_sku {
  label: string;
  name: string;
  description: string;
  features: {
    max_group: number;
    quality: number;
    tts: boolean;
    custom_bot: boolean;
    max_langs: number;
    custom_translator: boolean;
    translate_perception: boolean;
    thinking_mode: boolean;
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
