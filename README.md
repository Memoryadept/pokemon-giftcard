# Pokémon-joulu

Suomenkielinen joululahjakortti, jonka voi avata fyysiseen Pokémon-korttiin kiinnitetystä QR-koodista. Sivusto käyttää Viteä, TypeScriptiä, CSS:ää ja itse piirrettyä SVG-pikselitaidetta. Se ei tarvitse taustapalvelua, käyttäjätilejä tai ajonaikaisia kirjastoja.

## Muokkaa lahjaa

Tiedostossa `src/gift.ts` voit muokata vastaanottajan nimeä, joulutervehdystä ja lahjan kuvausta. Jos nimi jätetään tyhjäksi, tervehdys on ”Hyvää joulua!”. Tervehdykseen voi lisätä rivinvaihdon merkinnällä `\n`.

Pakkauksen avaaminen ei ole pääsynhallintaa: lahjan teksti näkyy julkaistun sivuston lähdekoodissa. Älä lisää sivulle yksityisiä tietoja tai lunastuskoodeja. `noindex` ei suojaa sivua ulkopuolisilta.

## Musiikki

Sivusto yrittää käynnistää *Pokémon Christmas Bash* -kappaleen heti, kun QR-linkki avataan. Jos selain estää automaattisen toiston, musiikki alkaa **Avaa pakkaus**- tai **Musiikki**-painikkeesta. **Musiikki**-painikkeella voi myös keskeyttää toiston.

Julkaistava äänitiedosto on `public/pokemon-christmas-bash.mp3`. Jos haluat vaihtaa kappaleen, lisää käyttöön sallittu äänitiedosto `public/`-kansioon ja muuta `musicFile`-asetusta tiedostossa `src/gift.ts`. Tyhjällä asetuksella **Musiikki**-painike soittaa selaimen tuottaman oman sävelmän. Varmista ennen julkaisua, että sinulla on lupa jakaa käyttämäsi äänitiedosto.

## Paikallinen kehitys

Käytä Node.js:n tuettua versiota (vähintään 20.19 tai 22.12).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm run build` tekee TypeScript-tarkistuksen ja kokoaa sivuston `dist/`-kansioon. `npm run preview` on paikallinen esikatselu, ei julkaisupalvelin.

## Julkaisu ja QR-koodi

1. Lataa `dist/`-kansion **sisältö** staattiselle palvelimelle tai määritä palvelu ajamaan `npm ci && npm run build` ja julkaisemaan `dist/`.
2. Avaa lopullinen HTTPS-osoite. Sivusto toimii myös alihakemistossa. Käytä alihakemiston osoitteessa loppukauttaviivaa, esimerkiksi `https://example.com/joulu/`.
3. Luo QR-koodi juuri tuolle osoitteelle. Skannaa testituloste puhelimen kameralla ja tarkista nimi, lahjan sisältö ja musiikki ennen koodin kiinnittämistä korttiin.

## Tarkistus ennen lahjan antamista

Pyyhkäise puhelimella vaakasuunnassa tai käytä **Selaa maisemaa** -liukusäädintä. Varmista, että vain taustamaisema liikkuu ja että pystysuuntainen vieritys toimii edelleen.

Avaa sivu iOS Safarilla ja Android Chromella. Kokeile pakkauksen avaamista kosketuksella ja näppäimistöllä. Tarkista, että lumihiutalepainike pysäyttää lumisateen ja Articunon lennon ja että käyttöjärjestelmän vähennetyn liikkeen asetus estää myös avaamisanimaation. Tarkista VoiceOverilla tai TalkBackilla, että huomio siirtyy tervehdykseen ja lahjan kuvaus seuraa sitä. Testaa myös musiikin käynnistys ja pysäytys sekä yksi QR-skannaus mobiilidatalla.
