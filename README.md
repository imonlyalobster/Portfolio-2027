# Mattia Piraccini — sito personale

Sito statico (Jekyll, pubblicato da GitHub Pages) con 4 pagine: **Home**, **Esperienza**, **Progetti**, **Insights** (blog + contatti).
Switch lingua **ITA / SPA / ENG**, tema chiaro/scuro, grafici interattivi (radar, torta, istogrammi) e bottone **Scarica CV** (PDF generato dalla stampa del browser nella lingua scelta).

## Aggiungere un articolo (un solo file)

Crea **un file** in `_posts/` chiamato `AAAA-MM-GG-titolo.md`:

```markdown
---
title: "Titolo dell'articolo"
description: "Riassunto di una riga mostrato nell'elenco."
lang: it          # it | en | es  (default: it)
tags: [IT Strategy, DORA]
---

Testo in **Markdown**.
```

Fai commit su `main`: GitHub Pages ricostruisce il sito e l'articolo appare in `/blog/`.
L'elenco mostra gli articoli nella lingua selezionata (con l'opzione "tutte le lingue").
Si può fare anche dal browser: GitHub → cartella `_posts` → **Add file → Create new file**.

## Altre modifiche comuni

| Cosa | Dove |
|---|---|
| Testi in IT/ES/EN, dati dei grafici | `assets/js/i18n.js` |
| Email, telefono, LinkedIn | `_config.yml` → `contacts` |
| Indirizzo del sito | `_config.yml` → `baseurl` (ora `/Portfolio-2027`; vuoto se il repo si chiama `imonlyalobster.github.io`) |
| Foto profilo | carica `assets/img/profile.jpg` (quadrata): sostituisce automaticamente il monogramma "MP" |
| Colori / layout | `assets/css/style.css` |

## Pubblicazione

1. Repo chiamato `<utente>.github.io` → **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
2. Se il repo ha un altro nome (es. `portfolio`), imposta `baseurl: "/portfolio"` in `_config.yml`.

## Anteprima e controlli in locale

```bash
gem install jekyll && jekyll serve
```

```bash
node tests/check.js http://127.0.0.1:4000/Portfolio-2027 screenshots
```

Lo script (Playwright) fa screenshot a 390 / 768 / 1440 px in tutte le lingue, verifica overflow orizzontale, grafici disegnati, switch lingua/tema, generazione CV e che ogni link interno risponda 200.
