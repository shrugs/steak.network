import { defineHead } from "void";

const URL = "https://steak.network/";
const TITLE = "Steak Network | Proof of Steak";
const DESCRIPTION =
  "The Steak Network is a decentralized social network of Steak enthusiasts built on top of Ethereum, powered by the Proof of Steak and Proof of Stake protocols. Join the $TEAK ICS today!";

export const head = defineHead(() => ({
  title: TITLE,
  meta: [
    { name: "description", content: DESCRIPTION },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:title", content: TITLE },
    { property: "og:site_name", content: "The Steak Network" },
    { property: "og:url", content: URL },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:image", content: "https://steak.network/images/meta.jpg" },
  ],
  link: [{ rel: "canonical", href: URL }],
}));
