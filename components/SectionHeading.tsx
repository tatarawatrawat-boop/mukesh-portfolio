import Reveal from "./Reveal";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <Reveal
      className={`flex max-w-2xl flex-col ${alignment}`}
    >
      <span className="label-tag">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {label}
      </span>
      <h2 className="heading-lg mt-4 text-white">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
