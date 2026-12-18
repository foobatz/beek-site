# beek-site — Projektregeln

- **Deployment & Branches:** Änderungen immer auf den Branch `staging` committen und pushen (nicht direkt auf `main`, ausser der Benutzer verlangt es ausdrücklich). `main` geht direkt auf https://beekaudio.com (Cloudflare Pages) live.
- **Mehrsprachigkeit (EN / DE):** Alle Seiten und Inhalte synchron auf Englisch (Root) und Deutsch (`de/`) pflegen. Auf Deutsch durchgängig Schweizer Rechtschreibung (`ss` statt `ß`) und das informelle „du“ verwenden.
- **Relative Pfade:** Alle HTML-Links, Stylesheets, Bilder, Favicons und Icon-Pfade in `site.webmanifest` relativ halten (`support.html`, `../style.css`, `../favicon.svg`), damit die Website sowohl unter `beekaudio.com` als auch unter `foobatz.github.io/beek-site/` funktioniert. Nur `canonical`, `hreflang` und Open-Graph-/Twitter-URLs bleiben absolut (`https://beekaudio.com/...`).
- **Datenschutz & Zero-Dependency:** Keine Cookies, keine Analyse-/Tracking-Skripte, keine externen Font-CDNs oder Drittanbieter-Tracker einbinden.
