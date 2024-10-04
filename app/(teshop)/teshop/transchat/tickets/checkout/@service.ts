
// export all
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

export interface Order {
  out_trade_no: string;
  total_amount: string;
  subject: string;
};

export interface Plan {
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

export interface PurchasedTicket {
  id: number,
  label: string,
  name: string,
  expire: string,
  usage: {
    total: number,
    used: number,
  },
}

export interface PurchasedTicketDetail extends PurchasedTicket {
  detail: {
    id: number,
    bind_target: string, // user_id or group_id
    target_name: string,
    target_avatar: string,
    config: {
      enabled: boolean,
      targets: {
        source: string,
        target: string,
      }[]
    }
  }[]
}

export const ticketExpired = (ticket: PurchasedTicket) => {
  const expiredDate = new Date(ticket.expire);
  return expiredDate < new Date();
};

export const usePurchasedTickets = () => {
  const axios = useAxios();

  const {
    data: tickets,
    isLoading,
    error,
  } = useSWR(`/api/trade/tickets`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<PurchasedTicket[]>>(url))
      .then((res) => res.data.data)
  );

  return { tickets, isLoading, error };
};

export const usePurchasedTicketTargets = (ticketId: number) => {
  const axios = useAxios();

  const {
    data: ticket,
    isLoading,
    error,
    mutate,
  } = useSWR(`/api/trade/tickets/${ticketId}/detail`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<PurchasedTicketDetail>>(url))
      .then((res) => res.data.data)
  );

  return { ticket, isLoading, error, mutate };
};