import { useEffect, useState } from 'react';
import { ajat, type Aika } from '../data/ajat';

/** Vaihtaa maiseman ja koko sivun värit vuorokaudenajan mukaan. */
export default function AjanValitsin() {
  const [aika, setAika] = useState<Aika | null>(null);

  // Layoutin skripti on jo valinnut ajan kellon mukaan ennen Reactin latautumista.
  useEffect(() => {
    setAika(document.documentElement.dataset.aika as Aika);
  }, []);

  function vaihda(uusi: Aika) {
    document.documentElement.dataset.aika = uusi;
    setAika(uusi);
  }

  return (
    <div className="ajat" role="group" aria-label="Maiseman vuorokaudenaika">
      {ajat.map(({ id, nimi }) => (
        <button key={id} type="button" aria-pressed={aika === id} onClick={() => vaihda(id)}>
          {nimi}
        </button>
      ))}
    </div>
  );
}
