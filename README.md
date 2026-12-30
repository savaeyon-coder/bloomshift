# Bloomshift

Puzzle HTML5 originale di SAVAELYON · Original HTML5 puzzle game by SAVAELYON.

Gioca online / Play online: https://savaeyon-coder.github.io/bloomshift/

## Italiano

**Concetto.** Fai scorrere righe e colonne di un giardino a griglia (i fiori rientrano dal lato opposto) per allineare 3 o più fiori uguali. Le fioriture a cascata moltiplicano il punteggio.

- 12 livelli con difficoltà crescente: griglie da 6x6 a 8x9, da 4 a 6 tipi di fiori, obiettivo di punteggio e mosse limitate.
- Boccioli speciali: 4 fiori in fila creano un Bocciolo che fa fiorire tutta la riga o la colonna; 5 o più creano un Fiore Solare che elimina tutti i fiori di quel colore. Tocca un bocciolo per attivarlo (costa una mossa).
- Ostacoli dal livello 4: rocce (si rompono con una fioritura adiacente) e ghiaccio (si scioglie quando il fiore coperto fa parte di una fioritura).
- Stelle (1–3) in base alle mosse rimaste, selezione livelli, progressi e record salvati in localStorage.
- Pausa (pulsante o Esc/P), interruttore audio, lingua IT/EN.
- Desktop (mouse) e mobile (touch). Nessuna dipendenza esterna, nessun tracciamento.
- Grafica disegnata in codice (Canvas) e SVG originali; suoni generati con WebAudio.
- Link discreto "Supporta il progetto" con gli indirizzi USDC di SAVAELYON.

### Struttura
```
index.html        pagina del gioco
css/style.css     stile e layout responsive
js/game.js        logica di gioco, rendering, audio, testi IT/EN
assets/logo.svg   logo (usato anche come favicon.svg)
LICENSE.txt       licenza
```

### Avvio locale
Apri `index.html` nel browser oppure servi la cartella con un server statico, ad esempio `python3 -m http.server 8000`.

### Personalizzazione
- Livelli: array `LEVELS` in cima a `js/game.js` (colonne, righe, colori, mosse, obiettivo, rocce, ghiaccio).
- Colori e forme dei fiori: array `PALETTE`.
- Testi: oggetto `STR` (it/en).
- Colori dell'interfaccia: variabili CSS in `:root` in `css/style.css`.
- Indirizzi di donazione: in `index.html`, sezione `supportOverlay`.

## English

**Concept.** Slide rows and columns of a grid garden (flowers wrap around to the opposite side) to line up 3 or more matching flowers. Cascading blooms multiply your score.

- 12 levels with rising difficulty: grids from 6x6 to 8x9, 4 to 6 flower types, score goals and limited moves.
- Special buds: 4 in a line create a Bud that blooms across its whole row or column; 5 or more create a Sunflower that clears every flower of its colour. Tap a bud to trigger it (costs one move).
- Obstacles from level 4: rocks (break when a bloom happens next to them) and ice (melts when the covered flower is part of a bloom).
- Stars (1–3) based on remaining moves, level select, progress and best score saved in localStorage.
- Pause (button or Esc/P), sound toggle, IT/EN language.
- Desktop (mouse) and mobile (touch). No external dependencies, no tracking.
- Graphics drawn in code (Canvas) and original SVG; sounds generated with WebAudio.
- Discreet "Support the project" link with SAVAELYON's USDC addresses.

### Customization
- Levels: `LEVELS` array at the top of `js/game.js`.
- Flower colours and shapes: `PALETTE` array.
- Text: `STR` object (it/en).
- UI colours: CSS variables in `:root` in `css/style.css`.

## License
© SAVAELYON. All rights reserved. Free to play, not open source. See LICENSE.txt.
