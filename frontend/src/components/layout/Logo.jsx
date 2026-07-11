import { Sparkles } from "lucide-react";

function Logo() {
  return (
    <div className="flex items-center gap-2 cursor-pointer">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500">
        <Sparkles className="h-5 w-5 text-white" />
      </div>

      <div>
        <h1 className="text-xl font-bold text-white">
          Creator<span className="text-cyan-400">AI</span>
        </h1>
      </div>
    </div>
  );
}

export default Logo;