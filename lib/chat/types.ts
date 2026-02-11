export type ChatRole = "system" | "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
  createdAt: string;
};

export type ChatReply = {
  text: string;
  handoffToHuman: boolean;
  askLeadForm: boolean;
};
