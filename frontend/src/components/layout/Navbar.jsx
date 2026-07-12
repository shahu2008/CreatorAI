import { useNavigate } from "react-router-dom";
import Logo from "./Logo";

function Navbar() {
  const navigate = useNavigate();

  function scrollToSection(id) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-50 pt-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-6 py-4 backdrop-blur-2xl">

        <Logo />

        <nav className="hidden items-center gap-8 md:flex">

          <button
            onClick={() => scrollToSection("features")}
            className="text-zinc-300 transition hover:text-white"
          >
            Features
          </button>

          <button
            onClick={() => scrollToSection("tools")}
            className="text-zinc-300 transition hover:text-white"
          >
            AI Tools
          </button>

          <button
            onClick={() => scrollToSection("pricing")}
            className="text-zinc-300 transition hover:text-white"
          >
            Pricing
          </button>

        </nav>

        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/login")}
            className="text-zinc-300 transition hover:text-white"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="rounded-xl bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-500 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(168,85,247,0.5)]"
          >
            Get Started
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;