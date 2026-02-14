# Viaggi Mappe

Sito personale per raccontare itinerari reali attraverso:
- Mappe My Maps
- Micro-note
- Percorsi vissuti

## Architettura

- `app/` → configurazione router
- `pages/` → pagine (composizione)
- `features/trips/` → dominio viaggi
- `shared/` → componenti riutilizzabili
- `public/images` → asset statici

## Aggiungere un viaggio

1. Creare un file in `features/trips/data/trips/`
2. Importarlo in `trips.index.ts`
3. Aggiungere immagini in `public/images/<slug>/`

## Stack

- Vite
- React 19
- TypeScript
- React Router
