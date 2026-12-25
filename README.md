# Urdu

Urdu is a set of story lessons for children aged 8 to 12 who hear Urdu at home but read English more easily. In a truck-paint yard on a hill road, children read wobbly notes to find out who writes them. It is a first look that builds ideas children meet later at O Level and IGCSE.

Part of Learn with Famza: https://ansmou.github.io/learnwithfamza/

## Good to know

- It is a set of plain web pages. There is no server, no account and no tracking.
- Progress is saved only in the browser on the device (localStorage).
- It gives a first grounding in the ideas. It does not cover a full syllabus.
- The Urdu is everyday Urdu, with a reading help in English letters. Every word was checked against dictionaries. No Urdu teacher has read it yet.
- The Urdu letters are Noto Nastaliq Urdu, under the SIL Open Font License (fonts/NASTALIQ-LICENCE.txt).
- There is no Urdu voice in the app. Home activities ask a grown-up who speaks Urdu to say the words.

## Run it on your own computer

From the folder above this one:

    python -m http.server 8000

Then open http://localhost:8000/urdu-lab/ in a browser.

## Build and check

The tools live in the Story Lab `tools` folder.

    node sync-engine.js --check <path to this folder>
    python build.py <path to this folder>

`build.py` stamps a new version, writes `index.html`, `manifest.webmanifest` and `sw.js`, then runs the checker.
Edit `lab.json` for the title and description. Do not edit the generated files by hand.

## Copyright

See [NOTICE.md](NOTICE.md).
