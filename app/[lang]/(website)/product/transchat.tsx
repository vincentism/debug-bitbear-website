import { Button } from "@/src/ui/components/ui/button";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/ui/components/ui/carousel";
import { Check } from "lucide-react";

export default function TransChat() {
  const features = [
    "实时翻译群聊消息",
    "支持多种语言",
    "智能语言检测",
    "高效准确的翻译",
    "简单易用的设置",
    "24/7 在线服务",
  ];

  const steps = [
    {
      title: "添加机器人",
      description: "点击下方按钮将 TransChat 添加到您的 Telegram",
    },
    {
      title: "邀请到群组",
      description: "将机器人添加到您想要翻译消息的群组中",
    },
    {
      title: "开始使用",
      description: "机器人会自动检测并翻译群组中的消息",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight">TransChat 翻译机器人</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          打破语言障碍，让群聊更顺畅。TransChat 为您的 Telegram 群组提供实时翻译服务。
        </p>
        <Button
          size="lg"
          className="mt-6"
          onClick={() => window.open("https://telegram.me/your_bot_link", "_blank")}
        >
          立即添加到 Telegram
        </Button>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="bg-card">
            <CardContent className="p-6 flex items-start space-x-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="h-4 w-4 text-primary" />
              </div>
              <p className="text-lg">{feature}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* How it works */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">使用步骤</h2>
        <Carousel className="w-full max-w-xs mx-auto">
          <CarouselContent>
            {steps.map((step, index) => (
              <CarouselItem key={index}>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-primary mb-4">{index + 1}</div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 bg-accent rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">准备好开始使用了吗？</h2>
        <p className="text-muted-foreground mb-6">
          只需点击一下，即可为您的群组启用实时翻译功能
        </p>
        <Button
          size="lg"
          onClick={() => window.open("https://telegram.me/your_bot_link", "_blank")}
        >
          免费添加到群组
        </Button>
      </div>
    </div>
  );
}
