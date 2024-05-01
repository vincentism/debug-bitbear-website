import { useCallback, useEffect, useId, useRef, useState } from "react";
import useSWR from "swr";

export type JSONValue =
  | null
  | string
  | number
  | boolean
  | { [x: string]: JSONValue }
  | Array<JSONValue>;

export type RequestOptions = {
  headers?: Record<string, string> | Headers;
  body?: object;
};

export type ChatRequest = {
  messages: Message[];
  // options?: RequestOptions;
};

export interface Message {
  id?: string;
  created?: Date;
  content: string;
  role: 'system' | 'user' | 'assistant' | 'function' | 'data' | 'tool';
  name?: string;
  data?: JSONValue;
}

interface Props {
  api: string;
  id?: string;
  messages: Message[];
  initialMessages: Message[]; // 初始化的消息
  initialInput: '';
  onError?: (error: Error) => void, // 错误时的回调
  onFinish?: (message: Message) => void, // 完成时的回调
  onResponse?: (response: Response) => void | Promise<void>, // 收到响应时的回调
}

export default function useChat(props: Props) {
  const hookId = useId();
  const idKey = props.id ?? hookId;
  const chatKey = [props.api, idKey];

  const [initialMessagesFallback] = useState([]);

  const { data: messages, mutate: setError, isLoading, error } = useSWR<Message[]>(chatKey, null,
    { fallbackData: props.initialMessages ?? initialMessagesFallback },);

  // Keep the latest messages in a ref.
  const messagesRef = useRef<Message[]>(messages || []);
  useEffect(() => {
    messagesRef.current = messages || [];
  }, [messages]);

  // Abort controller to cancel the current API call.
  const abortControllerRef = useRef<AbortController | null>(null);

  const triggerRequest = useCallback(
    async (chatRequest: ChatRequest) => {
      try {
        // mutateLoading(true);
        setError(undefined);

        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        // await processChatStream({
        //   getStreamedResponse: () =>
        //     getStreamedResponse(
        //       chatRequest,
        //       mutateStreamData,
        //       messagesRef,
        //       abortControllerRef,
        //     ),
        //   updateChatRequest: chatRequestParam => {
        //     chatRequest = chatRequestParam;
        //   },
        //   getCurrentMessages: () => messagesRef.current,
        // });

        chatRequest

        abortControllerRef.current = null;
      } catch (err) {
        // Ignore abort errors as they are expected.
        if ((err as any).name === 'AbortError') {
          abortControllerRef.current = null;
          return null;
        }

        if (props.onError && err instanceof Error) {
          props.onError(err);
        }

        setError(err);
      } finally {
        // mutateLoading(false);
      }
    },
    [
      setError,
      messagesRef,
      abortControllerRef,
    ],
  );

  const append = useCallback(async (message: Message) => {
    if (!message.id) {
      message.id = useId();
    }

    const chatRequest: ChatRequest = {
      messages: messagesRef.current.concat(message as Message),
    };

    return triggerRequest(chatRequest);
  }, [triggerRequest, useId]);

  // Input state and handlers.
  const [input, setInput] = useState(props.initialInput);

  const stop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);


  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>, metadata?: Object,) => {
    // if (metadata) {
    //   extraMetadataRef.current = {
    //     ...extraMetadataRef.current,
    //     ...metadata,
    //   };
    // }

    e.preventDefault();
    if (!input) return;

    append(
      {
        content: input,
        role: 'user',
        created: new Date(),
      }
    );
    setInput('');
  }, [input, append]);

  return {
    messages,
    isLoading,
    error,
    handleSubmit,
    // handleInputChange,
    stop,
    input,
    setInput,
  };
}
