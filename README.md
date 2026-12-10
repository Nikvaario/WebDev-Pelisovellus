# WebDev-Pelisovellus
Ohjelmisto 2 kurssin peliprojelkti

## Pelin idea ja tavoite
Peli on platformer game eli tasohyppely peli.
Pelissä pelaaja kerää kolikoita ja etenee seuraavalle tasolle. 
Pelaajalla on myös elämäpisteet, joita voi menettää, jos ottaa vahinkoa.
Kun pelaaja on menettänyt kaikki elämäpisteensä, pelaaja "kuolee" ja pelattu taso alkaa alusta.
Tavoite on päästä läpi viimeinen taso.

## Ominaisuudet ja toiminnallisuus
- Platformer liikkuminen
- Kolikoiden kerääminen
- Kolme läpikäytävää tasoa
- Mahdollisuuksia täynnä oleva arkku
- Health systeemi
- Pelin tallennus tasojen välissä sekä sen lataaminen ennen pelin alustamita 
- Neljä eri lopetusta

## Tekijät ja työnjako
- Saila: Painovoima, Hitboksit, Ovien logiikka, Tasojen tekeminen, Kolikot ja html
- Sonja: Liikkuminen, Sprite logiikka, Tasojen tekeminen, HP Systeemi ja Arkku
- Niko: Collisionit, Sprite logiikka, Pelilogiikka, Back-end js ja Python ja css

## Käytetyt teknologiat
- Opetusvideomateriaali: https://www.youtube.com/watch?v=Lcdc2v-9PjA
- Ajax toiminnallisuutta varten: https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js
- Grafiikantekoa varten Mappermate: https://mappermate.com/

## Ohjeet pelin käynnistämiselle
Kopioi "WebDev-Pelisovellus" tiedosto tietokoneellesi. Luo tiedostoon virtuaalinen python ympäristö (venv) tai käytä tietokoneella valmiiksi olevaa.
Varmista että ympäristöön on ladattuna flask kirjasto. Kun kirjasto on ladattu, avaa "app.py" tiedosto VSCodessa, ja paina yläoikeasta reunasta "Run python file" tiedostoa.
Tämän jälkeen suuntaa selaimessa sivulle http://127.0.0.1:3000/ jossa pelin pitäisi avautua main menusta.

