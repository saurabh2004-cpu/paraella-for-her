import Link from "next/link";

interface LinkBtnProps {
  text: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function LinkBtn({ text, href = "#", onClick }: LinkBtnProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="w-fit bg-[#E8F5DB] hover:bg-[#d3edc8] text-lg text-gray-900 font-medium px-10 py-2 rounded-full transition-colors cursor-pointer"
    >
      {text}
    </Link>
  );
}
