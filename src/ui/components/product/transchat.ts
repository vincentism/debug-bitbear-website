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