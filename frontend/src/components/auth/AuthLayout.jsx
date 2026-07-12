function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#09090B] flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl shadow-[0_20px_80px_rgba(255,0,120,0.2)]">

        <h1 className="text-4xl font-bold text-white">
          {title}
        </h1>

        <p className="mt-3 text-zinc-400">
          {subtitle}
        </p>

        <div className="mt-8">
          {children}
        </div>

      </div>
    </div>
  );
}

export default AuthLayout;