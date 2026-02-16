
export function GetReferralId(): string | undefined {
  const from = window.Telegram.WebApp.initDataUnsafe.start_param;
  if (!from || !from.startsWith("fromgroup")) return undefined;

  const referralId = from.slice("fromgroup".length);
  if (!referralId) return undefined;

  return referralId;
}

export function IsGroup(): boolean {
  const chatType = window.Telegram.WebApp.initDataUnsafe.chat_type;
  const isGroup = ["group", "supergroup"].includes(chatType);
  return isGroup;
}
