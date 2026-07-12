import { useState } from "react";

function ToolInput({
  label,
  placeholder,
  buttonText,
  onSubmit,
  loading,
}) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!value.trim()) return;

    onSubmit(value);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-300">
          {label}
        </label>

        <textarea
          rows={6}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-[#18181F] p-4 text-white outline-none"
        />
      </div>

      <button
        disabled={loading}
        className="rounded-xl bg-violet-600 px-8 py-3 text-white hover:bg-violet-500 disabled:opacity-50"
      >
        {loading ? "Generating..." : buttonText}
      </button>
    </form>
  );
}

export default ToolInput;