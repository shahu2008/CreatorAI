import { useState } from "react";

function ChatInput({ onSend, loading }) {
  const [prompt, setPrompt] = useState("");

  function submit(e) {
    e.preventDefault();

    if (!prompt.trim()) return;

    onSend(prompt);

    setPrompt("");
  }

  return (
    <form
      onSubmit={submit}
      className="mt-6 flex gap-4"
    >
      <input
        value={prompt}
        onChange={(e) =>
          setPrompt(e.target.value)
        }
        placeholder="Ask CreatorAI anything..."
        className="flex-1 rounded-xl border border-white/10 bg-[#18181F] px-5 py-4 text-white outline-none"
      />

      <button
        disabled={loading}
        className="rounded-xl bg-violet-600 px-8 text-white hover:bg-violet-500 disabled:opacity-50"
      >
        {loading ? "..." : "Send"}
      </button>
    </form>
  );
}

export default ChatInput;