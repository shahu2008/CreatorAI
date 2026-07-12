import { Sparkles, Play, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../../ui/Button";
import Badge from "../../ui/Badge";

function HeroContent() {
  const navigate = useNavigate();

  function scrollToFeatures() {
    document
      .getElementById("features")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="space-y-10">
      <Badge>
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-pink-400" />
          <span>Powered by Gemini AI</span>
        </div>
      </Badge>

      <div className="space-y-6">
        <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">
          Build Smarter.
          <br />

          <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-transparent">
            Create Faster.
          </span>
        </h1>

        <p className="max-w-2xl text-xl leading-9 text-zinc-300">
          The complete AI workspace for chatting, writing blogs,
          generating professional emails, creating Instagram captions,
          YouTube scripts, SEO content and much more.
        </p>
      </div>

      <div className="flex flex-wrap gap-5">
        <Button onClick={() => navigate("/register")}>
          <div className="flex items-center gap-2">
            <Sparkles size={18} />
            <span>Get Started Free</span>
            <ArrowRight size={18} />
          </div>
        </Button>

        <Button
          variant="outline"
          onClick={scrollToFeatures}
        >
          <div className="flex items-center gap-2">
            <Play size={18} />
            <span>Explore Features</span>
          </div>
        </Button>
      </div>

      <div className="flex flex-wrap gap-8 pt-6 text-sm text-zinc-400">
        <div>
          <p className="text-3xl font-bold text-white">7+</p>
          <p>AI Tools</p>
        </div>

        <div>
          <p className="text-3xl font-bold text-white">Fast</p>
          <p>AI Responses</p>
        </div>

        <div>
          <p className="text-3xl font-bold text-white">Secure</p>
          <p>JWT Authentication</p>
        </div>
      </div>
    </div>
  );
}

export default HeroContent;