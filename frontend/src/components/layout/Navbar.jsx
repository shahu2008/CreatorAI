import Logo from "./Logo";

function Navbar() {
  return (
    <nav className="w-full border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Logo />

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-300 hover:text-white">
            Features
          </a>

          <a href="#" className="text-gray-300 hover:text-white">
            Pricing
          </a>

          <a href="#" className="text-gray-300 hover:text-white">
            About
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white">
            Login
          </button>

          <button className="rounded-xl bg-violet-600 px-5 py-2 font-medium text-white hover:bg-violet-500 transition">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;