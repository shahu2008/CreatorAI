import { Bot, PenSquare, Mail } from "lucide-react";

import Container from "../ui/Container";
import ToolPreviewCard from "./ToolPreviewCard";

function PreviewWindow({ title, prompt }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(255,79,163,0.18)]">

      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">

        <h4 className="font-semibold text-white">
          {title}
        </h4>

        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>

      </div>

      <div className="space-y-5 p-6">

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-zinc-400">Prompt</p>

          <p className="mt-3 text-white">
            {prompt}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

          <div className="mb-4 h-2 w-36 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />

          <div className="space-y-3">

            <div className="h-2 rounded-full bg-white/10" />

            <div className="h-2 w-5/6 rounded-full bg-white/10" />

            <div className="h-2 w-3/4 rounded-full bg-white/10" />

            <div className="h-2 w-2/3 rounded-full bg-white/10" />

          </div>

        </div>

      </div>

    </div>
  );
}

function AIToolsSection() {
  return (
    <section className="py-32">

      <Container>

        <div className="mb-24 text-center">

          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-pink-300">
            AI Workspace
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white">
            Built For Modern Creators
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Every tool you need to write, create and publish—
            all powered by Gemini AI.
          </p>

        </div>

        <ToolPreviewCard
          icon={Bot}
          title="AI Chat"
          description="Ask questions, brainstorm ideas and generate content instantly."
          preview={
            <PreviewWindow
              title="AI Chat"
              prompt="Explain Quantum Computing in simple words."
            />
          }
        />

        <ToolPreviewCard
          reverse
          icon={PenSquare}
          title="Blog Writer"
          description="Generate complete blog articles with AI in seconds."
          preview={
            <PreviewWindow
              title="Blog Writer"
              prompt="Write a blog on AI Trends in 2026."
            />
          }
        />

        <ToolPreviewCard
          icon={Mail}
          title="Email Writer"
          description="Write professional business emails with one prompt."
          preview={
            <PreviewWindow
              title="Email Writer"
              prompt="Write a follow-up email after a client meeting."
            />
          }
        />

      </Container>

    </section>
  );
}

export default AIToolsSection;