const Card = ({ icon, title = "", iconClassName }) => {
  const iconImgClass = [
    "h-14 max-h-14 w-auto max-w-[120px] shrink-0 object-contain object-bottom",
    iconClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex min-h-0 w-full h-[154px] max-w-[235px] flex-col items-center justify-center gap-3 rounded-[calc(0.75rem-1px)] bg-hero-card bg-[length:100%_100%] bg-center bg-no-repeat px-1 sm:px-1.5">
      <div className="flex h-14 w-full max-w-[120px] shrink-0 items-end justify-center">
        <img
          src={icon}
          alt=""
          width={80}
          height={80}
          className={iconImgClass}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex w-full min-h-[1.75rem] items-center justify-center ">
        <p className="text-balance text-center text-base font-medium uppercase leading-snug text-card-text font-bebas sm:text-xl">
          {title}
        </p>
      </div>
    </div>
  );
};

export default Card;
