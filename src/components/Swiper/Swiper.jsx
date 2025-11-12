import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "./Swiper.css";

const SwiperHero = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      loop
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      navigation
      pagination={{ clickable: true }}
      className="mySwiper"
    >
      <SwiperSlide className="swiper-slide-custom">
        <video
          className="slide-video"
          src="https://www.pexels.com/ru-ru/download/video/3444433/"
          autoPlay
          loop
          muted
          playsInline
        ></video>
        <div className="slide-overlay"></div>
        <h1 className="slide-text">ТехноМаркет</h1>
        <p className="slide-sub">Магазин современной техники</p>
      </SwiperSlide>

      <SwiperSlide className="swiper-slide-custom">
        <video
          className="slide-video"
          src="https://www.pexels.com/ru-ru/download/video/8756639/"
          autoPlay
          loop
          muted
          playsInline
        ></video>
        <div className="slide-overlay"></div>
        <h1 className="slide-text">ТехноМаркет</h1>
        <p className="slide-sub">Новинки электроники</p>
      </SwiperSlide>

      <SwiperSlide className="swiper-slide-custom">
        <video
          className="slide-video"
          src="https://www.pexels.com/ru-ru/download/video/4109317/"
          autoPlay
          loop
          muted
          playsInline
        ></video>
        <div className="slide-overlay"></div>
        <h1 className="slide-text">ТехноМаркет</h1>
        <p className="slide-sub">Качество и надёжность</p>
      </SwiperSlide>
    </Swiper>
  );
};

export default SwiperHero;
