import { Card, CardContent } from "@/src/ui/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/ui/components/ui/carousel";
import {
  MessageCircle,
  Globe,
  Brain,
  Zap,
  Settings,
  Clock,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: {
    default: "Translate group chats in Telegram | TransChat Bot",
  },
  description:
    "TransChat Bot is a Telegram bot that provides real-time translation of group chats. It supports multiple languages and can be easily customized to suit your needs.",
};

export default function Page() {
  const features = [
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "实时翻译群聊消息",
      description: "即时翻译所有群聊消息，无缝沟通",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "支持多种语言",
      description: "覆盖全球主要语言，满足多语言交流需求",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "智能语言检测",
      description: "自动识别源语言，无需手动设置",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "高效准确的翻译",
      description: "采用先进AI技术，确保翻译准确性",
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "简单易用的设置",
      description: "一键配置，快速上手",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Mini APP",
      description: "采用MiniAPP管理，方便快捷",
    },
  ];

  const steps = [
    {
      title: "添加机器人",
      description: "点击下方按钮将 TransChat 添加到您的 Telegram 群聊",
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
    <div className="min-h-screen">
      {/* Hero Section with gradient background */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-20 mt-10 pb-32 rounded-t-3xl">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              TransChat 翻译机器人
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              打破语言障碍，让群聊更顺畅。TransChat 为您的 Telegram
              群组提供实时翻译服务。
            </p>
            <div className="pt-8">
              <a
                className="inline-flex items-center justify-center rounded-full text-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 shadow-lg hover:shadow-xl transition-all gap-2"
                href="https://t.me/transchat_bot"
                target="_blank"
                rel="noopener noreferrer"
              >
                立即添加到 Telegram
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">
          强大功能，简单使用
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group hover:scale-105 transition-transform duration-300"
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl bg-gradient-to-br from-background to-primary/5">
                <CardContent className="p-8">
                  <div className="mb-6 text-primary">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-gradient-to-b from-background to-primary/5 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">使用步骤</h2>
          <Carousel className="w-full max-w-lg mx-auto">
            <CarouselContent>
              {steps.map((step, index) => (
                <CarouselItem key={index}>
                  <Card className="border-none shadow-lg bg-card">
                    <CardContent className="p-8 text-center">
                      <div className="text-6xl font-bold text-primary mb-6">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-semibold mb-4">
                        {step.title}
                      </h3>
                      <p className="text-lg text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-24">
        <div className="text-center bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-12 shadow-lg">
          <h2 className="text-4xl font-bold mb-6">准备好开始使用了吗？</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            只需点击一下，即可为您的群组启用实时翻译功能
          </p>
          <a
            className="inline-flex items-center justify-center rounded-full text-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 shadow-lg hover:shadow-xl transition-all gap-2"
            href="https://t.me/transchat_bot"
            target="_blank"
            rel="noopener noreferrer"
          >
            免费添加到群组
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
