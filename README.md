# AZ Apps Labs – Website

Statische Website für GitHub Pages: Startseite mit 3D-Szene, eine Detailseite pro App, Impressum und Datenschutz, alles auf Deutsch und Englisch.

## Aufbau

```
build.mjs          erzeugt alle HTML-Seiten in docs/
src/apps.mjs       Texte, Preise, Screenshots der Apps (DE + EN)
src/site.mjs       Kontaktdaten, allgemeine Texte, Impressum, Datenschutz
docs/              die fertige Website (das veröffentlicht GitHub Pages)
  assets/css/      Styles
  assets/js/       Seitenlogik und 3D-Szene (Three.js)
  assets/vendor/   Three.js (lokal, keine externen Dienste)
  assets/fonts/    Manrope, JetBrains Mono (lokal)
  assets/apps/     Icons und Screenshots pro App
```

Die HTML-Dateien in `docs/` nicht von Hand ändern: Texte in `src/` anpassen und dann neu bauen:

```bash
node build.mjs
```

Vorschau lokal:

```bash
cd docs && python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Neue App hinzufügen

1. In `src/apps.mjs` einen Eintrag kopieren und anpassen (slug, Name, Farben, Texte, Preise, FAQ).
2. Icon und Screenshots nach `docs/assets/apps/<slug>/` legen (WebP, Handy ca. 720 px breit, Querformat ca. 1280 px).
3. `node build.mjs` ausführen.

Datenschutzseite vor der App-Seite: Die Stores wollen die Adresse schon beim Einreichen. Dafür genügt `src/privacy/<slug>.html` mit `data-app="Name"` in der ersten `<section>`. Die Seite steht dann unter `/apps/<slug>/privacy/`, aber nichts verlinkt darauf, und in der Sitemap fehlt sie. Mit dem Eintrag in `src/apps.mjs` wird sie eine normale Seite.

Store-Link freischalten: beim jeweiligen Store `live: true` setzen und die URL eintragen.

## Veröffentlichen

Jeder Merge nach `main` geht von selbst live: `.github/workflows/deploy.yml` baut die Seite aus `src/` und veröffentlicht sie auf https://azappslabs.com. Das dauert etwa eine Minute. Pull Requests werden nur gebaut, nicht veröffentlicht.

Die Einstellung dazu steht in **Settings → Pages → Source: GitHub Actions**. Von Hand neu veröffentlichen: **Actions → Deploy website → Run workflow**.

## Eigene Domain (z. B. bei Namecheap)

1. In `src/site.mjs` `url` und `domain` eintragen (z. B. `https://azappslabs.com` und `azappslabs.com`), dann `node build.mjs`. Dadurch entsteht `docs/CNAME`.
2. Bei Namecheap unter **Advanced DNS**:
   - vier **A Records** für `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - ein **CNAME Record** für `www` → `<github-name>.github.io`
3. In GitHub unter **Settings → Pages → Custom domain** die Domain eintragen und **Enforce HTTPS** aktivieren.
4. Für die Play Console: Domain in der **Google Search Console** mit `azapps.labs@gmail.com` bestätigen, dann in der Play Console die Website-Verifizierung anfragen.

## Noch offen

- DeadlineGuard: Icon ist ein Platzhalter (`docs/assets/apps/deadlineguard/icon.svg`), Screenshots fehlen noch, Preis 2,99 € bitte bestätigen.
- Impressum: USt-IdNr. ergänzen, sobald sie vom Bundeszentralamt für Steuern da ist (`src/site.mjs`).
- Comet: Der Microsoft-Store-Link funktioniert erst nach der Veröffentlichung.
- Sofaro und DeadlineGuard: Google-Play-Links freischalten, sobald die Apps live sind.

## Lizenzen

- Three.js: MIT (`docs/assets/vendor/three-LICENSE.txt`)
- Manrope, JetBrains Mono: SIL Open Font License
