import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ToolPreviewCard({
  icon: Icon,
  title,
  description,
  preview,
  reverse = false,
}) {
  const navigate = useNavigate();

  function openTool() {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    switch (title) {
      case "AI Chat":
        navigate("/dashboard/chat");
        break;

      case "Blog Writer":
        navigate("/dashboard/blog");
        break;

      case "Email Writer":
        navigate("/dashboard/email");
        break;

      default:
        navigate("/dashboard");
    }
  }

  return (
    <div
      className={`grid items-center gap-16 py-20 ${
        reverse
          ? "lg:grid-cols-[1.1fr_0.9fr]"
          : "lg:grid-cols-[0.9fr_1.1fr]"
      }`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-pink-300">
          <Icon size={18} />
          <span className="text-sm font-medium">{title}</span>
        </div>

        <h3 className="mb-6 text-4xl font-bold text-white">
          {title}
        </h3>

        <p className="mb-8 max-w-xl text-lg leading-8 text-zinc-400">
          {description}
        </p>

        <button
          onClick={openTool}
          className="flex items-center gap-2 text-pink-300 transition hover:gap-3"
        >
          Explore Tool
          <ArrowRight size={18} />
        </button>
      </div>

      <div className={reverse ? "lg:order-1" : ""}>
        {preview}
      </div>
    </div>
  );
}

export default ToolPreviewCard;