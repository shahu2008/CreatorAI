import Badge from "./Badge";

function SectionTitle({
  badge,
  title,
  subtitle,
}) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      {badge && (
        <Badge className="mb-4">
          {badge}
        </Badge>
      )}

      <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="text-lg text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;