import { SwiperSlide } from "swiper/react";
import PromotionCard from "~/components/ui/card/PromotionCard";
import Slider from "~/components/ui/slider/Slider";
import { promotionsData } from "~/constants/promotionsData";
import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { useLazyBackground } from "~/hooks/useLazyBackground";

const promotionsSwiperProps = {
  slidesPerView: 1.15,
  spaceBetween: 24,
  breakpoints: {
    640: { slidesPerView: 1.5, spaceBetween: 24 },
    768: { slidesPerView: 2, spaceBetween: 24 },
    1024: { slidesPerView: 3, spaceBetween: 24 },
    1280: { slidesPerView: 3, spaceBetween: 24 },
  },
};

const Promotions = () => {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.promotion);
  return (
    <div
      ref={ref}
      style={style}
      className="flex flex-col items-center gap-6 bg-black bg-cover bg-center px-5 py-12 md:py-20"
    >
      <h2 className="text-2xl md:text-4xl font-bold w-full bg-gradient-white-gold bg-clip-text text-center  text-transparent uppercase">
        Exclusive Promotions
      </h2>
      <div className="w-full">
        <Slider
          swiperProps={promotionsSwiperProps}
          navigationOutside
        >
          {promotionsData.map((promo) => (
            <SwiperSlide key={promo.id} className="!h-auto">
              <PromotionCard
                icon={promo.icon}
                iconAlt={promo.iconAlt}
                bonusText={promo.bonusText}
                rollover={promo.rollover}
              />
            </SwiperSlide>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Promotions;
