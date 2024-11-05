import { Plus } from "lucide-react";
import { getBotName } from "./@utils";

export default function RelatedGroup() {
  return (
    <>
      <div className="fixed bottom-24 right-6">
        <button
          className="w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg flex items-center justify-center text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          onClick={() => {
            window.Telegram.WebApp.openTelegramLink(
              `https://t.me/${getBotName()}?startgroup`
            );
          }}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-4 text-center text-sm text-gray-400">
        <div>
          当前无任何群组，请先添加群组
          <br />
          点击「右下角+」添加群组
        </div>
      </div>
    </>
  );
}
