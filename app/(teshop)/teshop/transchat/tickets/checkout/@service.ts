
// export all
import { Plan } from "@/src/ui/components/payment/plan";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

export interface Order {
  out_trade_no: string;
  total_amount: string;
  subject: string;
};

export interface PurchasedTicket {
  id: number,
  label: string,
  name: string,
  expire: string,
  usage: {
    total: number,
    used: number,
    max_langs: number,
  },
  config: {
    plan: string,
    platform: string,
    settings: {
      context_perception?: boolean,
      thinking_mode?: boolean,
      bot_token?: string,
      translator?: {
        provider: string,
        config: {
          secret_key: string,
        }
      }
    } | null
  }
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

export const ticketOwnSettings = (plan: Plan) => {
  return plan.features.custom_bot || plan.features.custom_translator;
};

export const ticketExpired = (ticket: PurchasedTicket) => {
  const expiredDate = new Date(ticket.expire);
  return expiredDate < new Date();
};

export const useTickets = () => {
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

export const useTicketDetail = (ticketId: number) => {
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