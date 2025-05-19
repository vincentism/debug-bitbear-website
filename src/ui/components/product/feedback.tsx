import { AxiosInstance } from "axios";
import { Result, useAxios } from "../../utils/useAxios";
import { useState } from "react";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

  const handleSubmit = async () => {
    await submitFeedback(axios(), content);
  };

  return (
    <>
      <div className="space-y-2 mb-2">
        <h2 className="text-lg font-bold mb-2">{t("feedback.title")}</h2>
      </div>
      <div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={handleSubmit}>{t("feedback.submit")}</button>
      </div>
    </>
  );
};

export default Feedback;
