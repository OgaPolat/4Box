# 4BOX

A minimal, mobile-first French vocabulary web app built around four coloured learning boxes.

## Run locally

No installation or build step is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Three sections

1. **4BOX** — the home screen shows only the four boxes and their word counts.
2. **Bibliothèque** — search the 1,000-word B2–C2 collection, filter by level, and add words to Box 1.
3. **Ajouter** — requires the configured access code before showing the personal vocabulary card form.

## Moving words

Open any box to see one large vocabulary card at a time.

- Swipe left: move the current word one box backwards.
- Swipe right: move the current word one box forwards.
- Box 1 is a lower boundary; swiping left keeps the word in Box 1.
- Box 4 is an upper boundary; swiping right keeps the word in Box 4.
- Desktop and accessibility controls provide the same actions.
- The next-word action changes the displayed card without moving it.

## Vocabulary cards

Each card has one French word, an estimated CEFR level, a grammatical category, a French definition, and three French example sentences. There are no English translations. For selected words, 4BOX displays an editorial definition and a second explanation in simpler French. These learner-friendly entries are stored in `data/definitions-fr.js`. Other words use the French Wiktionnaire as a reference source; a dictionary definition is not automatically presented as a simplified explanation. Definitions retrieved from the Wiktionnaire are cached on the device. The CEFR labels are pedagogical estimates, not official classifications of individual words.

**Editorial quality rule:** definitions must be accurate, natural French; the simple explanation must restate the meaning with easier vocabulary (ideally B1–B2); examples must show a plausible use of the word. Do not add an English translation or disguise an unreviewed dictionary extract as a learner-friendly explanation. The editorial dictionary currently starts with a reviewed set of advanced words and is designed to grow progressively.

The initial collection contains 1,000 words:
- 400 B2
- 300 C1
- 300 C2

## Personal words and access-code note

Personal cards can be added after entering the access code configured in `app.js`. The current gate is client-side only because this first version is a static website. It is a convenience barrier, not strong authentication: anyone who can inspect the downloaded JavaScript can find the code. For real privacy, move verification to a server-side endpoint before collecting sensitive content or sharing the app publicly.

Personal cards and learning progress are stored in browser localStorage. Clearing browser data removes them. They do not sync across devices in this version.

## Vocabulary references

- Council of Europe, CEFR level descriptions: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions
- FLELex, graded lexical resource for French learners: https://cental.uclouvain.be/cefrlex/flelex/
- Académie française dictionary: https://www.dictionnaire-academie.fr/
- Wiktionnaire: https://fr.wiktionary.org/

Example sentences are original learner prompts generated from grammatical templates. They are not corpus quotations or individually dictionary-verified attestations. The French Wiktionnaire content is credited on each card and remains subject to its published licence.


## Install 4BOX on a phone

The site includes a web app manifest, platform icons and a service worker.

- **iPhone/iPad:** open the HTTPS site in Safari, tap Share, then choose **Add to Home Screen**. The home-screen icon is supplied by `assets/icons/apple-touch-icon.png`.
- **Android:** open the HTTPS site in Chrome and choose **Install app** or **Add to Home screen**. Chrome uses the icons in `manifest.webmanifest`.
- Open the installed 4BOX icon to use the app in its standalone window.

The service worker caches the application shell and vocabulary file after the first successful visit. Browser and operating-system icon caches can take a little time to refresh; after replacing an already-installed icon, remove the old home-screen shortcut and add the site again if it keeps showing the previous image.
