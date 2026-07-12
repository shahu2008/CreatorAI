import { motion } from "framer-motion";
import {
  Bot,
  PenSquare,
  Mail,
  FileText,
  Video,
} from "lucide-react";

function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex items-center justify-center"
    >
      {/* Pink Glow Behind Dashboard */}
      <div className="absolute h-[650px] w-[650px] rounded-full bg-pink-500/20 blur-[160px]" />

      <div className="relative w-[620px] overflow-hidden rounded-[32px] border border-white/15 bg-white/5 backdrop-blur-3xl shadow-[0_30px_120px_rgba(255,79,163,0.35)]">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <h3 className="text-lg font-semibold text-white">
            CreatorAI Workspace
          </h3>

          <span className="rounded-full bg-pink-500/20 px-4 py-1 text-xs font-medium text-pink-300">
            Gemini
          </span>

        </div>

        <div className="grid grid-cols-[180px_1fr]">

          {/* Sidebar */}
          <div className="space-y-2 border-r border-white/10 bg-black/10 p-5">

            <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-white">
              <Bot size={18} />
              <span>AI Chat</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/5">
              <PenSquare size={18} />
              <span>Blog Writer</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/5">
              <Mail size={18} />
              <span>Email Writer</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/5">
              <Video size={18} />
              <span>YouTube Script</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/5">
              <FileText size={18} />
              <span>Resume AI</span>
            </div>

          </div>

          {/* Main Content */}
          <div className="space-y-5 p-6">

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">

              <p className="mb-2 text-sm text-zinc-400">
                Prompt
              </p>

              <p className="text-lg leading-8 text-white">
                Write an Instagram caption for a luxury skincare product launch.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

              <div className="mb-5 h-2 w-32 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />

              <div className="space-y-3">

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