import Image from "next/image";
import Link from "next/link";

export function NutritionIntro() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-0 bg-white">
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-8">
        <div className="space-y-6 lg:pr-16 lg:pl-28">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed">
            It's time to kick start a new lifestyle. Start eating, feeling &
            living better today. Build good habits with us in no time.
          </h3>

          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna velum
            aliquyam erat, sed diam voluptua. At vero eos et mea accusam et
            justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea
            takimata sanctus est lorem ipsum.
          </p>

          <Link
            href="#"
            className="inline-block bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-green-900 text-md font-medium transition-all"
          >
            Learn more
          </Link>
        </div>

        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px]">
          <Image
            src="/accets/diet1.png"
            alt="Nutrition Illustration"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
