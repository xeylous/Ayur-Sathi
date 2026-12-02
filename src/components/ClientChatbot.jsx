"use client";

import dynamic from "next/dynamic";

const ChatbotAssistant = dynamic(() => import("@/components/ChatbotAssistant"), {
  ssr: false,
});

export default function ClientChatbot() {
  return <ChatbotAssistant />;
}
