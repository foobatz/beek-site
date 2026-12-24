# beek-site

Statische, fünfsprachige Website (**EN / DE / FR / IT / ES**) von beek: https://beekaudio.com (Cloudflare Pages, jeder Push auf `main` geht live; Änderungen werden zuerst auf den Branch `staging` gepusht).
Zusätzlich weiterhin unter https://foobatz.github.io/beek-site/ (GitHub Pages).

| Seite | Englisch (Root) | Deutsch (`de/`) | Französisch (`fr/`) | Italienisch (`it/`) | Spanisch (`es/`) |
|---|---|---|---|---|---|
| Startseite | `index.html` (`/`) | `de/index.html` (`/de/`) | `fr/index.html` (`/fr/`) | `it/index.html` (`/it/`) | `es/index.html` (`/es/`) |
| Support & FAQ | `support.html` (`/support`) | `de/support.html` (`/de/support`) | `fr/support.html` (`/fr/support`) | `it/support.html` (`/it/support`) | `es/support.html` (`/es/support`) |
| Datenschutz | `privacy.html` (`/privacy`) | `de/privacy.html` (`/de/privacy`) | `fr/privacy.html` (`/fr/privacy`) | `it/privacy.html` (`/it/privacy`) | `es/privacy.html` (`/es/privacy`) |
| Impressum | `imprint.html` (`/imprint`) | `de/imprint.html` (`/de/imprint`) | `fr/imprint.html` (`/fr/imprint`) | `it/imprint.html` (`/it/imprint`) | `es/imprint.html` (`/es/imprint`) |

Landingpages für die Google-Suche (alle fünf Sprachen, gegenseitig per `hreflang` verknüpft):

| Thema | EN | DE | FR | IT | ES |
|---|---|---|---|---|---|
| FLAC | `/flac-player-iphone/` | `/de/flac-player-iphone/` | `/fr/lecteur-flac-iphone/` | `/it/lettore-flac-iphone/` | `/es/reproductor-flac-iphone/` |
| NAS | `/nas-music-player-iphone/` | `/de/nas-musikplayer-iphone/` | `/fr/lecteur-musique-nas-iphone/` | `/it/lettore-musicale-nas-iphone/` | `/es/reproductor-musica-nas-iphone/` |
| Cloud | `/cloud-music-player-iphone/` | `/de/cloud-musikplayer-iphone/` | `/fr/lecteur-musique-cloud-iphone/` | `/it/lettore-musicale-cloud-iphone/` | `/es/reproductor-musica-nube-iphone/` |
| Playlist-Import | `/import-playlists-iphone/` | `/de/playlists-importieren-iphone/` | `/fr/importer-playlists-iphone/` | `/it/importare-playlist-iphone/` | `/es/importar-playlists-iphone/` |

Neue Seiten immer auch in `sitemap.xml` eintragen.

## Weiterleitungen & Assets

- `datenschutz/` leitet auf `/de/privacy` weiter, damit alte Links (z. B. im Google-Zustimmungsbildschirm) funktionieren. Auf Cloudflare übernimmt das `_redirects`.
- `404.html` (auch in `de/`, `fr/`, `it/`, `es/`) ist die Fehlerseite („Hidden Track“) und liefert auf Cloudflare den Status 404. Ihre Links beginnen als einzige mit `/`, weil sie unter jeder Adresse erscheinen kann.
- Web-Assets (Favicons, Apple Touch Icon, Android/PWA-Icons, `site.webmanifest`, `og-image.png`) liegen im Root; die SVG-Logos und das App-Icon liegen in `assets/`.

## Hinweise zur Pflege

- Inhalte und Datenschutzerklärung müssen in allen fünf Sprachfassungen (EN, DE, FR, IT, ES) synchron gehalten werden; auf Deutsch gilt durchgängig Schweizer Rechtschreibung (`ss`).
- Layouts und CSS folgen dem **Mobile-First-Ansatz** (`@media (min-width: ...)`).
- Links und Asset-Pfade (auch in `site.webmanifest`) immer relativ halten und ohne `.html` schreiben (`support`, Startseite `./`, `../style.css`, `../icon.svg`), damit die Seite auch unter `/beek-site/` auf GitHub Pages funktioniert. Nur `canonical`, `hreflang` und Open-Graph-URLs bleiben absolut (`https://beekaudio.com/...`).
- Strukturierte Daten (JSON-LD) stehen im `<head>` der Startseiten (App) und der Support-Seiten (FAQ). Wer eine FAQ-Antwort ändert, passt den Text dort in derselben Sprache mit an. Preis oder Abo (`offers`) bewusst nicht angeben.
- Smart App Banner: im `<head>` auskommentiert vorbereitet, beim App-Store-Start in allen Seiten `APP_ID_HIER` ersetzen und den Kommentar entfernen.
