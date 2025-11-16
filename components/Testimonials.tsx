"use client";
import Image from "next/image";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";

export default function Testimonials() {
  return (
    <section className="w-full bg-[#5B3424] py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-[1300px] mx-auto text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
          What our clients are saying
        </h2>

        <p className="text-xs sm:text-sm max-w-xl opacity-90 leading-relaxed mb-8 sm:mb-10">
          Our clients range from individual investors, to local, international
          as well as fortune 500 companies. Our clients range from individual
          investors, to local, international as well as fortune 500 companies.
        </p>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
          <div className="w-full max-w-[240px] sm:max-w-[280px] md:w-[300px] aspect-[1/1] bg-[#7d503f] relative mx-auto md:mx-0">
            <Image
              src="/images/guy.png"
              alt="client"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 300px"

            />
          </div>
          <div className="flex h-auto md:h-[245px] lg:h-[285px]  flex-col justify-between text-center md:text-left">
            <p className="text-sm sm:text-base leading-relaxed opacity-90 max-w-xl">
              "With the help of the hospitable staff of Al Safar and Partners I
              was able to get my work done without any hassle. The help I
              received helped me a great deal to overcome the issues that I
              faced. I was always updated about my case and my queries never
              went unanswered."
            </p>
            <div className="mt-4 md:mt-0">
              <span className="text-base sm:text-lg font-semibold">
                Mohammed Saif
              </span>
              <p className="text-[11px] sm:text-xs opacity-70">CEO/Company</p>
            </div>
          </div>
        </div>
        <div className="flex justify-center md:justify-end gap-4 mt-6 sm:mt-5">
          <button className="w-9 h-9 sm:w-10 sm:h-10 bg-white/30 rounded-full cursor-pointer flex items-center justify-center hover:bg-white/40 transition">
            <IoChevronBackOutline className="text-white text-lg sm:text-xl" />
          </button>

          <button className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-full cursor-pointer flex items-center justify-center hover:bg-gray-100 transition">
            <IoChevronForwardOutline className="text-[#5B3424] text-lg sm:text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
}
