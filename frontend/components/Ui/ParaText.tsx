interface ParaTextProps {
  text: string;
  align?: "left" | "center" | "justify";
}

export function ParaText({ text, align = "left" }: ParaTextProps) {
  const alignClass =
    align === "center"
      ? "text-center"
      : align === "justify"
      ? "text-justify"
      : "text-left";

  return (
    <p
      className={`text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed ${alignClass}`}
    >
      {text}
    </p>
  );
}
