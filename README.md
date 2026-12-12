# Musikskolan

Jamma i trumrummet, pianoparken eller mixerstudion – eller bygg en hel låt. Allt ljud skapas i webbläsaren, så Musikskolan fungerar utan nät, utan konto och utan spårning.

![Musikskolan](public/kort.png)

**Spela:** https://musikskolan.skolappar.org · **På Skolappar:** [skolappar.org/app/musikskolan](https://www.skolappar.org/app/musikskolan) · öppen källkod (MIT)

## Om appen

Musikskolan är förlåtande app där man skapar ljud, slingor och spelar. Även en dos inspiration till att förstå noter!

## Läroplanen

Musikskolan följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 1–3 – Musicerande och musikskapande:** Komposition med utgångspunkt i inspirationskällor, till exempel bild, rörelse och musik. (MU.1-3.1.3)
- **Musik, åk 1–3 – Musikens verktyg:** Musikaliska byggstenar: puls, rytm, tempo, klang, tonhöjd och dynamik. (MU.1-3.2.4)

## Om Skolappar

Musikskolan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Musikskolan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Vad du kan göra

- **Trumrummet**: bygg ett beat i ett rutnät med 8 trumljud × 16 steg och tre tempon
  (lugn, normal, snabb). Beatet kan sparas.
- **Pianoparken**: spela Do–Do på ett färgkodat piano, spara melodin eller spela *Rytm Hero*.
- **Gitarrgläntan**: spela fritt på strängarna eller spela *Gitarr Hero*.
- **Mixerstudion**: välj en slinga per spår (trummor, bas, melodi, effekter), mixa volymen
  och spara mixen.
- **Låtbyggaren**: lägg ihop delar som intro, vers, refräng, brygga och slut (upp till 10),
  välj tempo, spela upp och spara.
- **Mitt Rum**: dina sparade låtar, stjärnor och märken.
- **Dagens lektion**: åtta korta lektioner, från höga och låga toner till hela skalan,
  med stjärnor och en räknare för dagar i rad.
- **Notskolan**: läs noter på notraderna i fyra nivåer.
- **Gehörslabbet**: högt eller lågt, samma eller olika, och gissa den hemliga tonen.

## Kom igång

```bash
npm install
npm run dev        # utvecklingsserver
npm run build      # produktionsbygge till dist/
npm run build:dev  # bygge i utvecklingsläge
npm run preview    # förhandsgranska bygget
npm run lint       # eslint
```

Docker-bygget använder Node 22.

## Docker

```bash
docker build -t musikskolan .
docker run --rm -p 8080:8080 musikskolan
```

Bygget serveras av nginx med `deploy/nginx.conf`.

## Integritet

- Inget konto, ingen inloggning, inga kakor och ingen analys.
- Inga anrop till externa servrar. Allt ljud syntetiseras lokalt med Tone.js.
- Typsnittet Fredoka följer med appen (`public/fonts/`). Nunito ligger också med som reserv.
- Det enda som sparas finns i `localStorage`:
  - `musicmaker-progress`: stjärnor, märken och sparade låtar
  - `musikskolan-lessons`: klara lektioner och antal dagar i rad

  Rensa webbläsardata så är det borta.

## Struktur

```
index.html                startskärm, metadata
src/
  App.tsx                 routes för alla rum
  pages/                  ett rum per sida (DrumRoom, PianoPark, GuitarGlade,
                          MixerStudio, SongBuilder, MyRoom, Lessons, NoteSchool, EarTraining)
  components/music/       piano, gitarr, trumpad, beatrutnät, rytmspel, mixerspår
  components/learn/       notrader, quizmotor och övningssida
  hooks/useAudio.ts       alla ljud via Tone.js
  hooks/useGameProgress.ts  stjärnor, märken, sparade låtar (localStorage)
  lib/quiz.ts             frågegenerator för lektioner, noter och gehör
  lib/lessons.ts          dagens lektioner och räknaren för dagar i rad
deploy/nginx.conf         nginx-konfiguration för containern
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
