import { type ReactNode, useEffect, useState } from "react";
import { DonationChart } from "../src/donation-chart.tsx";
import { EasterEgg } from "../src/easter-egg.tsx";
import { Particles } from "../src/particles.tsx";
import { ADVISORS, INVESTORS, type Person, TEAM } from "../src/people.tsx";
import truebit from "../src/truebit.txt?raw";

const WHITEPAPER = "/assets/steak-network_whitepaper.pdf";
const NEWSLETTER = "https://mat.us10.list-manage.com/subscribe/post?u=66e348196036448da50713e39&id=7b20cc8f57";

const NAV = [
  { label: "whitepaper", href: WHITEPAPER },
  { label: "About", href: "#what-is-steak-network" },
  { label: "$TEAK", href: "#steak-token" },
  { label: "ICO", href: "#ico" },
  { label: "team", href: "#team" },
  { label: "investors", href: "#investors" },
  { label: "advisors", href: "#advisors" },
  { label: "support", href: "#support" },
];

function Section({ id, inverse, children }: { id: string; inverse?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`section ${inverse ? "section-inverse" : "section-primary"}`}>
      <div className="mx-auto max-w-[1200px] px-2.5 sm:px-[15px]">{children}</div>
    </section>
  );
}

function Help({ children }: { children: ReactNode }) {
  return <p className="-mt-2 text-center text-[0.8125rem]">{children}</p>;
}

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="my-8 text-center">
      <h3>{title}</h3>
      {sub && <span className="-mt-2 block text-[0.8125rem] leading-6">{sub}</span>}
    </div>
  );
}

function WhitepaperCta({ sub, className }: { sub: string; className: string }) {
  return (
    <div className="mx-auto my-8 w-2/3 sm:w-1/2 lg:w-[calc(33.333%-20px)]">
      <a
        href={WHITEPAPER}
        target="_blank"
        className={`mb-4 block px-5 py-[18px] text-center font-sans text-xl leading-5 ${className}`}
      >
        Read the Whitepaper
      </a>
      <Help>{sub}</Help>
    </div>
  );
}

function IconHeading({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <h4>
      <span className="-ml-[1.5em] mr-[0.5em]">{icon}</span>
      {children}
    </h4>
  );
}

function People({ people }: { people: Person[] }) {
  return (
    <div className="flex flex-wrap justify-center">
      {people.map(({ img, name, desc }) => (
        <div key={name} className="mb-12 w-full px-[15px] text-center sm:w-1/2 lg:w-1/3">
          <div className="isolate mx-auto size-[200px] overflow-hidden rounded-full border-2 border-current bg-cream">
            <img src={img} alt={name} loading="lazy" className="size-full object-cover mix-blend-multiply" />
          </div>
          <h4 className="my-4">{name}</h4>
          <p>{desc}</p>
        </div>
      ))}
    </div>
  );
}

function Token({ className }: { className: string }) {
  return <img src="/images/steak-token.png" alt="The $TEAK Token" className={`aspect-square w-[20vw] rounded-full ${className}`} />;
}

export default function Home() {
  const [egg, setEgg] = useState(false);

  useEffect(() => console.log(truebit), []);

  return (
    <>
      <aside className="bg-steak px-4 py-2 text-center text-sm">
        This is a joke project from 2017, kept alive for posterity.
      </aside>

      <header className="relative flex h-[80vh] min-h-[500px] items-center bg-cream bg-[url(/images/hero.jpg)] bg-cover bg-center bg-blend-multiply [text-shadow:#4d4717_0_0_0.2em]">
        <Particles />
        <nav className="absolute inset-x-0 top-0 mx-auto hidden max-w-[1200px] flex-wrap sm:flex">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target={href === WHITEPAPER ? "_blank" : undefined}
              className="m-4 p-4 uppercase after:block after:scale-x-0 after:border-b after:transition-transform after:duration-100 after:ease-linear hover:after:scale-x-100 focus:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="relative mx-auto w-full max-w-[1200px] px-2.5 sm:px-[15px]">
          <h2 className="text-[1.8rem] leading-[1.4] sm:text-5xl sm:leading-[1.4]">
            <span className="text-[0.5em] uppercase">using</span>
          </h2>
          <h2 className="text-[1.8rem] leading-[1.4] sm:text-5xl sm:leading-[1.4]">
            Proof of Stake <span className="text-[0.5em] uppercase">to secure</span>
          </h2>
          <h1 className="text-[2.5rem] leading-[1.4] sm:text-[5.6rem]">Proofs of Steak</h1>
        </div>
      </header>

      <main>
        <Section id="what-is-steak-network">
          <h3>What is the Steak Network?</h3>
          <div className="items-center gap-[30px] sm:flex">
            <img src="/images/steak_network.png" alt="Steak network" width={774} height={774} className="min-w-0 sm:w-1/2" />
            <div className="flex-1 text-[1.2em]">
              <h5>Decentralized networks are a rare medium well-done.</h5>
              <p>
                We present the <b>Steak Network</b>, a decentralized social network of Steak enthusiasts built on top of
                Ethereum. The core feature of the Steak Network is the <b>Steakchain</b>, a set of validated,
                user-submitted <b>Proofs of Steak</b>. The network defends itself against malicious attacks using{" "}
                <b>Proof of Steak</b>, a novel protocol capable of securing a blockchain given proofs that cannot be
                computed cryptographically, backed by <b>TrueBit</b> and a <b>Proof of Stake</b> protocol.
              </p>
              <p>
                Using the Steak Network, users can trustlessly share Proof of Steak, knowing for certain that the
                Steakchain is exclusively made up of verifiably rare (or medium-rare) pictures of steak.
              </p>
            </div>
          </div>
          <WhitepaperCta sub="(yes, the whitepaper is legit)" className="bg-cream text-steak" />
        </Section>

        <Section id="how-it-works" inverse>
          <div className="mx-auto w-11/12 sm:w-10/12">
            <h3>
              <span className="-ml-[1.5em] mr-[0.5em]">📡</span>How does it work?
            </h3>
            <div className="gap-[30px] sm:flex sm:flex-row-reverse">
              <div className="sm:w-1/2">
                <img src="/images/steak_chart.png" alt="Steak chart" width={498} height={900} loading="lazy" />
              </div>
              <div className="flex-1">
                <p>
                  Any token holder is considered a member of the <b>Steak Network</b>. At any point in time, a network
                  member may become <b>Cook</b> by submitting a <b>Proof of Steak*</b>. This transaction then goes
                  through a verification phase modeled after{" "}
                  <a href="https://truebit.io">TrueBit's Verification Game</a>.
                </p>
                <p>
                  During the verification phase, any token holder may become <b>Grill Master</b> by challenging the
                  validity of a Cook's Proof of Steak. If a challenge by a Grill Master is made, the Grilling of the
                  Cook (verification game) begins. If no challenge is made by the end of the verification phase, the
                  Proof of Steak is considered genuine and is then finalized, recorded forever in the Steakchain.
                </p>
                <IconHeading icon="🎲">The Grilling of the Cook</IconHeading>
                <p>
                  If a challenge by a Grill Master is made, the Grilling of the Cook determines whether or not a Proof
                  of Steak is valid. In TrueBit's Verification Game, arbitrary computation must be iteratively
                  validated, but because the Steak Network is only concerned with verifying the validity of Proofs of
                  Steak, we can simplify the model considerably.
                </p>
                <p>
                  The Steak Network elects Backseat Grillers (witnesses), following Proof of Stake semantics, who then
                  have the right to vouch for the validity or invalidity of a Proof of Steak. After a witness timeout
                  period, the votes are tallied, and the winner is determined.
                </p>
                <IconHeading icon="❗">Forced Errors</IconHeading>
                <p>
                  The Steak Network also implement's TrueBit's Forced Errors logic to incentivize proof challenges. In
                  the case of a forced error, the game mechanics are inverted: a Cook submits an invalid Proof of Steak
                  and Grill Masters are rewarded by a jackpot for successfully challenging the Cook. Because of the
                  jackpot payouts, network participants are financially incentivized to be on the watch for invalid
                  Proofs of Steak.
                </p>
                <p>
                  * A <b>Proof of Steak</b> is just a picture of a steak
                </p>
              </div>
            </div>
          </div>
          <WhitepaperCta sub="(please, I put a lot of work into it)" className="bg-steak text-cream" />
        </Section>

        <Section id="steak-token">
          <Token className="mx-auto" />
          <SectionHeader title="The $TEAK Token" />
          <div className="mx-auto w-11/12 sm:w-2/3">
            <IconHeading icon="🍖">$TEAK Holders are Stake Holders</IconHeading>
            <p>
              $TEAK Holders are stake holders in the Steak Network and are granted membership. They have the ability to
              become Cook by submitting Proof of Steak transactions to the network, as well as the ability to become
              Grill Master and challenge Cook's Proofs of Steak.
            </p>
            <IconHeading icon="⏳">Certifiably Rare</IconHeading>
            <p>
              There is a fixed amount of $TEAK; the tokens you own are certifiably rare, since no more than
              975,220,000,000 will ever be created.
            </p>
            <IconHeading icon="🔥">$TEAK Can Be Burned</IconHeading>
            <p>
              Just like real life, if a Cook or Grill Master behaves badly, their $TEAK can be burned. The end result of
              the Verification Game results in the malicious party's $TEAK being burned. The Steak Network uses
              Byzantine Proof of Stake to solve the "Nothing at Stake" problem; when Backseat Grillers vouch for a Proof
              of Steak, they burn $TEAK in the Steakchains that do not include the Proof of Steak in question. This is
              implemented as a knife-based slashing system.
            </p>
            <IconHeading icon="🍳">Become Cook</IconHeading>
            <p>
              Any $TEAK Holder may become Cook by submitting a Proof of Steak and staking $TEAK on its validity. If a
              Cook behaves correctly, their Proof of Steak is validated and added to the Steakchain. If a Cook's Proof
              of Steak is challenged and the Cook is the loser of the Grilling of the Cook, their $TEAK is burned.
            </p>
            <IconHeading icon="🔨">Become Grill Master</IconHeading>
            <p>
              Any $TEAK Holder may become Grill Master by challenging a Cook's Proof of Steak and staking $TEAK on its
              invalidity. If the Grill Master is the winner of the Verification Game under normal conditions, they
              receive a small payout, deducted from the Cook's $TEAK stake. If the Grill Master is the winner of the
              Verification Game under forced-error conditions, they receive a jackpot payout, deducted from the shared
              jackpot pool. If the Grill Master loses the Verification Game, their $TEAK is burned.
            </p>
            <IconHeading icon="🚗">Become a Backseat Griller</IconHeading>
            <p>
              By staking large amounts of $TEAK, $TEAK Holders can join the Backseat Griller Crowd. When a Proof of
              Steak is challenged and the Verification Game begins, Backseat Grillers are randomly selected by the
              network (ala Proof of Stake). Backseat Grillers have the ability to vouch for the validity or invalidity
              of a Proof of Steak. Backseat Grillers that side with the minority have their $TEAK burned. Under
              forced-error conditions, Backseat Grillers that side with the majority receive a share of the jackpot
              payout.
            </p>
          </div>
          <WhitepaperCta sub="(the whitepaper has more info)" className="bg-cream text-steak" />
        </Section>

        <Section id="ico" inverse>
          <SectionHeader title="The ICS (Initial Cutting of $TEAK)" sub="(what, you thought we wouldn't have an ICO?)" />
          <div className="flex items-start justify-around">
            <Token className="max-w-[100px]" />
            <button type="button" className="cursor-pointer" onClick={() => setEgg(true)}>
              <Token className="" />
            </button>
            <Token className="max-w-[100px]" />
          </div>
          <div className="mt-8 text-center">
            <h3>
              We raised 33 ETH (≈<s>$10,000</s> <s>$14,000</s> $15,000) in donations!{" "}
              <a href="https://etherscan.io/token/tokenholderchart/0x7dd7f56d697cc0f2b52bd55c057f378f1fe6ab4b">
                Look at our beautiful token holder pie chart!
              </a>
            </h3>
            <span className="block text-[1.7rem] font-bold leading-normal sm:text-[5rem] lg:text-[8rem]">
              975,220,000,000
            </span>
            <span className="-mt-2 block text-[0.8125rem] leading-6">Total Supply of $TEAK</span>
          </div>
          <div className="my-8 text-center">
            <p>
              Literally just send <code>ETH</code> to this address and we'll give you some <code>$TEAK</code>:
            </p>
            <code className="mb-4 block p-8">The ICS has ended! Thank you for your support!</code>
            <Help>
              ✔️ I understand that I get $TEAK Tokens worth literally nothing in exchange for sending ETH to this
              address.
            </Help>
            <Help>✔️ Delivered rare, medium-rare, or Pittsburgh-style.</Help>
            <Help>✔️ All ETH is forwarded to the projects below.</Help>
          </div>
          <div className="pt-8">
            <SectionHeader title="ICS Donations" sub="100% back to the community!" />
          </div>
          <div className="mx-auto sm:w-2/3 lg:w-1/2">
            <DonationChart />
          </div>
          <div className="mx-auto mb-8 w-10/12">
            <p>
              What is the Doge-Eth Art Project? It's a community-organized effort to build an IRL art project
              illustrating the Doge-Ethereum bridge being developed by TrueBit. Join our Slack channel to contribute to
              the discussion!
            </p>
            <p>
              Here's the{" "}
              <a href="https://etherscan.io/address/0x388a037ab169b128e70cf67e1228ecd03f0400f2">
                DonationSplitter contract on Etherscan
              </a>{" "}
              as well as the{" "}
              <a href="https://etherscan.io/address/0x1debc6427df10a3193553382ec3cab99f9d702f3">
                ICS contract on Etherscan
              </a>{" "}
              and the{" "}
              <a href="https://etherscan.io/token/0x7dd7f56d697cc0f2b52bd55c057f378f1fe6ab4b">
                $TEAK Token contract on Etherscan
              </a>
              .
            </p>
          </div>
        </Section>

        <Section id="team">
          <SectionHeader title="The Team" />
          <People people={TEAM} />
        </Section>

        <Section id="investors" inverse>
          <SectionHeader title="Investors" sub="(no, nobody here is actually investing money)" />
          <People people={INVESTORS} />
        </Section>

        <Section id="advisors">
          <SectionHeader title="Advisors" />
          <People people={ADVISORS} />
        </Section>

        <Section id="support" inverse>
          <div className="mx-auto w-10/12">
            <h3 className="mt-16 mb-6">Is This Real?</h3>
            <p>Yeah, basically.</p>
            <div className="gap-[30px] sm:flex">
              <div className="flex-1">
                <h5>Things that Are Real:</h5>
                <ul className="mb-4 ml-5 list-disc leading-[1.6]">
                  <li>Proof of Steak (the protocol) is real and designed to work.</li>
                  <li>The ICS is real and happening. You will get real $TEAK in exchange for your donation.</li>
                  <li>
                    The jokes are real <sup>(bad)</sup>.
                  </li>
                </ul>
              </div>
              <div className="flex-1">
                <h5>
                  Things that Are Not <sup>(yet)</sup> Real:
                </h5>
                <ul className="mb-4 ml-5 list-disc leading-[1.6]">
                  <li>
                    The Steak Network; nothing has been built to make the Steak Network actually work. Want to build it?
                    Let us know and we'll work with you to make our collective dream a reality.
                  </li>
                  <li>
                    Nobody involved has contributed any money to this project, least of all the "investors"; there is no
                    guarantee that your $TEAK will be worth more than the network fee required to mint them.
                  </li>
                </ul>
              </div>
            </div>

            <h3 className="mt-16 mb-6">About the Project</h3>
            <p>Yes, I did all of this for the joke "Proof of Steak"</p>
            <p>
              But it turns out you could probably use Proof of Steak (this registry-curation protocol) to secure any
              list where the membership proofs ("I belong in this list of things") can't be modeled cryptographically,
              primarily things that are crowd-opinion-based or aren't yet machine-verifiable. It's effectively a
              Token-Curated Registry protocol implementation, but with the addition of Forced errors to incentivise
              verifiers.
            </p>
            <p>
              It could be used to create a set of verifiably rare memes, for example, or decentrally curate high-quality
              datasets for machine learning or AI training, or even creating a decentralized MTurk. Proof of Steak could
              be applied in any case where a high-quality list of items is more valuable than the sum of its parts.
            </p>
            <p>
              I don't plan on actually implementing the Steak Network, although it would be <s>fun</s> revolutionary. If
              enough <s>easily-amused people</s> inspiring supporters <s>send me</s> donate enough money and really want
              to see a damn mobile app for sharing pictures of steak powered by Ethereum, I'll quit my job and build the
              damn thing.
            </p>
          </div>
          <WhitepaperCta
            sub="(last chance!!! only one call to action left!!! click now!!!)"
            className="bg-steak text-cream"
          />
          <form action={NEWSLETTER} method="post" target="_blank" className="mx-auto w-10/12">
            <h3>
              <label htmlFor="email">
                Give us your email and we'll send you more comedy + tech projects as they happen.
              </label>
            </h3>
            <input
              id="email"
              type="email"
              name="EMAIL"
              placeholder="you@example.com"
              required
              className="mb-4 block w-full border border-[#cacaca] bg-white p-2 text-[#0a0a0a]"
            />
            {/* Mailchimp's honeypot field */}
            <input
              type="text"
              name="b_66e348196036448da50713e39_7b20cc8f57"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute left-[-5000px]"
            />
            <button type="submit" className="cursor-pointer bg-steak px-[15px] py-3 text-[0.9rem] leading-none text-cream">
              Subscribe
            </button>
          </form>
        </Section>
      </main>

      <footer className="min-h-[200px] p-8 text-steak">
        Copyright 2017, Steak Network. All rights reserved. Legal language goes here™. Steak vector via FreePik.
        <br />
        Click the steak token image in the ICS section for some fun.
      </footer>

      {egg && <EasterEgg />}
    </>
  );
}
