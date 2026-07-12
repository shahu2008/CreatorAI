function ToolOutput({ title, result }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6">
      <h2 className="mb-4 text-2xl font-bold text-white">
        {title}
      </h2>

      <div className="whitespace-pre-wrap leading-8 text-zinc-300">
        {result || "Your AI generated content will appear here."}
      </div>
    </div>
  );
}

export default ToolOutput;