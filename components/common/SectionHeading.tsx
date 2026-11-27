import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center rounded-full border border-[#CAF0F8] bg-[#E0F7FC] px-3 py-1 text-xs font-semibold tracking-wide text-[#001d3d] uppercase">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#001d3d] sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#667085]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
