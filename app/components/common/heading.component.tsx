export const Heading = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) => {
  return (
    <div className="text-center">
      <p className="section-label">{eyebrow}</p>
      <h2 className="section-title mt-1.5">{title}</h2>
      {subtitle && (
        <p className="mt-1.5 text-[15px] md:text-base">{subtitle}</p>
      )}
    </div>
  );
};
