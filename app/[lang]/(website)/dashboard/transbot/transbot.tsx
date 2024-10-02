import React, { useEffect, useState } from "react";

import { useActiveTab } from "@/src/state/userTabs";
import { useTitle } from "@/src/ui/utils/head";
import i18n from "@/lib/i18n/i18n";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { getSession } from "@/src/ui/utils/supabase";
import { toast } from "@/src/ui/components/ui/use-toast";
import { useNotice } from "@/src/state/notice";

export default function Transbot() {
  useTitle(i18n.t("product.bot.translate.name"));
  const axios = useAxios();
  const [userId, setUserId] = useState<string | null>(null);

  const { sendNotice } = useNotice();
  useEffect(() => {
    getSession().then((session) => {
      setUserId(session.user.id);
    });
  }, []);

  const { setTab } = useActiveTab();
  setTab("bot");

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">TransBot 服务迁移通知</h1>
      <p className="mb-4">
        尊敬的用户，TransChat Bot 机器人已经完全迁移到 Telegram Mini APP！！！
      </p>
      <p className="mb-4">请按照以下步骤操作迁移：</p>
      <Card>
        <CardHeader>
          <CardDescription>
            <ol className="list-decimal list-inside mb-4">
              <li className="mb-2">
                打开我们的 TransChat 机器人:
                <a
                  className="text-blue-600"
                  href="https://t.me/TransChat_bot/profile"
                >
                  https://t.me/TransChat_bot
                </a>
              </li>
              <li className="mb-2">
                点击机器人名称查看机器人详情，点击「Open App」
              </li>
              <li className="mb-2">
                （或）发送 /start 命令，点击「Mini App」按钮
              </li>
              <li className="mb-2">
                进入Mini APP 点击底部「帮助」然后点击「迁移」
              </li>
              <li className="mb-2">
                输入迁移码：
                <span
                  className="cursor-pointer text-blue-600 hover:text-blue-800 p-1 border-blue-300"
                  onClick={() => {
                    navigator.clipboard.writeText(userId || "");
                    sendNotice({
                      status: "success",
                      title: "已复制",
                    });
                  }}
                >
                  {userId}
                </span>
                <span className="text-red-500">点击复制</span>
              </li>
              <li className="mb-2">点击提交即可完成迁移!!</li>
            </ol>

            <p className="mb-4 text-blue-700 font-bold">
              今后，您可以直接在 TranChat Mini APP中完成对群聊的管理 & 购买 &
              续费。
              <br></br>
              新的Mini APP 功能更强，套餐更丰富，管理更方便！套餐加量不加价！！
            </p>
            <p className="mb-4">
              我们为此给您带来的不便深表歉意。
              <br />
              新平台将为您提供更好的服务和更多的功能。
              <br />
              如果您在迁移过程中遇到任何问题，请随时联系我们的客户支持。
            </p>
            <hr></hr>
            <div className="mb-4"></div>
            <button
              onClick={() => (window.location.href = "/teshop/transchat")}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              <a href="https://t.me/TransChat_bot/profile">打开 TransChat</a>
            </button>
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
