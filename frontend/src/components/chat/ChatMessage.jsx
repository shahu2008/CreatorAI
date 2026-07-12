function ChatMessage({ role, message }) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 ${
          isUser
            ? "bg-violet-600 text-white"
            : "bg-[#18181F] text-zinc-200 border border-white/10"
        }`}
      >
        <p className="whitespace-pre-wrap leading-7">
          {message}
        </p>
      </div>
    </div>
  );
}

export default ChatMessage;