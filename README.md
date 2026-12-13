# Biblioteca di classe

**Tema:** Biblioteca di classe. Un'app per sfogliare i libri della classe, aggiungerne di nuovi, modificarli, eliminarli
e prenderli in prestito (al massimo tre alla volta).

Costruita con React, TypeScript, Vite, React Router, Tailwind e json-server (come finto backend).

## Come si avvia

```bash
npm install
npm run dev
```

`npm run dev` avvia insieme il front-end (Vite, http://localhost:5173) e json-server con `db.json` (http://localhost:3000).
L'indirizzo del server è nel file `.env` (`VITE_BACKEND_URL=http://localhost:3000`).

Altri comandi: `npm run build` (controllo TypeScript + build), `npm run lint`.

## Livello base: punti fatti

- [x] Libri creati, visti, modificati ed eliminati, sempre sul server (json-server)
- [x] Pagine: lista (`/`), aggiunta (`/books/new`), dettaglio con modifica (`/books/:id`)
- [x] Intestazione su tutte le pagine
- [x] Pagina per un indirizzo che non esiste e per un libro che non esiste
- [x] Un solo form (`BookForm`) per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato:
      titolo e autore vuoti, anno nel futuro (o non valido), pagine che non sono un numero maggiore di zero
- [x] Indicatore di caricamento mentre i dati arrivano; bottoni disabilitati mentre una richiesta è in corso
- [x] Prestiti (Context): massimo tre libri, un libro non disponibile non si prende; se una regola lo impedisce
      si vede il motivo; nella lista si vede quali libri sono già presi; nell'intestazione, su tutte le pagine,
      "In prestito: X su 3"; passando da una pagina all'altra i prestiti restano
- [x] Niente `any`, `npm run build` senza errori

Non fatti: livelli medio e pro (tranne qualche piccola cosa in più, vedi sotto).

## Note

- Il genere (`genreId`) si sceglie solo nel livello medio: i libri nuovi partono con il genere "1" (Romanzo),
  e quando si modifica un libro il suo genere e la sua disponibilità restano quelli che aveva.
- Eliminare un libro che si ha in prestito lo toglie anche dai prestiti.
- Se json-server è spento, la lista e il dettaglio mostrano un messaggio di errore, e un salvataggio o
  un'eliminazione che falliscono lo dicono.
- I prestiti non si salvano: ricaricando la pagina si azzerano (è del livello pro).
