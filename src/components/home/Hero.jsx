import Button from "~/components/ui/button/Button";
import Card from "~/components/ui/card/Card";
import { heroCardsData } from "~/constants/heroCardsData";
import { redirectOnParent } from "~/utils/parentBridge";

const HERO_BG = {
  src: "/images/background/hero-800.webp",
  srcSet: [
    "/images/background/hero-800.webp 800w",
    "/images/background/hero-1280.webp 1280w",
    "/images/background/hero-1920.webp 1920w",
    "/images/background/hero-2560.webp 2560w",
    "/images/background/hero.webp 5760w",
  ].join(", "),
  sizes: "100vw",
  width: 5760,
  height: 2300,
};

const Hero = () => {
  return (
    <div className="relative flex flex-col items-stretch gap-10 overflow-hidden bg-center bg-no-repeat max-sm:min-h-[100dvh] max-sm:bg-zinc-950 max-sm:bg-cover max-sm:bg-top max-sm:bg-hero-mobile px-5 pt-12 pb-20 lg:flex-row lg:items-center lg:justify-between md:px-20 md:py-40">
      <img
        src={HERO_BG.src}
        srcSet={HERO_BG.srcSet}
        sizes={HERO_BG.sizes}
        alt=""
        width={HERO_BG.width}
        height={HERO_BG.height}
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full object-cover object-center sm:block"
        aria-hidden
      />
      <div className="relative z-10 flex flex-col gap-10 items-start">
        <div className="w-auto flex items-center justify-center rounded-full bg-gold-200 py-2 px-4">
          <p className="text-base font-semibold text-gold-100 uppercase bg-gold-200">
            Play. Win. Get Paid.
          </p>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold w-full uppercase  text-start bg-gradient-white-gold bg-clip-text text-transparent">
          CASINO. <br />
          SPORTS. <br />
          INSTANT PAYOUTS.
        </h1>
        <div>
          <p className="text-base md:text-lg font-normal w-full max-w-[550px] text-white  text-start">
            Live sports. Premium casino. Nonstop action.
          </p>
          <p className="text-base md:text-lg font-normal w-full max-w-[550px] text-white  text-start">
            This is the VIP experience.
          </p>
        </div>
        <Button
          variant="gold"
          className="max-w-[300px] w-full block shrink-0"
          onClick={() => redirectOnParent("https://vipclub.lv/#/casino")}
        >
          Join VIP CLUB
        </Button>
      </div>

      <div className="relative z-10 grid w-full max-w-[400px] shrink-0 grid-cols-2 gap-4  self-center lg:self-auto">
        {heroCardsData.map((item) => (
          <Card
            key={item.title}
            icon={item.icon}
            title={item.title}
            iconClassName={item.iconClassName}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
