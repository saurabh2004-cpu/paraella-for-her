import Link from "next/link";

interface LinkBtnProps {
  text: string;
  href?: string;
}

export function LinkBtn({ text, href = "#" }: LinkBtnProps) {
  return (
    <Link
      href={href}
      className="bg-[#E8F5DB] hover:bg-[#d3edc8] text-lg text-gray-900 font-medium px-8 py-2 rounded-full transition-colors cursor-pointer"
    >
      {text}
    </Link>
  );
}
