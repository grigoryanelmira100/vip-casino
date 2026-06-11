/** Responsive WebP set for 290px-wide game cards (2× retina ≈ 580w). */
function gridCardImg(basename) {
  const base = `/images/${basename}`;
  return {
    src: `${base}-580.webp`,
    srcSet: [
      `${base}-218.webp 218w`,
      `${base}-290.webp 290w`,
      `${base}-435.webp 435w`,
      `${base}-580.webp 580w`,
    ].join(", "),
    sizes: "290px",
    width: 580,
    height: 480,
  };
}

export const GRID_CARDS = [
  {
    ...gridCardImg("slots"),
    alt: "Slots",
    title: "Slots",
    subtitle: "Spin for wins",
  },
  {
    ...gridCardImg("skill-game"),
    alt: "Skill games",
    title: "Skill Games",
    subtitle: "Play the journey",
  },
  {
    ...gridCardImg("live-dealers"),
    alt: "Live dealers",
    title: "Live Dealers",
    subtitle: "Real dealers, real-time action",
  },
  {
    ...gridCardImg("table-games"),
    alt: "Table games",
    title: "Table Games",
    subtitle: "All your favorites in one place",
  },
];
