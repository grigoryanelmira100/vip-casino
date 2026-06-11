import { useSyncExternalStore } from "react";
import { SwiperSlide } from "swiper/react";
import { chooseCardsData } from "~/constants/chooseCardsData";
import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { useLazyBackground } from "~/hooks/useLazyBackground";
import Slider from "~/components/ui/slider/Slider";

const CHOOSE_FLEX_GRID_MEDIA = "(min-width: 1440px)";

function subscribeChooseFlexGrid(onStoreChange) {
  const mq = window.matchMedia(CHOOSE_FLEX_GRID_MEDIA);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getChooseFlexGridSnapshot() {
  return window.matchMedia(CHOOSE_FLEX_GRID_MEDIA).matches;
}

function getChooseFlexGridServerSnapshot() {
  return false;
}

function useChooseFlexGrid() {
  return useSyncExternalStore(
    subscribeChooseFlexGrid,
    getChooseFlexGridSnapshot,
    getChooseFlexGridServerSnapshot,
  );
}

const chooseSwiperProps = {
  slidesPerView: "auto",
  spaceBetween: 32,
  breakpoints: {},
};

const defaultChooseIconClassName = "h-16 w-16 object-contain shrink-0";

function ChooseCard({ item }) {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.cardImg);
  return (
    <div
      ref={ref}
      style={style}
      className="flex h-full min-h-[168px] w-[232px] min-w-[180px] flex-col items-center gap-3 rounded-xl bg-gold-500 bg-cover bg-center px-6 py-5"
    >
      <div className="flex min-h-0 w-full flex-1 items-center justify-center">
        <img
          src={item.icon}
          alt={item.title.replace(/\n/g, " ")}
          width={item.iconWidth ?? 64}
          height={item.iconHeight ?? 64}
          loading="lazy"
          decoding="async"
          className={item.iconClassName ?? defaultChooseIconClassName}
        />
      </div>
      <p className="w-full shrink-0 text-center text-base font-bold text-white md:text-lg">
        {item.title.replace(/\n/g, " ")}
      </p>
    </div>
  );
}

const Choose = () => {
  const isFlexGrid = useChooseFlexGrid();

  return (
    <>
      <div className="w-full h-[1px] bg-gold"></div>
      <div className="flex flex-col items-center justify-center gap-9 bg-black px-5  py-12 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold w-full bg-gradient-white-gold bg-clip-text text-center text-transparent uppercase">
          Why Choose Us?
        </h2>
        {isFlexGrid ? (
          <div className="flex flex-row items-stretch justify-center gap-8 flex-wrap">
            {chooseCardsData.map((item) => (
              <ChooseCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="w-full">
            <Slider swiperProps={chooseSwiperProps} navigationOutside>
              {chooseCardsData.map((item) => (
                <SwiperSlide
                  key={item.id}
                  className="!flex !w-auto justify-center !h-auto"
                >
                  <ChooseCard item={item} />
                </SwiperSlide>
              ))}
            </Slider>
          </div>
        )}
      </div>
      <div className="w-full h-[1px] bg-gold"></div>
    </>
  );
};

export default Choose;
