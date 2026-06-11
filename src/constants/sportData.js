const SPORT_CARD_IMAGE_DIMS = { imageWidth: 140, imageHeight: 187 };

const SPORT_CARD_IMAGE_SIZES = "140px";

const sportCardImages = (id) => ({
  image: `/images/sport-${id}.webp`,
  imageSrcSet: `/images/sport-${id}.webp 280w, /images/sport-${id}@2x.webp 560w`,
  imageSizes: SPORT_CARD_IMAGE_SIZES,
});

export const sportData = [
  {
    id: 1,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(1),
    imageAlt: "Baseball",
    title: "BASEBALL",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=1",
  },
  {
    id: 2,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(2),
    imageAlt: "Basketball",
    title: "BASKETBALL",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=2",
  },
  {
    id: 3,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(3),
    imageAlt: "Hockey",
    title: "HOCKEY",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=4",
  },
  {
    id: 4,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(4),
    imageAlt: "Tennis",
    title: "TENNIS",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=8",
  },
  {
    id: 5,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(5),
    imageAlt: "Soccer",
    title: "SOCCER",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=5",
  },
  {
    id: 6,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(6),
    imageAlt: "MMA",
    title: "MMA",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=27",
  },
  {
    id: 7,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(7),
    imageAlt: "Golf",
    title: "GOLF",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=7",
  },
  {
    id: 8,
    ...SPORT_CARD_IMAGE_DIMS,
    ...sportCardImages(8),
    imageAlt: "Football",
    title: "FOOTBALL",
    lineUrl: "https://vipclub.linepros.com/en?t=prematch&sportId=3",
  },
];
