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

### GitHub Pages

1. Vie projekti GitHub-repositorioon, jossa Pages on käytettävissä. Valitse **Settings → Pages → Build and deployment → Source → GitHub Actions**. Varmista ennen julkaisua, että lahjan tiedot ja äänitiedosto saavat olla julkisia.
2. Avaa **Actions → Publish gift and create QR code → Run workflow**. Työnkulku julkaisee sivun, tarkistaa julkisen HTTPS-osoitteen ja muodostaa QR-koodin juuri siihen osoitteeseen.
3. Lataa työnkulun **Artifacts**-osiosta `pokemon-joulu-qr`. Se sisältää tulostettavat SVG- ja PNG-tiedostot. Säilytä koodin valkoiset reunat, ja skannaa testituloste oikealla puhelimella ennen kiinnittämistä korttiin.

### Muu staattinen palvelin

Lataa `dist/`-kansion **sisältö** palvelimelle tai määritä palvelu ajamaan `npm ci && npm run build` ja julkaisemaan `dist/`. Jos sivusto on alihakemistossa, käytä kanonista osoitetta, jossa on loppukauttaviiva. Kun osoite toimii julkisesti, luo QR-koodi korvaamalla esimerkkiosoite oikealla osoitteella:

```sh
npx --yes --package=qrcode@1.5.4 qrcode -t svg -e Q -q 4 -o pokemon-joulu-qr.svg https://example.com/joulu/
```

Älä tulosta paikalliseen esikatseluun tai väliaikaiseen osoitteeseen osoittavaa koodia.

## Tarkistus ennen lahjan antamista

Pyyhkäise puhelimella vaakasuunnassa tai käytä **Selaa maisemaa** -liukusäädintä. Varmista, että vain taustamaisema liikkuu ja että pystysuuntainen vieritys toimii edelleen.

Avaa sivu iOS Safarilla ja Android Chromella. Kokeile pakkauksen avaamista kosketuksella ja näppäimistöllä. Tarkista, että lumihiutalepainike pysäyttää lumisateen ja Articunon lennon ja että käyttöjärjestelmän vähennetyn liikkeen asetus estää myös avaamisanimaation. Tarkista VoiceOverilla tai TalkBackilla, että huomio siirtyy tervehdykseen ja lahjan kuvaus seuraa sitä. Testaa myös musiikin käynnistys ja pysäytys sekä yksi QR-skannaus mobiilidatalla.
