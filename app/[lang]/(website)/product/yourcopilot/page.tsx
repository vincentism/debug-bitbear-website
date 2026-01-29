import { Card, CardContent } from "@/src/ui/components/ui/card";
import {
  Bot,
  BookOpen,
  MessagesSquare,
  Sparkles,
  Users,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: {
    default: "YourCopilot | Telegram AI 客服机器人",
  },
  description:
    "YourCopilot 是运行在 Telegram 的 AI 客服机器人，支持知识库问答、群聊与业务消息自动回复，并可通过小程序管理与学习。",
};

export default function Page() {
  const features = [
    {
      icon: <Bot className="h-6 w-6" />,
      title: "Telegram 原生客服体验",
      description: "面向私聊、群聊与业务消息，自动完成客服应答。",
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "知识库驱动问答",
      description: "基于已学习内容进行检索与生成，快速给出准确回复。",
    },
    {
      icon: <MessagesSquare className="h-6 w-6" />,
      title: "多段消息理解",
      description: "自动拼接碎片化问题，提升多轮提问的命中率。",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "群聊触发回复",
      description: "@机器人或回复触发关键词即可自动应答。",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "学习需确认",
      description: "转发内容会先请求确认后入库，确保知识可信。",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Mini App 管理",
      description: "通过小程序完成知识库维护与服务设置。",
    },
  ];

  const steps = [
    {
      title: "连接 Telegram",
      description: "完成与 Telegram 的连接授权，开启业务消息支持。",
    },
    {
      title: "导入与学习",
      description: "转发常见问答或资料，确认后纳入知识库。",
    },
    {
      title: "自动应答",
      description: "私聊、群聊与业务会话触发后自动回复。",
    },
  ];

  const scenarios = [
    {
      title: "电商售后",
      description: "处理物流、退换、规格等高频问题。",
    },
    {
      title: "社区运营",
      description: "群聊内自动答疑，减少管理员负担。",
    },
    {
      title: "产品支持",
      description: "基于文档的即问即答，提升用户体验。",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden bg-gradient-to-b from-emerald-200/30 to-background pt-20 mt-10 pb-28 rounded-t-3xl">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">
              YourCopilot
            </p>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-emerald-700 to-emerald-400 bg-clip-text text-transparent">
              Telegram AI 客服机器人
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              将知识库与对话能力带入 Telegram，私聊与群聊都能自动响应。
            </p>
            <div className="pt-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  className="inline-flex items-center justify-center rounded-full text-lg font-medium bg-emerald-600 text-white hover:bg-emerald-500 h-14 px-8 shadow-lg hover:shadow-xl transition-all gap-2"
                  href="/teshop/yourcopilot"
                >
                  立即体验
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full text-lg font-medium border border-emerald-600 text-emerald-700 hover:bg-emerald-50 h-14 px-8 shadow-sm transition-all gap-2"
                  href="https://t.me/YourCopilotBot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  打开 Telegram Bot
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">
          核心能力，一次到位
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group hover:scale-105 transition-transform duration-300"
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl bg-gradient-to-br from-background to-emerald-50">
                <CardContent className="p-8">
                  <div className="mb-6 text-emerald-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-b from-background to-emerald-50 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            上手流程
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <Card
                key={step.title}
                className="border-none shadow-lg bg-card"
              >
                <CardContent className="p-8 text-center">
                  <div className="text-5xl font-bold text-emerald-600 mb-6">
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
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="text-center bg-gradient-to-r from-emerald-100 to-emerald-50 rounded-2xl p-12 shadow-lg">
          <h2 className="text-4xl font-bold mb-6">适用场景</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {scenarios.map((scenario) => (
              <div key={scenario.title} className="text-left">
                <h3 className="text-xl font-semibold mb-2">
                  {scenario.title}
                </h3>
                <p className="text-muted-foreground">
                  {scenario.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a
              className="inline-flex items-center justify-center rounded-full text-lg font-medium bg-emerald-600 text-white hover:bg-emerald-500 h-14 px-8 shadow-lg hover:shadow-xl transition-all gap-2"
              href="/teshop/yourcopilot"
            >
              打开 YourCopilot
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
