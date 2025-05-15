import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/src/ui/components/ui/drawer";
import { Button } from "@/src/ui/components/ui/button";
import { PlusButton } from "../libraries/Button";
import { Input } from "@/src/ui/components/ui/input";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { useState, useRef, useEffect, useCallback } from "react";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { KnowledgeItem, KnowledgeDetail } from "./types";
import useSWR from "swr";

type AddOrUpdateKnowledgeProps = {
  knowledge?: KnowledgeItem;
  onSuccess?: (data: AddOrUpdateKnowledgeResponse) => void;
  onClose?: () => void;
  initialOpen?: boolean;
};

type AddOrUpdateKnowledgeResponse = {
  id: number;
};

export function AddOrUpdateKnowledge(props: AddOrUpdateKnowledgeProps) {
  const axios = useAxios();
  const { toast } = useToast();
  const { t } = useTranslation();

  const isUpdate = !!props.knowledge;
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(!!props.initialOpen);

  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (props.knowledge) {
      setSummary(props.knowledge.summary);
      // setDescription("");
    } else {
      setSummary("");
      setDescription("");
    }
  }, [props.knowledge]);

  const knowledgeDetailKey = props.knowledge
    ? `/api/rag/${props.knowledge.id}/detail`
    : null;

  const fetcher = useCallback(
    (url: string) =>
      axios().then((ax) =>
        ax.get<Result<KnowledgeDetail>>(url).then((res) => res.data.data)
      ),
    [axios]
  );

  const { data: knowledgeDetail, error: fetchError } = useSWR<KnowledgeDetail>(
    knowledgeDetailKey,
    fetcher
  );

  useEffect(() => {
    if (knowledgeDetail) {
      console.log(
        "knowledgeDetail",
        knowledgeDetail,
        knowledgeDetail.summary,
        knowledgeDetail.params?.content
      );
      setSummary(knowledgeDetail.summary);
      setDescription(knowledgeDetail.params?.content || "");
      if (isUpdate) {
        setOpen(true);
      }
    }
  }, [knowledgeDetail, isUpdate]);

  useEffect(() => {
    if (fetchError) {
      toast({
        title: "Error fetching knowledge details",
        description: fetchError.message,
        variant: "destructive",
      });
    }
  }, [fetchError, toast]);

  const handleSubmit = () => {
    axios()
      .then((ax) =>
        ax.post<AddOrUpdateKnowledgeResponse>(`/api/rag/add_or_update`, {
          id: props.knowledge?.id,
          source_type: "text",
          summary: summary,
          content: description,
        })
      )
      .then((res) => {
        setOpen(false);
        toast({
          description: t("yourcopilot.add_or_update_success"),
          variant: "success",
        });
        props.onSuccess?.(res.data);
        return res.data;
      });
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      if (props.onClose) {
        props.onClose();
      }
      if (isUpdate) {
        setSummary("");
        setDescription("");
      }
    }
  };

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerTrigger asChild>
        <PlusButton onClick={() => setOpen(true)} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>
            {isUpdate ? t("confirm.update") : t("confirm.add")}{" "}
            {t("yourcopilot.knowledge.title")}
          </DrawerTitle>
          <DrawerDescription>
            <div className="grid gap-4 py-2">
              <div className="grid grid-cols-4 items-center gap-4">
                <Input
                  id="summary"
                  className="col-span-4"
                  placeholder={t("yourcopilot.knowledge.summary_placeholder")}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Textarea
                  id="description"
                  className="col-span-4"
                  placeholder={t("yourcopilot.knowledge.content_placeholder")}
                  rows={10}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <div className="flex justify-between space-x-2">
            <DrawerClose asChild>
              <Button variant="outline" ref={cancelRef}>
                {t("confirm.cancel")}
              </Button>
            </DrawerClose>
            <Button onClick={handleSubmit}>{t("confirm.submit")}</Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
