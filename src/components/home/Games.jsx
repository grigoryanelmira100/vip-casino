import Button from "~/components/ui/button/Button";
import { redirectOnParent } from "~/utils/parentBridge";
import { GRID_CARDS } from "~/constants/casinoGamesGridData";
function SmallGameCard({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  title,
  subtitle,
}) {
  return (
    <div className="relative aspect-[580/480] w-full min-h-0 overflow-hidden rounded-lg border border-gold-400">
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start gap-2 px-2.5 pb-2.5">
        <h4 className="text-base font-bold uppercase text-white">{title}</h4>
        <p className="text-sm text-white md:text-base">{subtitle}</p>
      </div>
    </div>
  );
}

const Games = () => {
  return (
    <>
      <div className="w-full h-[1px] bg-gold"></div>
      <div className="flex w-full flex-col  gap-12 items-center bg-casino bg-cover bg-right bg-no-repeat px-5 py-12 md:px-20 md:py-[110px]">
        <h2 className="text-2xl md:text-4xl font-bold w-full bg-gradient-white-gold bg-clip-text text-center  text-transparent uppercase">
          Top Casino Games
        </h2>
        <div className="flex w-full flex-col justify-between gap-5 xl:flex-row items-center ">
          <div className="flex flex-col items-center xl:items-start text-center xl:text-start gap-10">
            <h3 className="max-w-[650px] text-3xl md:text-4xl xl:text-5xl font-bold w-full uppercase  bg-gradient-white-gold bg-clip-text text-transparent">
              Thousands of Games. Real Wins.
            </h3>
            <p className="text-base md:text-lg font-normal w-full max-w-[550px]  text-white">
              Play slots, table games, and live dealers, all in one place. Fast
              play, premium providers, and your winnings without the wait.
            </p>
            <Button
              variant="gold"
              className="max-w-[300px] w-full"
              onClick={() => redirectOnParent("https://vipclub.lv/#/casino")}
            >
              Join VIP CLUB
            </Button>
          </div>

          <div className=" grid w-full shrink-0 grid-cols-1 gap-5 justify-items-stretch  xl:w-max sm:grid-cols-2 xl:[grid-template-columns:repeat(2,290px)] ">
            {GRID_CARDS.map((card) => (
              <SmallGameCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </div>
      <div className="w-full h-[1px] bg-gold"></div>
    </>
  );
};

export default Games;
