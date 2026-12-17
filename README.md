# DIGITAL STARTER — sito didattico

Progetto web Next.js per il corso DIGITAL STARTER di Città Lab.

## Cosa contiene

- Homepage cinematografica con palette indaco, viola e ciano.
- Logo ufficiale fornito per il progetto, con animazione lenta e alone luminoso.
- Navbar globale riutilizzabile, con hover Liquid Glass e menu mobile.
- Pagina dei moduli e pagine introduttive per ogni percorso.
- Visualizzatore di lezioni interattive: navigazione avanti/indietro, barra di avanzamento e tasti freccia.
- Testi delle diapositive ricavati dalle presentazioni originali.
- Locandina del corso nella sezione progetto.
- Materiali originali conservati separatamente in `materiali-originali/`.

## Percorsi

1. Fondamenti di informatica e conoscenza del computer
2. Utilizzo della tastiera
3. Internet e sicurezza
4. Comunicazione digitale e netiquette
5. Microsoft 365: Word, Excel e PowerPoint
6. Intelligenza artificiale — approfondimento aggiuntivo

I primi cinque percorsi corrispondono agli incontri del programma. L'AI è separata come approfondimento aggiuntivo, perché nel materiale originale compare come sezione extra della presentazione Office.

## Avvio su Kali Linux / Linux

1. Estrai lo ZIP.
2. Apri un terminale dentro la cartella `DIGITAL-STARTER-WEB`.
3. Esegui:

```bash
npm install
npm run dev
```

4. Apri `http://localhost:3000`.

Per creare la versione di produzione:

```bash
npm run build
npm run start
```

## Struttura principale

- `app/` — pagine Next.js e layout globale
- `components/` — navbar e visualizzatore lezioni
- `data/modules.json` — programma e descrizioni dei moduli
- `data/lessons.json` — testi delle diapositive estratti dalle presentazioni
- `public/images/` — logo e locandina
- `materiali-originali/` — presentazioni e archivi originali, non esposti come pagine pubbliche

## Navigazione

- `/` — homepage
- `/moduli` — elenco dei percorsi
- `/moduli/01` … `/moduli/06` — introduzione del singolo modulo
- `/lezioni/01` … `/lezioni/06` — visualizzatore delle diapositive

## Note importanti

- Il sito non richiede account e non usa database.
- La barra di avanzamento della lezione è solo temporanea: non registra né salva i progressi.
- I testi visibili sono estratti dai contenuti delle presentazioni per creare schermate web. Le animazioni, le immagini e alcuni layout delle slide PowerPoint originali non vengono riprodotti uno a uno.
- Gli archivi originali sono inclusi nella cartella `materiali-originali/archivi`. Le eventuali guide e soluzioni per docenti restano fuori da `public/`, quindi non vengono pubblicate come download dal sito.
- Prima della pubblicazione su Vercel, eseguire `npm run build` e verificare tutte le lezioni su desktop e smartphone.
