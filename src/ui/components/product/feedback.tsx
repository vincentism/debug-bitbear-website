import { AxiosInstance } from "axios";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { Button } from "@/src/ui/components/ui/button";
import { toast } from "@/src/ui/components/ui/use-toast";

const submitFeedback = (axios: Promise<AxiosInstance>, content: string) => {
  return axios.then((ax) =>
    ax.post<Result<any>>("/api/feedback/create", {
      content,
    })
  );
};

const Feedback = () => {
  const axios = useAxios();
  const [content, setContent] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = async () => {
    if (!content.trim()) return;

    try {
      setIsSubmitting(true);
      await submitFeedback(axios(), content);
      setContent("");
      setIsOpen(false);
      toast({
        title: t("feedback.success"),
        variant: "success",
        duration: 3000,
      });
    } catch (error) {
      console.error("提交反馈失败:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="space-y-2">
        <h2 className="text-lg font-bold mb-2">{t("feedback.title")}</h2>
        <p className="text-sm text-gray-500">{t("feedback.description")}</p>
      </div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger>
          <Button variant="outline">
            {t("feedback.submit")} {t("feedback.title")}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("feedback.title")}</DialogTitle>
            <DialogDescription>{t("feedback.description")}</DialogDescription>
          </DialogHeader>
          <div className="pb-0">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t("feedback.placeholder")}
              className="min-h-[120px]"
              maxLength={512}
              required
            />
          </div>
          <DialogFooter>
            <div className="flex justify-between gap-4">
              <div className="text-xs text-right mt-1 text-muted-foreground">
                {content.length}/512
              </div>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim() || isSubmitting}
              >
                {isSubmitting ? t("feedback.submitting") : t("feedback.submit")}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Feedback;
