import axios, { AxiosInstance, formToJSON } from "axios";
import { useTranslation } from "react-i18next";

import { getSession } from "./supabase";
import { useRouter } from "next/navigation";
import { toast } from "../components/ui/use-toast";

export type Result<T> = {
  data: T;
  code: "OK" | string;
  msg: string;
};

export function useAxios(): () => Promise<AxiosInstance> {
  const { t } = useTranslation();
  const router = useRouter();
  var accessToken: string | null = null;

  const instance = axios.create({
    timeout: 60 * 1000,
    validateStatus: function (status) {
      return status >= 200 && status < 300; // 默认值
    },
  });

  instance.interceptors.request.use(
    function (config) {
      if (window.Telegram) {
        const app = window.Telegram.WebApp;
        config.headers["X-Telegram-Web-App-Hash"] = app.initDataUnsafe.hash;
      }
      config.headers["Authorization"] = `Bearer ${accessToken}`;
      config.headers["Content-Type"] = "application/json";
      return config;
    },
    function (error) {
      // 对请求错误做些什么
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (axios.isAxiosError(error)) {
        let msg = error.response?.data?.msg || error.message;
        toast({
          title: msg,
          variant: "error",
        });
      } else if (error.response) {
        const response = error.response;
        const status = response.status;
        if ([401, 403].includes(status)) {
          console.error("Unauthorized");
          toast({
            title: t("session.unauthorized"),
            variant: "error",
          });
          router.push("/login");
        } else {
          toast({
            title: response?.data?.msg || 'Unknow Error',
            variant: "error",
          });
        }
      }
      return Promise.reject(error);
    }
  );

  return async function () {
    if (window.Telegram) {
      const app = window.Telegram.WebApp;
      const user = app;
      if (user) {
        accessToken = app.initData
      }
      return instance;
    }

    const session = await getSession();
    accessToken = session?.access_token ?? "";

    return instance;
  };
}
