"use client";
import Image from "next/image";
import { IoChevronBackOutline } from "react-icons/io5";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[520px] sm:h-[560px] md:h-[600px] lg:h-[650px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/herobg.jpg"
          alt="background"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-[#5B3424]/50" />
      <div
        className="
          relative z-10 
          max-w-[1300px] mx-auto h-full 
          flex flex-col-reverse md:flex-row 
          items-center justify-between 
          px-4 sm:px-6 lg:px-8 
          gap-6 sm:gap-8
        "
      >
        <div className="flex flex-col items-center order-3 md:order-1 mb-2 md:mb-0">
          <IoChevronBackOutline className="text-white text-2xl sm:text-3xl cursor-pointer mb-3 sm:mb-5" />

          <div className="flex flex-col gap-2 sm:gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex-1 max-w-xl text-white order-1 md:order-2 mb-4 md:mb-0 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Lorem Ipsum
          </h1>

          <p className="text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 opacity-90">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s
          </p>

          <button
            className="
              bg-white text-[#5B3424] 
              px-6 py-2 rounded-lg shadow-lg 
              font-medium cursor-pointer 
              hover:bg-amber-900 hover:text-white 
              transition 
              mx-auto md:mx-0
            "
          >
            Read More
          </button>
        </div>
        <div
          className="
            w-40 h-40 
            sm:w-56 sm:h-56 
            md:w-[280px] md:h-[280px] 
            lg:w-[320px] lg:h-[320px]
            bg-[#5B3424] 
            flex items-center justify-center 
            ml-0 md:ml-10 
            mb-4 md:mb-0 
            shadow-xl 
            order-2 md:order-3
          "
        >
          <Image
            src="/images/guy.png"
            alt="person"
            width={300}
            height={300}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
