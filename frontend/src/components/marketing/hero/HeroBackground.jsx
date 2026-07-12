function HeroBackground() {
  return (
    <>
      {/* Main Background */}
      <div className="absolute inset-0 bg-[#06030D]" />

      {/* Pink Aurora */}
      <div className="absolute left-1/2 top-[-180px] h-[750px] w-[750px] -translate-x-1/2 rounded-full bg-pink-500/30 blur-[180px]" />

      {/* Purple Glow */}
      <div className="absolute -left-44 top-40 h-[550px] w-[550px] rounded-full bg-fuchsia-500/25 blur-[170px]" />

      {/* Rose Glow */}
      <div className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-rose-400/20 blur-[170px]" />

      {/* Small Highlight */}
      <div className="absolute left-1/2 top-52 h-56 w-56 -translate-x-1/2 rounded-full bg-pink-300/20 blur-[120px]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:70px_70px]" />
    </>
  );
}

export default HeroBackground;