"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { featuredCollections } from "../data/featured.js";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    <section className="w-full h-[90vh] relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000, // 5s per slide
          disableOnInteraction: false,
        }}
        speed={1200}
        loop={true}
        className="w-full h-full"
      >
        {featuredCollections.map((item, index) => (
          <SwiperSlide key={item.id}>
            <div className="w-full h-[90vh] bg-gray-100 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 gap-10">
              {/* IMAGE LEFT */}
              <div className="flex-1 flex justify-center">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={600}
                  height={600}
                  priority={index === 0}
                  className="object-contain h-auto"
                />
              </div>

              {/* CONTENT RIGHT */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                  {item.name}
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8">
                  {item.description}
                </p>
                <Link
                  href={item.link}
                  className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <button className="custom-prev absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-black/50 text-white p-3 rounded-full hover:bg-black transition">
        <FaChevronLeft size={20} />
      </button>
      <button className="custom-next absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-black/50 text-white p-3 rounded-full hover:bg-black transition">
        <FaChevronRight size={20} />
      </button>
    </section>
  );
}
