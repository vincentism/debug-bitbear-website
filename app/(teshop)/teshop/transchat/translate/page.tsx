import { Button } from "@/src/ui/components/ui/button";

import { Textarea } from "@/src/ui//components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui//components/ui/select";
import { Card, CardContent } from "@/src/ui//components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui//components/ui/tabs";

export default function TranslatePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">翻译</h1>

      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between mb-4">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择源语言" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zh">中文</SelectItem>
                <SelectItem value="en">英语</SelectItem>
                <SelectItem value="ja">日语</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 7h6"></path>
                <path d="M21 17h-6"></path>
                <path d="m16 3-3 3 3 3"></path>
                <path d="m8 21 3-3-3-3"></path>
              </svg>
            </Button>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择目标语言" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zh">中文</SelectItem>
                <SelectItem value="en">英语</SelectItem>
                <SelectItem value="ja">日语</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Textarea placeholder="输入要翻译的文本" className="mb-4" />
          <Textarea placeholder="翻译结果" readOnly className="mb-4" />
          <div className="flex justify-end">
            <Button>翻译</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
