# Nyårsfest 2027 🎉

En svensk mobilanpassad familjeapp för nyårsafton 31 december 2026.

- **Drinklabbet** – färg, dekoration, eget namn, alkoholfria recept och separat vuxenversion.
- **Pizzaverkstaden** – egen mat- eller efterrättspizza, val av topping, pizza-ansikten, valfri Mystery Box och pizzamästerskap där alla kan få pris.
- **Lekar och spel** – 14 lekar inklusive charader, färgjakt, familjequiz, memory, dansstopp, gissa smaken, ritstafett, musikquiz med manuell poäng, nyårsbingo, tre-kamp och tidskapsel.
- **Hemliga kuvert** – fem öppningsbara familjeuppdrag i valfri takt, ändringsbara tider och avbockning.
- **Kvällsplan** – valbara tider, barnens egen nedräkning, utskriftsvänlig meny och gemensam inköpslista.

## Publicera med GitHub Pages

Öppna repositoryts Settings → Pages. Välj Deploy from a branch, main, / (root) och Save.

När publiceringen är klar: https://tuffysan.github.io/nyarsfest-2027/

## Lokal körning

Öppna index.html direkt i en modern webbläsare eller servera filen statiskt. Inga externa paket, API:er eller abonnemang krävs.

All data sparas i localStorage i den aktuella webbläsaren. Sidan skickar inte deltagarnamn eller val till någon server. Valen synkroniseras inte mellan enheter. Befintliga sparade drinkar, pizzor och lekar är kompatibla med den utökade familjeversionen. Musikquiz använder musik som en vuxen själv väljer och spelar från en tillåten källa; appen innehåller ingen musik. Alkoholfria glas och vuxenglas räknas separat. Vuxna ansvarar för alkohol, ugn, knivar och eventuella allergier.

## Regressionstest

Kör `node tests/unit-test.cjs` från repositoryts rot. Testet kontrollerar bland annat mat- och efterrättspizzornas inköpsmängder, mocktails, kuvert, prisutdelning, bingo och poängräkning.
