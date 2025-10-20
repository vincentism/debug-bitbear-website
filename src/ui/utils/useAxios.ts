"use client";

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

const cookieName = 'webapp_user_data';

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
        const initData = window.Telegram.WebApp.initData;
        setWebappUserCookie(initData);
        // 设置未成功
        const noneCoookie = document.cookie.indexOf(cookieName) == -1
        if (noneCoookie) {
          config.headers["Authorization"] = `Bearer ${initData}`;
        }
      }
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
      if (error.response) {
        const response = error.response;
        const status = response.status;
        if ([401].includes(status)) {
          console.error("Unauthorized");
          toast({
            title: t("session.unauthorized"),
            variant: "destructive",
          });
          // router.push("/login");
        } else {
          toast({
            title: response?.data?.msg || 'Unknow Error',
            variant: "destructive",
          });
        }
      }
      return Promise.reject(error);
    }
  );

  return async function () {
    if (window?.Telegram) {
      const app = window.Telegram.WebApp;
      if (app.initData) {
        setWebappUserCookie(app.initData)
      }
      return instance;
    } else {
      const params = urlParseHashParams(window.location.hash);
      if (params['tgWebAppData']) {
        setWebappUserCookie(params['tgWebAppData'])
        return instance
      }
    }

    const session = await getSession();
    accessToken = session?.access_token ?? "";

    return instance;
  };
}

function setWebappUserCookie(cookie: string) {
  if (cookie.trim().length == 0) {
    return
  }
  document.cookie = `${cookieName}=${cookie};path=/;max-age=86400`;
}

function urlParseHashParams(locationHash: string): Record<string, string> {
  locationHash = locationHash.replace(/^#/, '');
  const params: Record<string, string> = {};
  if (!locationHash.length) {
    return params;
  }
  if (locationHash.indexOf('=') < 0 && locationHash.indexOf('?') < 0) {
    params._path = urlSafeDecode(locationHash);
    return params;
  }
  var qIndex = locationHash.indexOf('?');
  if (qIndex >= 0) {
    var pathParam = locationHash.substr(0, qIndex);
    params._path = urlSafeDecode(pathParam);
    locationHash = locationHash.substr(qIndex + 1);
  }
  var query_params = urlParseQueryString(locationHash);
  for (var k in query_params) {
    params[k] = query_params[k];
  }
  return params;
}

function urlParseQueryString(queryString: string) {
  var params = {};
  if (!queryString.length) {
    return params;
  }
  var queryStringParams = queryString.split('&');
  var i, param, paramName, paramValue;
  for (i = 0; i < queryStringParams.length; i++) {
    param = queryStringParams[i].split('=');
    paramName = urlSafeDecode(param[0]);
    paramValue = param[1] == null ? null : urlSafeDecode(param[1]);
    params[paramName] = paramValue;
  }
  return params;
}

function urlSafeDecode(urlencoded: string) {
  try {
    urlencoded = urlencoded.replace(/\+/g, '%20');
    return decodeURIComponent(urlencoded);
  } catch (e) {
    return urlencoded;
  }
}
