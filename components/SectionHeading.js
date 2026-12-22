export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-widest ${
            light ? "text-secondary" : "text-primary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 ${
            light ? "text-neutral-content/70" : "text-base-content/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}