"use client";

import {
  RxCode,
  RxComponent2,
  RxDashboard,
  RxDesktop,
  RxLightningBolt,
  RxLink2,
  RxArrowTopRight,
} from "react-icons/rx";
import type { IconType } from "react-icons";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData: {
  Icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    Icon: RxCode,
    title: "Frontend Development",
    description:
      "Building modern, responsive, and scalable web applications using React, Next.js, TypeScript, and modern frontend technologies.",
  },
  {
    Icon: RxComponent2,
    title: "UI Implementation",
    description:
      "Turning designs and concepts into clean, interactive, and pixel-accurate interfaces with a strong focus on user experience.",
  },
  {
    Icon: RxDashboard,
    title: "Web App Development",
    description:
      "Developing functional business applications such as dashboards, rostering systems, POS platforms, admin panels, and internal tools.",
  },
  {
    Icon: RxLink2,
    title: "API Integration",
    description:
      "Integrating REST APIs, authentication, real-time features, and external services into seamless frontend experiences.",
  },
  {
    Icon: RxLightningBolt,
    title: "Performance Optimization",
    description:
      "Improving application speed, responsiveness, maintainability, and overall frontend performance.",
  },
  {
    Icon: RxDesktop,
    title: "Responsive Development",
    description:
      "Creating interfaces that work smoothly across desktop, tablet, and mobile devices.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop
      modules={[Autoplay, FreeMode, Pagination]}
      freeMode
      className="h-60 sm:h-85"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i} className="pb-10">
          <div className="relative overflow-hidden bg-[rgba(65,47,123,0.15)] h-full rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-87.5 leading-normal line-clamp-3">
                {item.description}
              </p>
            </div>

            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>

            <div className="pointer-events-none invisible absolute inset-0 z-10 flex items-center rounded-lg bg-primary/95 p-6 opacity-0 transition-opacity duration-200 delay-0 group-hover:visible group-hover:opacity-100 group-hover:delay-500">
              <p className="leading-relaxed text-white/80">{item.description}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
