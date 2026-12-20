# 4BOX

A lightweight, mobile-first French vocabulary web app built around a four-box review method.

## Run locally

No build step or package installation is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## First version

- 1,000-word B2–C2 French vocabulary library (seed content is kept in `data/vocabulary.js`).
- Search and filter by CEFR level.
- Add words from the library to Box 1.
- Create personal vocabulary cards with a definition/gloss and three example sentences.
- Four learning boxes, review queue, reveal-and-recall flow, and swipe actions on touch screens.
- Local progress persistence through browser localStorage.
- Responsive layout for desktop and mobile.

## Four-box schedule

A correct recall moves a card forward: Box 1 → Box 2 → Box 3 → Box 4. A missed recall sends it back to Box 1. Review intervals are 1 day, 3 days, 7 days, then 30 days for a card that has already reached Box 4. These are simple defaults and can be tuned after using the app.

## Vocabulary and level notes

The B2/C1/C2 labels are pedagogical estimates, not official labels assigned to every individual word by the CEFR. The CEFR describes language ability through level descriptors rather than one universal mandatory word list. The app's selection is guided by the CEFR vocabulary-range descriptors and research resources for graded French lexical frequency.

Useful references:
- Council of Europe, CEFR level descriptions: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions
- Service-Public.fr, summary of B2/C1/C2 abilities: https://www.service-public.gouv.fr/particuliers/vosdroits/F34739
- FLELex, graded lexical resource for French learners (UCLouvain/CENTAL): https://cental.uclouvain.be/cefrlex/flelex/
- Académie française dictionary: https://www.dictionnaire-academie.fr/
- Wiktionnaire: https://fr.wiktionary.org/

FLELex is a research-based resource that reports normalized lemma frequencies across CEFR levels. Each card includes a concise English gloss and three original example sentences generated from grammatical templates. These sentences are learning prompts, not corpus quotations or individually dictionary-verified attestations; use the linked dictionary references to check exact usage, gender, collocations and nuance. The first release is a practical curated seed and should be refined as learners report awkward or ambiguous examples.

## Data and privacy

Progress and personal cards are stored in this browser only. Clearing browser storage will remove local progress. There is no account system or cloud synchronisation in this first release.

## Hosting

This is a static site. Upload the repository contents to any static web host, or serve the project root from Hostinger. Keep the `data/` folder in the same relative location as `index.html`.
