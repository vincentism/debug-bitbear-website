
export function GetReferralId(): number | undefined {
  if (!IsGroup()) return undefined;

  const from = window.Telegram.WebApp.initDataUnsafe.start_param;
  if (!from) return undefined;

  const referralId = from.startsWith("fromgroup")
    ? Number(from.replace("fromgroup", ""))
    : undefined;

  return referralId;
}

export function IsGroup(): boolean {
  const chatType = window.Telegram.WebApp.initDataUnsafe.chat_type;
  const isGroup = ["group", "supergroup"].includes(chatType);
  return isGroup;
}
