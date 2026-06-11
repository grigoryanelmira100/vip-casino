import Button from "~/components/ui/button/Button";
import { redirectOnParent } from "~/utils/parentBridge";

const FeatureCard = ({
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageSrcSet,
  imageSizes,
  title,
  lineUrl,
}) => {
  return (
    <div className="group flex w-full flex-col items-center gap-2">
      <div className="casino-card-border box-border flex h-[300px] w-[300px] max-w-[300px] shrink-0 flex-col rounded-lg p-[1px]">
        <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-[7px]">
          <div className="relative mx-auto h-full w-full max-w-[300px] min-h-0 min-w-0">
            <img
              src={image}
              srcSet={imageSrcSet}
              sizes={imageSizes}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full max-w-[300px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start gap-0.5 p-2">
              <p className="text-lg font-bold text-white">{title}</p>
            </div>
          </div>
        </div>
      </div>
      <Button
        variant="gold"
        className="w-full !p-3 text-lg !shadow-none"
        onClick={() => redirectOnParent(lineUrl)}
      >
        View Lines
      </Button>
    </div>
  );
};

export default FeatureCard;
