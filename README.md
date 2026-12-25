# kotisivut

Henkilökohtaiset kotisivut. Tehty [Astrolla](https://astro.build) ja Reactilla, julkaistaan Vercelissä.

Sivu: https://kotisivut-gold.vercel.app (julkaistaan automaattisesti `main`-haarasta)

## Kehitys

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # tyyppitarkistus
npm run build    # tuotantoversio kansioon dist/
```

## Muokkaaminen

- **Tekstit, projektit ja linkit:** `src/data/sivusto.ts`
- **Värit ja asettelu:** `src/styles/sivu.css` (jokaisella vuorokaudenajalla on oma paletti)
- **Maisemakuva:** `src/components/Maisema.astro`
- **React-komponentti:** `src/components/AjanValitsin.tsx`
