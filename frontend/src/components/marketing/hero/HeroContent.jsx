import { Sparkles, Play, ArrowRight } from "lucide-react";
import Button from "../../ui/Button";
import Badge from "../../ui/Badge";
function HeroContent() {
  return (
    <div className="space-y-8">

      <Badge>
       <div className="flex items-center gap-2">
  <Sparkles size={16} className="text-pink-400" />
  <span>Powered by Gemini AI</span>
</div>
      </Badge>

      <div className="space-y-4">

        <h1 className="text-6xl font-black leading-tight text-white">

          One AI Workspace.

          <span className="block bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
            Infinite Creativity.
          </span>

        </h1>

        <p className="max-w-xl text-lg leading-8 text-zinc-300">

          Generate blogs, emails, captions,
          YouTube scripts, resumes and AI chats
          from one beautiful workspace.

        </p>

      </div>

      <div className="flex gap-4">

        <Button>
          <div className="flex items-center gap-2">
  <Sparkles size={18} />
  <span>Start Free</span>
  <ArrowRight size={18} />
</div>
        </Button>

        <Button variant="outline">
         <div className="flex items-center gap-2">
  <Play size={18} />
  <span>Watch Demo</span>
</div>
        </Button>

      </div>

    </div>
  );
}

export default HeroContent;