# beek-site

Statische Website von beek: https://beekaudio.com (Cloudflare Pages, jeder Push auf `main` geht live).
Zusätzlich weiterhin unter https://foobatz.github.io/beek-site/ (GitHub Pages).

| Seite | Datei | Adresse |
|---|---|---|
| Startseite | `index.html` | `/` |
| Support & FAQ | `support.html` | `/support` |
| Privacy Policy (EN) | `privacy.html` | `/privacy` |
| Datenschutz (DE) | `de/privacy.html` | `/de/privacy` |
| Imprint / Impressum | `imprint.html`, `de/imprint.html` | `/imprint`, `/de/imprint` |

`datenschutz/` leitet auf `/de/privacy` weiter, damit alte Links (z. B. im Google-Zustimmungsbildschirm) funktionieren. Auf Cloudflare übernimmt das `_redirects`.

Die Datenschutzerklärung muss zur App passen: Bei neuen Online-Diensten oder Berechtigungen beide Sprachfassungen anpassen.
Links immer relativ halten (`support.html`, `../style.css`), damit die Seite auch unter `/beek-site/` auf GitHub Pages funktioniert.
