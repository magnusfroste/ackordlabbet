# Ackordlabbet – bygg ackordet

Läs ackordbeteckningen och bygg ackordet på pianot: C, Am, G7 och fler. Stjärna och förklaring när ackordet stämmer. Musik åk 7–9.

![Ackordlabbet – bygg ackordet](public/kort.png)

**Spela:** https://ackordlabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/ackordlabbet](https://www.skolappar.org/app/ackordlabbet) · öppen källkod (MIT)

## Om appen

Ackordlabbet visar ett ackord, till exempel Am eller G7. Eleven trycker på tangenterna som ackordet består av och sedan på Klar. Varje tangent spelar sin ton direkt, så ackordet hörs medan det byggs, och Spela spelar de valda tonerna tillsammans.

Rätt svar ger en stjärna och en förklaring som sätter ord på ackordets toner, till exempel att A-moll har liten ters. Ett fel kostar ingen stjärna; efter två fel pulserar rätt tangenter så att eleven kan prova igen.

15 ackord i tre nivåer: treklanger med grundton i C (C, F, G, Am, Em), grundtonen flyttad med svarta tangenter (D, A, E, Bm, Gm) och fyrklanger (G7, C7, Dm7, Am7, Fmaj7). Tränar ackordbeteckningar och grundläggande notkännedom enligt Lgr22, musik åk 7–9.

## Läroplanen

Ackordlabbet följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 7–9 – Musikens verktyg:** Musiksymboler, grafisk notation, ackordbeteckningar och grundläggande notkännedom. (MU.7-9.2.5)

## Om Skolappar

Ackordlabbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Ackordlabbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
