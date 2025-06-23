import { Result, useAxios } from "@/src/ui/utils/useAxios";
import useSWR from "swr";
import { BoundGroup, ProductDetail } from "./common";

export const useProductDetail = (product: string) => {
  const axios = useAxios();
  const {
    data: detail,
    isLoading,
    error,
    mutate,
  } = useSWR(`/api/goods/${product}/detail`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<ProductDetail>>(url))
      .then((res) => res.data.data)
  );

  return { detail, isLoading, error, mutate };
};

export function useBoundGroups<T>(product: string) {
  const axios = useAxios();

  const {
    data: groups,
    isLoading,
    error,
    mutate,
  } = useSWR(`/api/target/${product}/all`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<{ targets: BoundGroup<T>[] }>>(url))
      .then((res) => res.data.data)
  );

  return { groups, isLoading, error, mutate };
}
