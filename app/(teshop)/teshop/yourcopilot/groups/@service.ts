export interface YourCopilotGroupConfig {
  id: number;
  name: string;
  avatar: string;
  // config: {
  //   bind_target_avatar: string;
  //   bind_target_name: string;
  // }
}

export const getBotName = () => {
  return "YourCopilotBot";
};
