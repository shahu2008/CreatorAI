import { useNavigate } from "react-router-dom";
import {
  Bot,
  FileText,
  Mail,
  Camera,
  PlaySquare,
  Search,
  History,
  Sparkles,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

const tools = [
  {
    title: "AI Chat",
    description: "Chat with Gemini AI instantly.",
    icon: <Bot size={26} />,
    path: "/dashboard/chat",
  },
  {
    title: "Blog Writer",
    description: "Generate SEO optimized blogs.",
    icon: <FileText size={26} />,
    path: "/dashboard/blog",
  },
  {
    title: "Email Writer",
    description: "Write professional emails.",
    icon: <Mail size={26} />,
    path: "/dashboard/email",
  },
  {
    title: "Instagram",
    description: "Create captions & hashtags.",
    icon: <Camera size={26} />,
    path: "/dashboard/instagram",
  },
  {
    title: "YouTube",
    description: "Generate video scripts.",
    icon: <PlaySquare size={26} />,
    path: "/dashboard/youtube",
  },
  {
    title: "SEO Optimizer",
    description: "Improve rankings with AI.",
    icon: <Search size={26} />,
    path: "/dashboard/seo",
  },
];

function DashboardPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Welcome Banner */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-violet-600/30 to-cyan-500/20 p-8">
          <div className="flex items-center gap-3">
            <Sparkles className="text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">
              Welcome to CreatorAI
            </h1>
          </div>

          <p className="mt-4 max-w-2xl text-zinc-300">
            Your complete AI workspace for content creation,
            productivity and creativity.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6">
            <h2 className="text-3xl font-bold text-white">7</h2>
            <p className="mt-2 text-zinc-400">AI Tools</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6">
            <h2 className="text-3xl font-bold text-white">∞</h2>
            <p className="mt-2 text-zinc-400">Unlimited Creativity</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6">
            <h2 className="text-3xl font-bold text-white">Gemini</h2>
            <p className="mt-2 text-zinc-400">Powered by Google AI</p>
          </div>

        </div>

        {/* AI Tools */}
        <div>

          <h2 className="mb-6 text-2xl font-bold text-white">
            AI Tools
          </h2>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {tools.map((tool) => (
              <div
                key={tool.title}
                onClick={() => navigate(tool.path)}
                className="cursor-pointer rounded-2xl border border-white/10 bg-[#18181F] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500 hover:shadow-2xl hover:shadow-violet-500/20"
              >
                <div className="mb-4 text-cyan-400">
                  {tool.icon}
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {tool.title}
                </h3>

                <p className="mt-2 text-zinc-400">
                  {tool.description}
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6">

          <div className="mb-5 flex items-center gap-3">
            <History className="text-cyan-400" />
            <h2 className="text-2xl font-bold text-white">
              Recent Activity
            </h2>
          </div>

          <div className="space-y-3 text-zinc-300">
            <p>✅ AI Chat Generated</p>
            <p>✅ Blog Created</p>
            <p>✅ Email Generated</p>
            <p>✅ SEO Optimized</p>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default DashboardPage;