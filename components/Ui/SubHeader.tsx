import Image from "next/image";

interface SubHeaderProps {
  title: string;
  bgImage?: string;
  align?: "center" | "start";
}

export function SubHeader({
  title,
  bgImage = "/accets/subheadingbg.png",
  align = "center",
}: SubHeaderProps) {
  return (
    <section className="w-full">
      <div
        className={`max-w-full flex items-center mx-auto px-4 sm:px-6 py-4 md:px-0
         ${align === "center" ? "justify-center" : "justify-start"}
        `}
      >
        <div className="max-w-fit">
          <div
            className={`relative flex justify-center items-center 
              `}
          >
            <div
              className={`absolute inset-0 flex justify-center items-center pointer-events-none z-0
                `}
            >
              <Image
                src={bgImage}
                width={200}
                height={200}
                alt="Background Shape"
                className="
                w-24 sm:w-28 md:w-32 lg:w-40 
                h-auto opacity-80
              "
                priority
              />
            </div>

            <h3
              className="
              text-lg sm:text-2xl md:text-3xl 
              text-gray-700 font-medium z-10 
              text-center
            "
            >
              {title}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
