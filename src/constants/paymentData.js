import bitcoinIcon from "~/assets/icons/bitcoin.svg";
import cardIcon from "~/assets/icons/card-outline.svg";
import instantdepositIcon from "~/assets/icons/instant-deposit.svg";
import payoutsIcon from "~/assets/icons/instant-payouts.svg";

export const paymentData = [
  {
    id: 1,
    icon: instantdepositIcon,
    title: "Easy deposit options",
    description: "Simple ways to add funds",
  },
  {
    id: 2,
    icon: cardIcon,
    title: "All major cards",
    description: "Visa, Mastercard, Amex",
  },
  {
    id: 3,
    icon: payoutsIcon,
    title: "Instant payouts",
    description: "Fast withdrawal processing",
  },
  {
    id: 4,
    icon: bitcoinIcon,
    title: "Cryptocurrency",
    description: "Bitcoin, ETH, USDT & more",
  },
];
