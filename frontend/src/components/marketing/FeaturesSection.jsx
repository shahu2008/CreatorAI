import {
  Bot,
  PenSquare,
  Mail,
  Video,
  FileText,
  Search,
  Camera,
  Lightbulb,
} from "lucide-react";
import Container from "../ui/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Bot,
    title: "AI Chat",
    description:
      "Chat with Gemini AI for instant answers, brainstorming and problem solving.",
  },
  {
    icon: PenSquare,
    title: "Blog Writer",
    description:
      "Generate SEO-friendly blog posts in seconds with beautiful formatting.",
  },
  {
  icon: Camera,
  title: "Instagram Captions",
  description:
    "Create engaging captions, hashtags and social content effortlessly.",
},
  {
    icon: Video,
    title: "YouTube Scripts",
    description:
      "Generate complete YouTube scripts with hooks, structure and CTAs.",
  },
  {
    icon: Mail,
    title: "Email Writer",
    description:
      "Write professional emails for clients, business and marketing campaigns.",
  },
  {
    icon: Search,
    title: "SEO Optimizer",
    description:
      "Improve rankings with AI-powered SEO suggestions and keyword optimization.",
  },
  {
    icon: FileText,
    title: "Resume Analyzer",
    description:
      "Analyze resumes and receive professional feedback instantly.",
  },
  {
    icon: Lightbulb,
    title: "Content Ideas",
    description:
      "Generate unlimited content ideas for blogs, reels, YouTube and more.",
  },
];

function FeaturesSection() {
  return (
    <section className="relative py-32">

      <Container>

        <div className="mx-auto mb-20 max-w-3xl text-center">

          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm text-pink-300">
            Features
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white">
            Everything You Need
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            One workspace. Multiple AI tools.
            Everything designed to help creators work faster.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}

export default FeaturesSection;