import { useRef } from "react";
import { Swiper } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import arrowLeftIcon from "~/assets/icons/arrow-left.svg";
import arrowRightIcon from "~/assets/icons/arrow-right.svg";

const navButtonClass =
  "z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gold-500 shadow-lg transition-opacity hover:opacity-90 sm:h-12 sm:w-12";

const Slider = ({ children, swiperProps = {}, navigationOutside = false }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const paginationRef = useRef(null);

  const defaultProps = {
    slidesPerView: 1.2,
    spaceBetween: 16,
    breakpoints: {
      640: { slidesPerView: 2.2 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
      1280: { slidesPerView: 4.5 },
    },
    modules: [Navigation, Pagination],
    navigation: true,
    pagination: {
      clickable: true,
      bulletClass:
        "swiper-pagination-bullet !w-2 !h-2 !bg-gray-600 !opacity-100",
      bulletActiveClass:
        "swiper-pagination-bullet-active !w-[30px] !rounded-[15px] !bg-gold !opacity-100",
    },
    onBeforeInit: (swiper) => {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.params.pagination.el = paginationRef.current;
    },
    onSwiper: (swiper) => {
      setTimeout(() => {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.init();
        swiper.navigation.update();

        if (paginationRef.current) {
          swiper.params.pagination.el = paginationRef.current;
          if (swiper.pagination) {
            swiper.pagination.init();
            swiper.pagination.render();
            swiper.pagination.update();
          }
        }
      });
    },
    ...swiperProps,
  };

  return (
    <div className="flex w-full flex-col px-2">
      <div
        ref={paginationRef}
        className="swiper-pagination order-2 mt-4 flex min-h-8 items-center justify-center !relative"
      />
      {navigationOutside ? (
        <div className="order-1 flex w-full items-center gap-2 sm:gap-3">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous slide"
            className={navButtonClass}
          >
            <img
              src={arrowLeftIcon}
              alt=""
              className="h-4 w-4 sm:h-5 sm:w-5"
            />
          </button>
          <div className="relative min-w-0 flex-1">
            <Swiper {...defaultProps} className="!pb-0">
              {children}
            </Swiper>
          </div>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next slide"
            className={navButtonClass}
          >
            <img
              src={arrowRightIcon}
              alt=""
              className="h-4 w-4 sm:h-5 sm:w-5"
            />
          </button>
        </div>
      ) : (
        <div className="relative order-1 w-full">
          <Swiper {...defaultProps} className="!pb-0">
            {children}
          </Swiper>
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous slide"
            className={`absolute left-2 top-1/2 -translate-y-1/2 ${navButtonClass} sm:left-3`}
          >
            <img
              src={arrowLeftIcon}
              alt=""
              className="h-4 w-4 sm:h-5 sm:w-5"
            />
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next slide"
            className={`absolute right-2 top-1/2 -translate-y-1/2 ${navButtonClass} sm:right-3`}
          >
            <img
              src={arrowRightIcon}
              alt=""
              className="h-4 w-4 sm:h-5 sm:w-5"
            />
          </button>
        </div>
      )}
    </div>
  );
};

export default Slider;
