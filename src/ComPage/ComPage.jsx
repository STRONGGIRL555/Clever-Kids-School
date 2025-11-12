import "./ComPage.css";
import Comment from "../Comment/Comment";
// Slider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { v4 as ID } from "uuid";

const arr = [
  {
    id: ID(),
    url: "./public/Persons/p1.jpg",
    name: "First slide label",
    n: 3,
    p: "Some representative placeholder content for the first slideSome representative placeholder content for the first slideSome representative placeholder content for the first slide.",
  },
  {
    id: ID(),
    url: "./public/Persons/p2.jpg",
    name: "Second slide label",
    n: 2,
    p: "Some representative placeholder content for the first slideSome representative placeholder content for the first slideSome representative placeholder content for the first slide.",
  },
  {
    id: ID(),
    url: "./public/Persons/p3.jpg",
    n: 5,
    name: "Third slide label",
    p: "Some representative placeholder content for the first slideSome representative placeholder content for the first slideSome representative placeholder content for the first slide.",
  },
];

const Arrlist = arr.map((person, i) => (
  <Comment key={person.id} person={person} active={i === 0} />
));
export default function ComPage() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 99000500 }}
      loop={true}
      className="swiper"
    >
      {arr.map((s) => (
        <SwiperSlide key={s.id}>
          <Comment person={s} className="w-full h-auto" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
