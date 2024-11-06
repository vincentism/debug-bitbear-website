import { AlertCircle } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Badge } from "@/src/ui/components/ui/badge";

export default function PaymentsAlert() {
  return (
    <>
      <Alert className=" border-blue-400 ">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>可使用的支付方式</AlertTitle>
        <AlertDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">USDT</Badge>
            <Badge variant="secondary">信用卡</Badge>
            <Badge variant="secondary">支付宝</Badge>
            <Badge variant="secondary">微信支付</Badge>
          </div>
        </AlertDescription>
      </Alert>
    </>
  );
}
