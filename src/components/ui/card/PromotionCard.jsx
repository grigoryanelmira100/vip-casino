import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { useLazyBackground } from "~/hooks/useLazyBackground";

const PromotionCard = ({ icon, iconAlt, bonusText, rollover }) => {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.card);
  return (
    <div
      ref={ref}
      style={style}
      className="w-full h-full rounded-xl  bg-cover bg-no-repeat border border-gold-500 p-6 flex flex-col items-center gap-6"
    >
      {icon && (
        <img
          src={icon}
          alt={iconAlt ?? "Reward"}
          width={98}
          height={76}
          loading="lazy"
          decoding="async"
          className="h-24 w-24 object-contain"
        />
      )}
      <div className="flex flex-col items-center gap-2 text-center">
        <h3 className="text-xl md:text-3xl font-bold w-full uppercase bg-gradient-white-gold bg-clip-text text-transparent">
          {bonusText}
        </h3>
        <p className="text-base md:text-lg font-bold text-white">{rollover}</p>
      </div>
    </div>
  );
};

export default PromotionCard;
