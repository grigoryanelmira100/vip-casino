import payoutsIcon from "~/assets/icons/payouts.svg";
import loyaltyRewardsIcon from "~/assets/icons/loyalty-rewards.svg";
import bootsIcon from "~/assets/icons/boots.svg";
import casinoIcon from "~/assets/icons/casino.svg";
import depositIcon from "~/assets/icons/deposit.svg";

export const chooseCardsData = [
  { id: 1, icon: payoutsIcon, title: "Instant Payouts" },
  {
    id: 2,
    icon: loyaltyRewardsIcon,
    title: "Loyalty Rewards",
    iconClassName: "w-[5rem] h-auto object-contain shrink-0",
    iconWidth: 80,
    iconHeight: 48,
  },
  { id: 3, icon: bootsIcon, title: "Parlay Boost" },
  {
    id: 4,
    icon: casinoIcon,
    title: "Live Casino",
    iconClassName: "w-[3rem] h-auto object-contain shrink-0",
    iconWidth: 48,
    iconHeight: 48,
  },
  { id: 5, icon: depositIcon, title: "One Click Deposits" },
];
