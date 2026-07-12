function DashboardCard({
  title,
  description,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#18181F] p-6 transition hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/10">

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-zinc-400">
        {description}
      </p>

    </div>
  );
}

export default DashboardCard;