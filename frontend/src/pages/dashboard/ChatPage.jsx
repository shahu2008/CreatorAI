import { useState } from "react";

import api from "../../services/api";

import ChatWindow from "../../components/chat/ChatWindow";
import ChatInput from "../../components/chat/ChatInput";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSend(prompt) {
    const userMessage = {
      role: "user",
      message: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      setLoading(true);

      const response = await api.post("/ai/chat", {
        prompt,
      });

      const aiMessage = {
        role: "assistant",
        message: response.data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          message: "Something went wrong. Please try again.",
        },
      ]);

    } finally {
      setLoading(false);
    }
  }

  return (
  <DashboardLayout>

    <h1 className="mb-6 text-4xl font-bold text-white">
      AI Chat
    </h1>

    <ChatWindow messages={messages} />

    <ChatInput
      onSend={handleSend}
      loading={loading}
    />

  </DashboardLayout>
);
}

export default ChatPage;