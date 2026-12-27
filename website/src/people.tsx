import type { ReactNode } from "react";

export type Person = { img: string; name: string; desc: ReactNode };

export const TEAM: Person[] = [
  {
    img: "/images/matt.jpg",
    name: "Matt Condon",
    desc: (
      <>
        <b>CEO (Chief [Steak] Eating Officer) and CTO (Chief Tenderizing Officer)</b> of The Steak Network Foundation. Well versed in both steaks and blockchains, he's the perfect custodian of the Steakchain. His previous accomplishments include <a href="https://itunes.apple.com/us/app/how-many-rocks-are-there/id1155989848">How Many Rocks Are There (And Where Are They)</a>, <a href="https://itunes.apple.com/us/app/we-know-art/id1234066611">We Know Art</a>, <a href="https://github.com/Shrugs/asdfghjkl">asdfghjkl</a>, and <a href="https://teespring.com/partyparrot">this partyparrot T-shirt</a>. <small>(and he's available for blockchain-tech consulting, even on non-steak-focused projects)</small>
      </>
    ),
  },
];

export const INVESTORS: Person[] = [
  {
    img: "/images/rzurrer.jpg",
    name: "Ryan Zurrer",
    desc: (
      <>
        Principal & Venture Partner @ <s>Polychain</s> <b>Steakchain Capital</b>. Helping build great token-enabled #blockchain networks (like the Steak Network).
      </>
    ),
  },
  {
    img: "/images/linda.jpg",
    name: "Linda Xie",
    desc: (
      <>
        Co-founder @ScalarCapital. Previously Product Manager @Coinbase. Advisor @0xProject. Author of the extremely popular <a href="https://blog.coinbase.com/a-beginners-guide-to-ethereum-46dd486ceecf">Beginners Guide to the Steak Network</a> article.
      </>
    ),
  },
  {
    img: "/images/mike.jpg",
    name: "Michael Karnjanaprakorn",
    desc: (
      <>
        Michael is all about sharing <s>skills</s> steaks. Investor @ Turing Boyz 2 Mignon
      </>
    ),
  },
  {
    img: "/images/metastable.png",
    name: "Lucas Ryan",
    desc: (
      <>
        Lucas is a partner at MetaStable Capital, the premier backyard barbeque hedge-related fund.
      </>
    ),
  },
  {
    img: "/images/alex.jpg",
    name: "Alex Lines",
    desc: (
      <>
        Alex is a partner at Notation Capital where he helps technical founders turn their steaks into valuable $TEAK Tokens.
      </>
    ),
  },
  {
    img: "/images/nicholas.jpeg",
    name: "Nicholas Chirls",
    desc: (
      <>
        Nicholas is a partner at Notation Capital and previously Head of Steak Investments at Betaworks. Steaklyn born and braised.
      </>
    ),
  },
  {
    img: "/images/josh.jpg",
    name: "Josh Nussbaum",
    desc: (
      <>
        Josh is a partner at Compound, an NYC based VC firm that invests in <s>early stage</s> rare technology companies.
      </>
    ),
  },
];

export const ADVISORS: Person[] = [
  {
    img: "/images/jackson.jpg",
    name: "Jackson Palmer",
    desc: (
      <>
        Creator of the original distributed & trustless meme, Dogecoin. Jackson brings years of invaluable meme-related experience to the Steak Network.
      </>
    ),
  },
  {
    img: "/images/preethi.jpg",
    name: "Preethi Kasireddy",
    desc: (
      <>
        Steakchain Engineer & Tinkerer. Alum @steakbase @s734k @GoldmanSteaks. Passionate about blockchain & cryptoeconomics. Avid learner & blogger.
      </>
    ),
  },
  {
    img: "/images/robbie.jpg",
    name: "Robbie Bent",
    desc: (
      <>
        The Steak Network Foundation's <b>Resident Survivorman</b> and our veritable Bear <b>Grills</b>. Living in isolation in Northern Canada, he spends his free time hunting Moose and Wild Game to add to the SteakChain. He relentlessly pursues perfection, never settling for medium.
      </>
    ),
  },
  {
    img: "/images/jason.jpeg",
    name: "Jason Teutsch",
    desc: (
      <>
        Co-creator of the TrueBit protocol and the Interactive ICO Protocol, when Jason's not pursuing <b>Wild Game Theory</b>, he pursues grilled Moose from the back of Robbie's pickup truck.
      </>
    ),
  },
  {
    img: "/images/benny.jpg",
    name: "Benny Giang",
    desc: (
      <>
        Benny is the co-creator of Crypto Kitties.<br /> "No Crypto Kitties were harmed in the making of the Steak Network."
      </>
    ),
  },
  {
    img: "/images/arthur.jpg",
    name: "Arthur Camara",
    desc: (
      <>
        As the co-creator of Crypto Kitties, Arthur helps complete the holy trinity of internet culture: cats, cats, and cats.
      </>
    ),
  },
  {
    img: "/images/ricky.jpg",
    name: "Ricky Medina",
    desc: (
      <>
        Ricky works on <s>DigitalOcean</s> SteakOcean, bringing user-friendly steak computing to the world.
      </>
    ),
  },
];
