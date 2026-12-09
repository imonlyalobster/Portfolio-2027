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

## Sezione sport: dati Strava aggiornati ogni giorno

I numeri della sezione "Oltre il lavoro" (pagina Progetti) vengono da `assets/data/strava.json`.
Il workflow `.github/workflows/strava-sync.yml` gira due volte al giorno, alle 04:17 e alle 20:47 UTC (la sera alle 21:47 in Italia; GitHub può avviarlo con un po' di ritardo). Legge da Strava le attività dell'anno in corso, ricalcola i totali e, se sono cambiati, fa un commit del file: il sito si aggiorna da solo.
I **record personali** (`prs`, in secondi) non arrivano dall'API: si modificano a mano nello stesso file.

### Attivazione (una volta sola)

1. Vai su https://www.strava.com/settings/api e crea un'applicazione. Nel campo *Authorization Callback Domain* scrivi `localhost`. Annota **Client ID** e **Client Secret**.
2. Apri nel browser questo indirizzo, dopo aver sostituito `CLIENT_ID` con il tuo:
   `https://www.strava.com/oauth/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http://localhost&approval_prompt=force&scope=read,activity:read_all`
   Autorizza. La pagina che si apre darà errore, è normale: copia dalla barra degli indirizzi il valore dopo `code=`.
3. Scambia il codice con il refresh token (da un terminale):
   ```bash
   curl -X POST https://www.strava.com/oauth/token -d client_id=CLIENT_ID -d client_secret=CLIENT_SECRET -d code=CODICE -d grant_type=authorization_code
   ```
   Nella risposta copia il valore di `refresh_token`.
4. Su GitHub: **Settings → Secrets and variables → Actions → New repository secret**. Crea tre secret: `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `STRAVA_REFRESH_TOKEN`.
5. Avvia il primo aggiornamento: **Actions → Strava daily sync → Run workflow**.

Finché i secret non ci sono, il workflow termina senza errori e il sito mostra l'ultima fotografia salvata.

## Side project

Si modificano in `assets/js/i18n.js` → `side.items`, in ogni lingua. Ogni progetto ha `when`, `title`, `text`, `tags` e un `link` facoltativo.
