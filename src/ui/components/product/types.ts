import React from "react";

export type PeriodLabel = "monthly" | "quarterly" | "annually";

export interface Period {
  key: PeriodLabel;
  display: string;
  discount?: React.ReactNode;
}

export interface Plan {
  label: string;
  name: string;
  description: string;
  // logo: string;
  free: boolean;
  monthly: {
    rmb: string;
    usd: string;
  },
  annually: {
    rmb: string;
    usd: string;
  },
  metadata: {
    has_ad: false,
    grade: number, // 翻译效果（星级）
    limit: {
      max_group: number,
      tts: boolean,
      tts_trans: boolean,
    }
  }
  // display: string;
  // monthly: string;
  // annually: string;
  // doller_monthly: string; // 美元月付，当用户选择美元支付时，显示此价格
  // doller_annually: string; // 美元年付
}

export interface ProductDetail {
  label: string;
  plans: Plan[];
  commission: number;
}


export interface BoundGroup<T> {
  id: number;
  name: string;
  avatar: string;
  related_ticket_id?: number;
  product: string;
  bind_target: string;
  config: T;
  metadata: {
    supported_languages: { [code: string]: string };
  };
};


export interface Product {
  id: string;
  name: string;
  description: string;
  periods: Period[];
  price_display: React.ReactNode;
  platforms: string[];
  actions: {
    buy: (product: Product, plans: Plan[]) => React.ReactNode;
    renew: (product: Product, ticket: Ticket, plans: Plan[]) => React.ReactNode;
    bind?: (product: Product, bind: TicketBind) => React.ReactNode;
    addition?: (product: Product, ticket: Ticket, onClick?: () => void, disabled?: boolean) => React.ReactNode;
  };
}

export interface LangTarget {
  source: string;
  target: string;
}

export interface TransChatBotConfig {
  plan: "normal" | "openai" | string;
  platform: "telegram" | string;
}

export interface TransChatBotBindConfig {
  enabled: boolean | false;
  targets: LangTarget[];
  bind_target_name?: string;
}


export interface Ticket {
  id: number;
  owner_uuid: string;
  goods_schema: string;
  trade_no: string;
  config: TransChatBotConfig | null;
  expire_time: number;
  create_time: number;
  binds: TicketBind[];
  plan: {
    label: string;
    limit: {
      max_group: number; // 最大绑定群数量
      monthly_max_unicode: number; // 最大消耗翻译字符数
    }
  };
  used: {
    used_type: string,
    used: number
  }
}

export interface TicketBind {
  ticket_id: number;
  bind_key: string;
  bind_target: string | null;
  config: TransChatBotBindConfig | null;
  created_at: number;
}