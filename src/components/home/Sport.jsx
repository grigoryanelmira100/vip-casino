import { SwiperSlide } from "swiper/react";
import FeatureCard from "~/components/ui/card/FeatureCard";
import Slider from "~/components/ui/slider/Slider";
import { sportData } from "~/constants/sportData";
import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { useLazyBackground } from "~/hooks/useLazyBackground";

const sportSwiperProps = {
  slidesPerView: "auto",
  spaceBetween: 24,
  breakpoints: {},
};

const SportCardCell = ({ item }) => (
  <div className="flex w-[300px] max-w-[300px] shrink-0 flex-col items-center">
    <FeatureCard
      image={item.image}
      imageSrcSet={item.imageSrcSet}
      imageSizes={item.imageSizes}
      imageAlt={item.imageAlt}
      imageWidth={item.imageWidth}
      imageHeight={item.imageHeight}
      title={item.title}
      lineUrl={item.lineUrl}
    />
  </div>
);

const Sport = () => {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.sport);

  return (
    <div
      ref={ref}
      style={style}
      className="flex flex-col items-center gap-12 bg-black bg-cover bg-center py-12 lg:py-20 px-5 "
    >
      <h2 className="text-2xl md:text-4xl font-bold w-full uppercase bg-gradient-white-gold bg-clip-text text-transparent text-center px-5">
        All The Best Sports
      </h2>
      <div className="w-full">
        <Slider swiperProps={sportSwiperProps} navigationOutside>
          {sportData.map((item) => (
            <SwiperSlide
              key={item.id}
              className="flex w-[300px] max-w-[300px] shrink-0 justify-center"
            >
              <SportCardCell item={item} />
            </SwiperSlide>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Sport;
