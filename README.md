# The Living Newspaper

A game by Novita Komalasari

When did Eagle land on the Moon? Before the paper goes to press, student editors restore a launch photograph, calculate the landing time and check the story against NASA’s records.

[Play The Living Newspaper](https://the-living-newspaper-game-by-novita-komalasari-a5v93gthdu.openbot.site/) in English or Indonesian, or download the single HTML file for offline play.

## Try the Apollo 11 demo

1. On the front page, copy or type `APOLLO-11` into **Class code** and choose **Open puzzle**. You can also [start at Photo 1](https://the-living-newspaper-game-by-novita-komalasari-a5v93gthdu.openbot.site/#class-apollo).
2. Select two strips to swap them. Match the rocket and tower to recover the launch date and time.
3. Use the elapsed mission time to choose the landing date and GMT time. Select **Check answer**.

A wrong answer gives a hint about the calculation without revealing the answer. Once both entries are correct, students can follow the full explanation on the timeline and check the NASA archive. To restart Apollo, select **Back to Photo 1** and confirm within four seconds.

Use `WRIGHT-1903` for the first Wright case. Both class editions start fresh and keep personal progress separate. The teacher-created codes in Puzzle maker still work.

## Explore the game

Download `index.html` and open it in a current browser with JavaScript enabled. Choose ID for Indonesian or EN for English. All game code, illustrations, photographs and fonts are embedded. No install, account or API key is required.

- **Proof desk** contains 18 variations built from four Wright flight records. Swap two figures, examine both calculations and correct the proof. Expand the strip below the masthead or open the file with the fragment `#proof-en` or `#proof-id`.
- **Two Missing Seconds** puts the 1903 Wright telegram beside flight data. Restore a drawing, measure a rail, compare distances and reconstruct the report.
- **One Step, Two Dates** asks players to restore Apollo 11 photographs, identify the photographer, check a caption and reconcile two time zones.

Progress stays in local browser storage when available. A fresh browser profile starts at case one. Archive links need internet access. Printing a completed edition depends on browser support. Use **Download newspaper (PDF)** at the end of either edition for a one-page A4 keepsake with clickable sources. These are fixed, language-specific articles. The separate Print button invokes the browser print dialog.

<details>
<summary>Try the first Proof desk case (spoilers)</summary>

1. Open Proof desk. The draft reads 15, 12, 12 and 59 seconds.
2. Select A and B, then **Swap & check**. One note matches at 71 seconds. The other gives 24 instead of 27. The proposed change is rejected.
3. Select A and C instead. Both notes now match. The corrected times are 12, 12, 15 and 59 seconds.
4. Expand **Why not A and B?** to compare the rejected 24 with the correct 27.
5. Check the restored record against the National Park Service link.

The swapped figures and newsroom notes are game elements. The restored measurements come from the archive.
</details>

![The proof desk compares a proposed correction with both editor notes.](proof-desk.png)

## Make a puzzle and play it offline

Open **Puzzle maker** or start at `#maker-en` or `#maker-id`. A teacher enters four different whole numbers from 1 to 999, one for each newsstand. These are classroom examples, independent of the history archive.

1. Enter 18, 24, 30 and 42, or choose **Fill example**. Press **Make puzzle**.
2. Give students the same HTML and code `0GS5-1QTT-24`. The first character is zero. They can type the code on another device in either language and choose **Open puzzle**.
3. The student sees 18, 24, 42 and 30. Try A and B. The sum matches, but the difference is six too high. Choose C and D to pass both checks. Open **Why just one answer?** to check all six possible swaps.

![The sales puzzle with six pairs and a single accepted correction](puzzle-maker.png)

The class code is a reversible representation of four numbers with a checksum for common typing errors. Use invented numbers only. Keep a copy of the code to reopen the puzzle. Custom games do not save scores, send data to a server or generate a PDF. A student with the file can look up how the code works. This activity is for guided practice.

## Take it to class

Expand **Proof desk**. Under the board, **Student sheets** downloads three A4 pages covering all 18 cases. **Teacher notes** downloads a separate worked key. Both are included in the file and follow the language switch. Answers are available to anyone with the HTML, so distribute only the student PDF for an independent exercise. After solving a case, open the comparison below the calculations to discuss a swap that fits only one note.

## How Nexus contributed

During the build week, Codex connected to Fireworks Nexus Auto with the open and closed model option. Nexus helped develop six functions in the inline script named `proof-desk-code` in `index.html`.

- `makePressCases` derives addition and subtraction clues from the archive, simulates swaps and retains clue pairs with exactly one valid correction.
- `pressCheck` tests the proposed swap against both notes without changing the record.
- `explainSwap` calculates the proposed values and signed differences so a student can see why a plausible answer failed.

- `classProof` compares the valid swap to a different swap that passes just one check. It ignores swaps of identical values, selects the smallest discrepancy and resolves ties by row order. The teacher notes use the same examples.
- `makeLesson` uses the generator on classroom data, tests all six pairs and prioritises a single solution with plausible wrong alternatives. The final version shuffles tied candidates deterministically so earlier rows do not always win.
- `lessonCode` encodes and decodes four numbers and checks the remainder modulo 97. The final version uses a restricted base-32 alphabet to avoid ambiguous letters.

Claude Code and Codex also assisted with the editions, bilingual copy, illustrations in code, interface and testing. The game runs the resulting algorithms locally. It has no live AI calls. The 18 cases reuse the same four records with different errors and clues. Puzzle maker uses separate classroom numbers.

## Check the puzzle logic

With Node.js installed, run the following command in the project directory. It checks the class edition codes and Apollo landing hints in both languages. It reads the actual game functions from the HTML and checks 18 cases, both selection orders for all pairs, the original data and the feedback calculations. The test also checks all 18 alternative pairs. It exercises 2,000 sets of custom inputs, 24,000 ordered swaps, code round trips, single-character changes and invalid input. This is a sample of possible class puzzles. No package installation is required.

```sh
node verify.cjs
```

## Sources and credits

- [National Park Service, four powered flights](https://www.nps.gov/places/3-four-powered-flights.htm)
- [National Park Service, Wright brothers](https://www.nps.gov/articles/wright-brothers.htm)
- [National Park Service, fourth flight landing](https://www.nps.gov/places/000/fourth-flight-landing.htm)
- [Library of Congress, first flight and telegram](https://www.loc.gov/collections/wilbur-and-orville-wright-papers/articles-and-essays/collection-highlights/first-flight/)
- [NASA, Apollo 11 mission summary](https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_11a_Summary.htm)
- [NASA, Eagle’s Return](https://science.nasa.gov/resource/eagles-return/)
- [NASA, lunar surface photo archive](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11_eva_thumbs.html)

Photos courtesy of NASA, KSC-69PC-442, AS11-44-6642 and AS11-40-5878. The Wright illustrations and diagrams are reconstructions. This is an independent educational project. No endorsement is implied.

Newsreader and Source Serif 4 are embedded under the SIL Open Font License. Both notices are included.
