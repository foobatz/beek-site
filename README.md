# beek-site

Statische, zweisprachige Website (EN / DE) von beek: https://beekaudio.com (Cloudflare Pages, jeder Push auf `main` geht live; Änderungen werden zuerst auf den Branch `staging` gepusht).
Zusätzlich weiterhin unter https://foobatz.github.io/beek-site/ (GitHub Pages).

| Seite | Englisch | Deutsch |
|---|---|---|
| Startseite | `index.html` (`/`) | `de/index.html` (`/de/`) |
| Support & FAQ | `support.html` (`/support`) | `de/support.html` (`/de/support`) |
| Privacy / Datenschutz | `privacy.html` (`/privacy`) | `de/privacy.html` (`/de/privacy`) |
| Imprint / Impressum | `imprint.html` (`/imprint`) | `de/imprint.html` (`/de/imprint`) |

## Weiterleitungen & Assets

- `datenschutz/` leitet auf `/de/privacy` weiter, damit alte Links (z. B. im Google-Zustimmungsbildschirm) funktionieren. Auf Cloudflare übernimmt das `_redirects`.
- Web-Assets (Favicons, Apple Touch Icon, Android/PWA-Icons, `site.webmanifest`, `og-image.png`) liegen im Root; die SVG-Logos und das App-Icon liegen in `assets/`.

## Hinweise zur Pflege

- Inhalte und Datenschutzerklärung müssen in beiden Sprachfassungen (EN und DE, Schweizer Rechtschreibung mit `ss`) synchron gehalten werden.
- Links und Asset-Pfade (auch in `site.webmanifest`) immer relativ halten (`support.html`, `../style.css`, `../favicon.svg`), damit die Seite auch unter `/beek-site/` auf GitHub Pages funktioniert. Nur `canonical`, `hreflang` und Open-Graph-URLs bleiben absolut (`https://beekaudio.com/...`).
