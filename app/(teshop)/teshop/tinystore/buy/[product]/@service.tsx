import { AxiosInstance } from "axios";
import { Result } from "@/src/ui/utils/useAxios";

export interface TinystoreRecipient {
  recipient: string;
  name: string;
  photo: string;
}

type SearchRecipientResponse = {
  found: TinystoreRecipient;
};

export const searchRecipient = (
  ax: AxiosInstance,
  query: string
): Promise<TinystoreRecipient> =>
  ax
    .post<Result<SearchRecipientResponse>>("/api/fragment/search_recipient", {
      query,
    })
    .then((res) => res.data.data.found);
