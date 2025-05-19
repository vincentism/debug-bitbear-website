import { AxiosInstance } from "axios";
import { Result } from "../../utils/useAxios";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const submitFeedback = (axios: AxiosInstance, content: string) => {
  return axios.post<Result<any>>("/api/feedback/create", {
    content,
  });
};

export const Feedback = () => {
  const [content, setContent] = useState("");
  const { t } = useTranslation();

  return (
    <>
      <div className="space-y-2">
        <h2 className="text-lg font-bold mb-2">{t("feedback.title")}</h2>
      </div>
      <div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={() => submitFeedback(content)}>
          {t("feedback.submit")}
        </button>
      </div>
    </>
  );
};
