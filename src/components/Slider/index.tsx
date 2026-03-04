"use client";
import { Swiper } from "swiper/react";
import { FreeMode } from "swiper/modules";
import { ReactNode } from "react";
import "swiper/css";
import "swiper/css/free-mode";

interface ISliderProps {
  children: ReactNode;
  slidesPerView?: number | "auto";
  spaceBetween?: number;
  breakpoints?: Record<
    number,
    { slidesPerView?: number; spaceBetween?: number }
  >;
}

export function Slider({
  children,
  slidesPerView = 1,
  spaceBetween = 16,
  breakpoints,
}: ISliderProps) {
  return (
    <Swiper
      modules={[FreeMode]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      breakpoints={breakpoints}
      freeMode={true}
      grabCursor={true}
    >
      {children}
    </Swiper>
  );
}
