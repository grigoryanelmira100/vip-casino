import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { LIVE_GAME_SHOW_FEATURES } from "~/constants/liveGameShowFeatures";
import { useLazyBackground } from "~/hooks/useLazyBackground";
import Button from "~/components/ui/button/Button";
import { redirectOnParent } from "~/utils/parentBridge";
import gameShowVideoUrl from "~/assets/video/wonderland.mp4";
import gameShowCaptionsUrl from "~/assets/video/wonderland-captions.vtt?url";
import starIcon from "~/assets/icons/star.svg";

const CASINO_URL = "https://vipclub.lv/#/casino";

const CasinoGames = () => {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.game);
  return (
    <div
      ref={ref}
      style={style}
      className="flex flex-col items-center gap-12 bg-black bg-cover bg-center px-5 py-12 md:px-20 lg:py-20"
    >
      <h2 className="w-full bg-gradient-white-gold bg-clip-text px-5 text-center text-2xl font-bold uppercase text-transparent sm:px-0 md:text-4xl">
        Live Game Shows
      </h2>
      <div className="grid w-full min-w-0 max-w-full gap-5 overflow-x-hidden xl:h-[400px] 2xl:h-[650px] xl:grid-cols-[minmax(0,1fr)_minmax(0,461px)] xl:grid-rows-1 xl:items-stretch 2xl:items-center">
        <div className="relative flex h-fit min-h-0 min-w-0 w-full flex-col overflow-hidden rounded-lg border border-gold-400 xl:h-full xl:min-h-0">
          <video
            src={gameShowVideoUrl}
            className="block h-auto w-full max-w-full align-top xl:min-h-0 xl:flex-1 xl:object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Live game shows"
          >
            <track
              kind="captions"
              srcLang="en"
              label="English"
              src={gameShowCaptionsUrl}
            />
          </video>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/10"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 z-10 flex h-full min-h-0 flex-col justify-between p-5 md:p-6 lg:p-8">
            <div className="flex w-fit shrink-0 items-center gap-[6px] rounded-md bg-[#7C643F] py-1 pl-3 pr-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF062B]" />
              <p className="text-base font-medium uppercase tracking-wide text-[#F5EDCB]">
                Live Now
              </p>
            </div>
            <Button
              variant="gold"
              className="pointer-events-auto max-w-[300px] w-full shrink-0 self-start"
              onClick={() => redirectOnParent(CASINO_URL)}
            >
              Join VIP CLUB
            </Button>
          </div>
        </div>

        <div className="flex h-fit min-h-0 w-full  flex-col items-start gap-5  xl:max-w-full xl:min-h-0">
          <p className="text-lg text-white">
            Step into Live Game Shows where entertainment meets opportunity—play
            alongside others in fast-paced, interactive games featuring real
            hosts and big prize pools.
          </p>

          <div className="flex w-full flex-col gap-4 rounded-md border border-gold-500 bg-[#15181E]/70 p-4 md:p-5">
            {LIVE_GAME_SHOW_FEATURES.map(({ title, description }) => (
              <div key={title} className="flex flex-col items-start gap-2">
                <div className="flex flex-row items-center justify-start gap-3">
                  <img
                    src={starIcon}
                    alt=""
                    width={12}
                    height={12}
                    className="h-3 w-3 shrink-0"
                  />
                  <h3 className="bg-gradient-white-gold bg-clip-text text-xl font-bold text-transparent">
                    {title}
                  </h3>
                </div>
                <p className="pl-6 text-lg text-white">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CasinoGames;
