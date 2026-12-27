import { useEffect, useState } from "react";

const SPARKS_HEIGHT = 300;

export function EasterEgg() {
  const [frame, setFrame] = useState(1);
  const [unstoppable, setUnstoppable] = useState(false);

  useEffect(() => {
    const nyan = setInterval(() => setFrame((f) => (f % 4) + 1), 500);
    const taunt = setTimeout(() => setUnstoppable(true), 10_000);
    return () => {
      clearInterval(nyan);
      clearTimeout(taunt);
    };
  }, []);

  return (
    <div className="overlay" data-testid="easter-egg">
      <audio src="/assets/easter.mp3" autoPlay loop />
      <div className="egg-container-container max-it">
        <div className="egg-container max-it">
          {Array.from({ length: Math.ceil(innerHeight / SPARKS_HEIGHT) }, (_, i) => (
            <div key={i} className="sparks-combo">
              <div className="spark" />
              <div className="spark" />
              <div className="spark" />
              <div className="spark" />
            </div>
          ))}
          <div className="wave-a hot rainbow" />
          <div className="wave-a cold rainbow" />
          <div className="wave-b hot rainbow" />
          <div className="wave-b cold rainbow" />
          <div className={`nyan-cat frame${frame}`} />
        </div>
      </div>
      {unstoppable && <h2 className="lol text-xl sm:text-[2.5rem]">No, you can't stop this.</h2>}
    </div>
  );
}
