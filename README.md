# Pokémon-joulu

Suomenkielinen joululahjakortti, jonka voi avata fyysiseen Pokémon-korttiin kiinnitetystä QR-koodista. Sivusto käyttää Viteä, TypeScriptiä, CSS:ää ja itse piirrettyä SVG-pikselitaidetta. Se ei tarvitse taustapalvelua, käyttäjätilejä tai ajonaikaisia kirjastoja.

## Muokkaa lahjaa

Tiedostossa `src/gift.ts` voit muokata vastaanottajan nimeä, joulutervehdystä ja lahjan kuvausta. Jos nimi jätetään tyhjäksi, tervehdys on ”Hyvää joulua!”. Tervehdykseen voi lisätä rivinvaihdon merkinnällä `\n`.

Pakkauksen avaaminen ei ole pääsynhallintaa: lahjan teksti näkyy julkaistun sivuston lähdekoodissa. Älä lisää sivulle yksityisiä tietoja tai lunastuskoodeja. `noindex` ei suojaa sivua ulkopuolisilta.

## Musiikki

Musiikki alkaa vain **Musiikki**-painikkeesta. Oletuksena soi selaimen tuottama oma retropelimäinen sävelmä, ei Littleroot Townin tunnusmusiikki.

Jos sinulla on oikeus käyttää ja julkaista omaa Littleroot Town -äänitiedostoasi, lisää se `public/`-kansioon ja aseta esimerkiksi `musicFile = 'littleroot-town.mp3'` tiedostossa `src/gift.ts`. Tiedosto kopioituu julkaisupakettiin ja soi oletussävelmän tilalla. Jätä asetus tyhjäksi, jos haluat käyttää oletussävelmää.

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

Avaa sivu iOS Safarilla ja Android Chromella. Kokeile pakkauksen avaamista kosketuksella ja näppäimistöllä sekä käyttöjärjestelmän vähennetyn liikkeen asetuksella. Tarkista VoiceOverilla tai TalkBackilla, että huomio siirtyy tervehdykseen ja lahjan kuvaus seuraa sitä. Testaa myös musiikin käynnistys ja pysäytys sekä yksi QR-skannaus mobiilidatalla.
