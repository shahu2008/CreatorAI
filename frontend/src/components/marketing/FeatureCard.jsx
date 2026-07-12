import { ArrowRight } from "lucide-react";

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-pink-500/40 hover:bg-white/8 hover:shadow-[0_20px_60px_rgba(255,79,163,0.18)]">

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/20">
        <Icon size={26} className="text-pink-300" />
      </div>

      <h3 className="mb-3 text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mb-6 text-sm leading-7 text-zinc-400">
        {description}
      </p>

      <div className="flex items-center gap-2 text-pink-300 transition group-hover:gap-3">
        <span className="text-sm font-medium">
          Learn More
        </span>

        <ArrowRight size={16} />
      </div>

    </div>
  );
}

export default FeatureCard;