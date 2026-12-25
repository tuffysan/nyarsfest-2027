# Nyårsfest 2027 🎉

En svensk mobilanpassad familjeapp för nyårsafton 31 december 2026.

- **Drinklabbet** – fritt färgval, smakval och egna dekorationer. Recept skapas lokalt efter kombinationen, med alkoholfri grund och separat vuxenversion; verkliga färger kan variera.
- **Pizzaverkstaden** – egen pizza med utökad toppingmeny samt fria ingredienser och ungefärlig mängd per pizza; inköpslistan räknas automatiskt.
- **Lekar och spel** – 15 lekar inklusive de ursprungliga åtta samt gissa smaken, gissa saken i påsen, ritstafett, musik- och filmquiz, nyårsbingo, tidskapsel och 3-kamp. Musikquizet använder musik som en vuxen själv väljer och spelar; webbplatsen innehåller ingen musik.
- **Kvällsplan** – valbara tider, barnens egen nedräkning, utskriftsvänlig meny och gemensam inköpslista.

## Publicera med GitHub Pages

Öppna repositoryts Settings → Pages. Välj Deploy from a branch, main, / (root) och Save.

När publiceringen är klar: https://tuffysan.github.io/nyarsfest-2027/

## Lokal körning

Öppna index.html direkt i en modern webbläsare eller servera filen statiskt. Inga externa paket, API:er eller abonnemang krävs. Receptväljaren använder lokal receptlogik, inte live-webbsökning eller AI.

All data sparas i localStorage i den aktuella webbläsaren. Sidan skickar inte deltagarnamn eller val till någon server. Valen synkroniseras inte mellan enheter. Alkoholfria glas och vuxenglas räknas separat. Vuxna ansvarar för alkohol, ugn, knivar och eventuella allergier.

Regressionstest: `node tests/unit-test.cjs` från repositoryts rot.
