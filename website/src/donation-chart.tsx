const SLICES = [
  { label: "The Ethereum Foundation", percent: 10, color: "#ab544b" },
  { label: "The Doge-Eth Art Project", percent: 50, color: "#ad4d43" },
  { label: "MyEtherWallet", percent: 35, color: "#b3665d" },
  { label: "Crypto Kitties", percent: 5, color: "#ad4d43" },
];

function point(percent: number) {
  const angle = (percent / 100) * 2 * Math.PI;
  return `${(100 * Math.sin(angle)).toFixed(3)} ${(-100 * Math.cos(angle)).toFixed(3)}`;
}

export function DonationChart() {
  let end = 0;
  return (
    <figure className="mb-8">
      <svg viewBox="-101 -101 202 202" className="mx-auto w-57" role="img" aria-label="ICS donation split">
        {SLICES.map(({ label, percent, color }) => {
          const start = end;
          end += percent;
          return (
            <path
              key={label}
              d={`M0 0L${point(start)}A100 100 0 ${percent > 50 ? 1 : 0} 1 ${point(end)}Z`}
              fill={color}
              className="stroke-cream stroke-2"
            >
              <title>{`${percent}% ${label}`}</title>
            </path>
          );
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap justify-center gap-x-2.5 text-xs text-[#666]">
        {SLICES.map(({ label, color }) => (
          <span key={label} className="flex items-center gap-1.5 leading-[22px]">
            <span className="h-3 w-10" style={{ background: color }} />
            {label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
