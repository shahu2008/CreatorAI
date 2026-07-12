import ChatMessage from "./ChatMessage";

function ChatWindow({ messages }) {
  return (
    <div className="flex-1 space-y-6 overflow-y-auto rounded-2xl border border-white/10 bg-[#111116] p-6">
      {messages.length === 0 ? (
        <div className="mt-24 text-center text-zinc-500">
          <h2 className="text-3xl font-bold text-white">
            Welcome to CreatorAI
          </h2>

          <p className="mt-3">
            Ask anything to start chatting.
          </p>
        </div>
      ) : (
        messages.map((msg, index) => (
          <ChatMessage
            key={index}
            role={msg.role}
            message={msg.message}
          />
        ))
      )}
    </div>
  );
}

export default ChatWindow;