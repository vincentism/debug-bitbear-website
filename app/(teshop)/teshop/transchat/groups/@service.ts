
export const getBotName = () => {
  if (window.Telegram.WebApp.initDataUnsafe.user.username === "moli520") {
    return "transchatbot";
  }
  return "TransChat_bot";
};

