import { AlertCircle } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Badge } from "@/src/ui/components/ui/badge";
import { useTranslation } from "react-i18next";

export default function PaymentsAlert() {
  const { t } = useTranslation();
  return (
    <>
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{t("transchat.plans.support_payment_methods")}</AlertTitle>
        <AlertDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">
              {t("transchat.plans.payment_methods.usdt")}
            </Badge>
            {/* <Badge variant="secondary">
              {t("transchat.plans.payment_methods.credit_card")}
            </Badge> */}
            <Badge variant="secondary">
              {t("transchat.plans.payment_methods.alipay")}
            </Badge>
            {/* <Badge variant="secondary">
              {t("transchat.plans.payment_methods.wechat")}
            </Badge> */}
          </div>
        </AlertDescription>
      </Alert>
    </>
  );
}
