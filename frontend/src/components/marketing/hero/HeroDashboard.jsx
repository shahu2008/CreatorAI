import { motion } from "framer-motion";
import {
  Bot,
  PenSquare,
  Mail,
  Video,
  Search,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const tools = [
  { icon: Bot, label: "AI Chat", active: true },
  { icon: PenSquare, label: "Blog Writer" },
  { icon: Mail, label: "Email Writer" },
  { icon: Video, label: "YouTube Script" },
  { icon: Search, label: "SEO Optimizer" },
  { icon: Lightbulb, label: "Content Ideas" },
];

function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 70 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex items-center justify-center"
    >
      <div className="absolute h-[700px] w-[700px] rounded-full bg-fuchsia-500/20 blur-[180px]" />

      <div className="relative w-[650px] overflow-hidden rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-3xl shadow-[0_40px_120px_rgba(168,85,247,0.35)]">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-7 py-5">

          <div>
            <h2 className="text-xl font-bold text-white">
              CreatorAI Workspace
            </h2>

            <p className="text-sm text-zinc-400">
              Your complete AI productivity suite
            </p>
          </div>

          <div className="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-4 py-2 text-xs font-semibold text-white">
            Gemini 2.5 Flash
          </div>

        </div>

        <div className="grid grid-cols-[190px_1fr]">

          {/* Sidebar */}

          <div className="space-y-2 border-r border-white/10 bg-black/10 p-5">

            {tools.map((tool) => {

              const Icon = tool.icon;

              return (
                <div
                  key={tool.label}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition ${
                    tool.active
                      ? "bg-violet-600 text-white"
                      : "text-zinc-300 hover:bg-white/5"
                  }`}
                >
                  <Icon size={18} />
                  <span>{tool.label}</span>
                </div>
              );

            })}

          </div>

          {/* Main */}

          <div className="space-y-5 p-6">

            <div className="grid grid-cols-3 gap-4">

              <div className="rounded-2xl bg-black/20 p-4">

                <TrendingUp className="mb-3 text-green-400" />

                <p className="text-2xl font-bold text-white">
                  128
                </p>

                <p className="text-xs text-zinc-400">
                  Generations
                </p>

              </div>

              <div className="rounded-2xl bg-black/20 p-4">

                <Sparkles className="mb-3 text-pink-400" />

                <p className="text-2xl font-bold text-white">
                  7
                </p>

                <p className="text-xs text-zinc-400">
                  AI Tools
                </p>

              </div>

              <div className="rounded-2xl bg-black/20 p-4">

                <Bot className="mb-3 text-cyan-400" />

                <p className="text-2xl font-bold text-white">
                  99%
                </p>

                <p className="text-xs text-zinc-400">
                  Accuracy
                </p>

              </div>

            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">

              <p className="mb-2 text-sm text-zinc-400">
                Latest Prompt
              </p>

              <p className="leading-8 text-white">
                Generate a professional internship email for Google.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

              <p className="mb-4 text-sm text-zinc-400">
                AI Response
              </p>

              <div className="space-y-3">

                <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />

                <div className="h-2 rounded-full bg-white/10" />

                <div className="h-2 w-5/6 rounded-full bg-white/10" />

                <div className="h-2 w-3/4 rounded-full bg-white/10" />

                <div className="h-2 w-2/3 rounded-full bg-white/10" />

              </div>

            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default HeroDashboard;