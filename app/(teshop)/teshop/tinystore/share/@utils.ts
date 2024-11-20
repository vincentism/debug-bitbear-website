export type GroupConfig = {
  bind_target_avatar: string; // 群头像
  bind_target_name: string; // 群名
  enabled_everday_ad: boolean; // 是否开启每日广告
  enabled_order_notify: boolean; // 是否开启订单通知
};

export const getBotName = () => {
  return "TinyTelegramStoreBot";
};

export const productName = "TinyTelegramStore";

export type Balance = {
  available_amount: number;
};
