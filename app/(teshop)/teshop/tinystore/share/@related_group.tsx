import { Plus } from "lucide-react";
import { getBotName, GroupConfig, productName } from "./@utils";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useBoundGroups } from "@/src/ui/components/product/helper";
import Loading from "./@loading";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings } from "./@settings";

export default function RelatedGroup() {
  const router = useRouter();
  const { toast } = useToast();

  const { groups, isLoading, error, mutate } =
    useBoundGroups<GroupConfig>(productName);
  if (isLoading || !groups) {
    return <Loading />;
  }

  return (
    <>
      <div className="fixed bottom-24 right-6">
        <button
          className="w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg flex items-center justify-center text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          onClick={() => {
            window.Telegram.WebApp.openTelegramLink(
              `https://t.me/${getBotName()}?startgroup`
            );
            toast({
              title: "提示",
              description: (
                <>
                  1. 如未弹出群组选择框，请手动添加机器人或手机端操作。
                  <br />
                  2. 如群中已存在该机器人，请将机器人从群中移除，并重新添加。
                </>
              ),
              duration: 5000,
              variant: "success",
            });
          }}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-4 text-center text-sm text-gray-400">
        {groups?.targets?.length === 0 && (
          <div>
            当前无任何群组，请先添加群组
            <br />
            点击「右下角+」添加群组
          </div>
        )}
      </div>

      {groups?.targets?.map((group) => (
        <Settings group={group} key={group.id} />
      ))}

      {/* 提示 */}
      {groups?.targets?.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          * 从群组中删除机器人，这里会同步移除
        </div>
      )}
    </>
  );
}
