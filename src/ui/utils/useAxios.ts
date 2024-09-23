import axios, { AxiosInstance, formToJSON } from "axios";
import { useTranslation } from "react-i18next";

import { useNotice } from "@/src/state/notice";
import { getSession } from "./supabase";
import { useRouter } from "next/navigation";

export type Result<T> = {
  data: T;
  code: "OK" | string;
  msg: string;
};

export function useAxios(): () => Promise<AxiosInstance> {
  const { t } = useTranslation();
  const { sendNotice } = useNotice();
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
        sendNotice({
          title: msg,
          status: "error",
        });
      } else if (error.response) {
        const response = error.response;
        const status = response.status;
        if ([401, 403].includes(status)) {
          console.error("Unauthorized");
          sendNotice({
            title: t("session.unauthorized"),
            status: "error",
          });
          router.push("/login");
        } else {
          sendNotice({
            title: response?.data?.msg || 'Unknow Error',
            status: "error",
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
    console.info("========++++")

    const session = await getSession();
    accessToken = session?.access_token ?? "";

    return instance;
  };
}
