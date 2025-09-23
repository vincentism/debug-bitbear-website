import { Button } from "@/src/ui/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Input } from "@/src/ui/components/ui/input";
import { toast } from "@/src/ui/components/ui/use-toast";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useState } from "react";

interface MigrateProps {
  children: React.ReactNode;
}

export default function Migrate(props: MigrateProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const axios = useAxios();
  const [code, setCode] = useState("");

  const handleSubmit = () => {
    if (code == "") {
      toast({
        title: "请输入迁移码",
        variant: "destructive",
      });
      return;
    }

    axios()
      .then((ax) => ax.post(`/api/ppf/migrate202410`, { code: code }))
      .then((res) => {
        if (res.status == 200) {
          toast({
            title: "迁移成功",
          });
          setDialogOpen(false);
          return;
        }
      });
  };

  return (
    <div>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger asChild>{props.children}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>输入「迁移码」</DialogTitle>
            <DialogDescription>
              请在下面的输入框中输入迁移码,点击确认后等待数秒即可完成。
              <br />
              迁移码请从 https://www.bitbear.net 后台获取。
            </DialogDescription>
          </DialogHeader>
          <Input
            placeholder="请输入迁移码..."
            required
            onChange={(e) => setCode(e.target.value.trim())}
          />
          <DialogFooter>
            <Button onClick={handleSubmit}>提交</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
