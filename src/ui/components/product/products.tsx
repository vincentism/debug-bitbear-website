import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import Link from "next/link";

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
];

type Props = {
  hideProducts?: string[];
};

export default function Products(props: Props) {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-bold mb-2">More bot products</h2>

      {products
        .filter((product) => !props.hideProducts?.includes(product.name))
        .map((product) => (
          <Card key={product.name} className="">
            <CardContent className="flex flex-col p-2">
              <div className="flex items-center">
                <Avatar className="h-14 w-14 mr-4">
                  <AvatarImage src={product.avatar} alt={product.name} />
                  <AvatarFallback>{product.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <Link
                    href={product.href}
                    className="text-lg font-medium hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-500">{product.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
    </div>
  );
}
