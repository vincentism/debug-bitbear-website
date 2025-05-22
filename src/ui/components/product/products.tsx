import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const products = [
  {
    name: "TinyStore",
    href: "https://t.me/TinyTelegramStoreBot",
    description: "将您的账户升级成 Telegram Premium 会员",
    avatar: "/logos/bot_tinystore_avatar.jpg",
  },
  {
    name: "OpenGPT",
    href: "https://t.me/iask_chatgpt_bot",
    description: "你的私人 ChatGPT AI 助手，解答你的所有问题",
    avatar: "/logos/bot_opengpt_avatar.jpg",
  },
  {
    name: "TransChat",
    href: "https://t.me/transchat_bot",
    description: "群组翻译助手，支持数十种语言互译",
    avatar: "/logos/bot_transchat_avatar.webp",
  },
  {
    name: "PrintInfo",
    href: "https://t.me/WePrintInfoBot",
    description: "[小工具]获取您以及群聊的基本信息",
    avatar: "/logos/bot_printinfo_avatar.png",
  },
  // {
  //   name: "[App]万能计算器",
  //   href: "https://apps.apple.com/us/app/smart-scientific-calculator/id6448260851",
  //   description: "涵盖数学、科学、生活、编程、财务的万能计算器！",
  //   avatar: "/logos/app_smart_calculator_avatar.png",
  //   target: "_blank",
  // },
];

type Props = {
  hideProducts?: string[];
};

export default function Products(props: Props) {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div className="space-y-2">
      <h2 className="text-lg font-bold mb-2">{t("product.more_products")}</h2>

      {products
        .filter((product) => !props.hideProducts?.includes(product.name))
        .map((product) => (
          <Card
            key={product.name}
            className=" cursor-pointer"
            onClick={() => {
              // if (product?.target) {
              //   Telegram.WebApp.openLink(product.href);
              // } else {
              // }
              router.push(product.href);
            }}
          >
            <CardContent className="flex flex-col p-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Avatar className="h-14 w-14 mr-4">
                    <AvatarImage src={product.avatar} alt={product.name} />
                    <AvatarFallback>{product.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    {product.name}
                    <p className="text-sm text-gray-500">
                      {product.description}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        ))}
    </div>
  );
}
