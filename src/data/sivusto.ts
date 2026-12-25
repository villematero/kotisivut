// Kaikki sivuston tekstit ovat tässä tiedostossa. Korvaa esimerkit omillasi.

export const sivusto = {
  nimi: 'Oma Nimi',
  otsikko: 'Hei, olen Oma Nimi',
  esittely: 'Kirjoita tähän yhdellä tai kahdella lauseella, kuka olet ja mitä teet.',
  kuvaus: 'Oma Nimi: kotisivut, projektit ja yhteystiedot.',

  minusta: [
    'Tähän tulee pidempi esittely: mistä tulet, mitä teet juuri nyt ja mikä sinua kiinnostaa.',
    'Toinen kappale voi kertoa vaikka työstäsi, opinnoistasi tai siitä, mitä teet vapaa-ajalla.',
  ],

  projektit: [
    {
      nimi: 'Ensimmäinen projekti',
      kuvaus: 'Mitä teit, kenelle ja mikä siitä teki kiinnostavan.',
      tekniikat: ['Astro', 'React'],
      linkki: '',
    },
    {
      nimi: 'Toinen projekti',
      kuvaus: 'Lyhyt kuvaus riittää. Linkin voi lisätä, kun projekti on julkinen.',
      tekniikat: ['TypeScript'],
      linkki: '',
    },
    {
      nimi: 'Kolmas projekti',
      kuvaus: 'Projekteja voi lisätä ja poistaa vapaasti, asettelu mukautuu.',
      tekniikat: ['Suunnittelu'],
      linkki: '',
    },
  ],

  yhteys: {
    teksti: 'Kerro tässä, millaisista asioista sinulle kannattaa kirjoittaa.',
    // Esimerkiksi { nimi: 'Sähköposti', osoite: 'mailto:nimi@example.com' }
    linkit: [
      { nimi: 'Sähköposti', osoite: 'mailto:nimi@example.com' },
      { nimi: 'GitHub', osoite: 'https://github.com/' },
      { nimi: 'LinkedIn', osoite: 'https://www.linkedin.com/' },
    ],
  },
};
