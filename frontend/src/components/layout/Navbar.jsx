import Logo from "./Logo";

function Navbar() {
  return (
    <header className="pt-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">

        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-zinc-300 transition hover:text-white">
            Features
          </a>

          <a href="#" className="text-zinc-300 transition hover:text-white">
            Pricing
          </a>

          <a href="#" className="text-zinc-300 transition hover:text-white">
            About
          </a>
        </div>

        <div className="flex items-center gap-4">

          <button className="text-zinc-300 transition hover:text-white">
            Login
          </button>

          <button className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-105">
            Get Started
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;