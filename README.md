# How to run the Fount (GCSE Psychology revision site)

This page explains how to look after the site without needing to write code. Everything here is done in a web browser on github.com, so you don't need to install anything.

**The live site:** https://mrstwakefield.github.io/Mr-Wakefields-GCSE-Revision/

---

## The short version

| I want to… | Do this |
|---|---|
| Fix a typo or change a card | Use the **card editor** (see [Changing cards](#changing-cards)) |
| Add or remove a card | Use the **card editor** |
| Put in next year's exam dates | Edit the **SCHOOL CALENDAR** (see [Dates](#dates-what-happens-by-itself-and-what-to-check)) |
| Change holidays or term dates | Edit the **SCHOOL CALENDAR** |
| See which questions the class gets wrong | Teacher page → **🎯 Do now**, or open your Google Sheet |
| Undo a change that broke something | See [If something goes wrong](#if-something-goes-wrong) |

The site keeps working on its own from year to year. Students move up from Year 10 to Year 11 by themselves every September, and every date it needs is worked out automatically if you don't type one in.

---

## Changing cards

1. On the site, open the **teacher page** (add `?teacher` to the address) and type your passcode.
2. Click **✏️ Edit cards**. (Or go straight to `…/Mr-Wakefields-GCSE-Revision/editor.html`.)
3. Search for the card, click it, change it and click **Save change**. You can also click **+ New card** or **Remove card**.
   - **Wrong options** are what students see in multiple choice. Fill in all three, or leave all three empty and the site picks them.
   - **Explanation** is the "why" students see after answering. Leave it empty to switch it off for that card.
   - The editor warns you about mistakes, such as an empty answer, a repeated question or an emoji that old school computers can't show.
4. Your changes are kept in that browser until you're ready, so you can do a few at a time over several days.
5. When you've finished, click **Get the files to upload**. The editor gives you `content.js` and `index.html` to download, with step-by-step instructions. In short:
   - go to https://github.com/mrstwakefield/Mr-Wakefields-GCSE-Revision
   - click **Add file → Upload files**, drag in both files and click **Commit changes**.
6. The live site updates within a few minutes. Back in the editor, click **Throw away all changes** so it starts fresh next time.

**Good to know:**
- Removing a card is safe. Students' progress on it is simply ignored, and its number is never reused.
- The exam-skills cards, the scenario cards (numbers 7001 and up) and the extra research methods cards (7501 and up) aren't in the editor. They're in `card-data.js` and `index.html`.

---

## Dates: what happens by itself, and what to check

All school dates are in one place: the **SCHOOL CALENDAR** near the top of `index.html`.

**What happens automatically:**
- **Year groups.** On 1 September every Year 10 becomes Year 11 and gets a "Welcome to Year 11" message. Their progress, themes and pet all come with them. A save remembers which summer the student sits their GCSE (their "class").
- **If a date isn't typed in, the site works it out:**
  - GCSE Paper 1 on the second Monday in May, Paper 2 a week later.
  - Year 11 mocks on the first two Fridays of December.
  - The Year 10 Perception test on the third Tuesday of December.
  - Results day on the third Thursday in August.
  - Holidays and terms from the usual English school year, including Easter, which moves each year.
- **Things that follow from the exam date:** the exam countdown, the "learn every card by…" target (10 days before Paper 1), the final-countdown XP boost, the mock XP boost, the time capsule and results day.
- **Topic unlocks.** The order topics join each year's games (the `SCHEDULE` just below the calendar) uses day and month only, so it repeats every year.

**What to check each summer (10 minutes):**
1. **The GCSE exam dates**, once the exam board publishes them. Add a line for the new class, e.g. `2028: ["2028-05-15", "2028-05-22"],`.
2. **Mock dates**, if they're not the first two Fridays of December.
3. **Holidays and terms**, if your school's dates are very different from the usual pattern. This only matters for streaks (days off in holidays don't break them) and the end-of-term report.

**How to edit the calendar on GitHub:**
1. Open https://github.com/mrstwakefield/Mr-Wakefields-GCSE-Revision/blob/main/index.html
2. Click the ✏️ pencil (Edit this file).
3. Press Ctrl+F and search for `SCHOOL CALENDAR`.
4. Change the dates. Keep the exact format: quotes, commas and square brackets, with dates as `"YYYY-MM-DD"`.
5. Click **Commit changes**.

The automatic checks (below) test the calendar every time, so a typo gets caught.

**Other dates you might want:**
- **Double XP events** (Halloween boss rush, Bonfire Night, New Year week and so on): search `DOUBLE XP EVENTS` in `index.html`. Dates written `"MM-DD"` repeat every year.
- **Festivals** (Diwali, Eid, Hanukkah, Lunar New Year and so on) are listed up to 2030. Search `greet:"` to find them. They need adding to some time before 2031.

---

## The class stats (Google Sheet)

The site sends **anonymous totals only** to your Google Sheet: games played, right and wrong answers per card, which wrong option was picked, and the year group. No names, logins or anything that identifies a student. The teacher page's **🎯 Do now** reads the hardest cards from it.

**If you change `analytics/google-sheets-script.gs`** (or a message on the site asks you to "deploy a new version"):
1. Open the Google Sheet, then **Extensions → Apps Script**.
2. Select everything in the script, delete it, and paste in the new `google-sheets-script.gs` from GitHub.
3. Click **Deploy → Manage deployments**, then ✏️ **Edit**. Set **Version** to **New version** and click **Deploy**.

This keeps the same web address, so nothing on the site needs changing.

---

## The teacher passcode

The passcode isn't stored anywhere in the site. Only a scrambled fingerprint of it (a "hash") is. To change it:
1. On any page of the site, press **F12**, click **Console**, and paste this (with your new passcode in place of `NEW PASSCODE`):
   ```js
   crypto.subtle.digest("SHA-256", new TextEncoder().encode("NEW PASSCODE")).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")))
   ```
2. Copy the long code it prints.
3. Edit `index.html` and `editor.html` on GitHub. In each one, search for `TEACHER_HASH` and replace the long code between the quotes. Commit.

Don't type the passcode itself into any file.

---

## If something goes wrong

**The automatic checks.** Every change you upload runs the site's checks on GitHub:
- clicking through the site
- playing every game
- testing next school years
- testing the card editor
- emoji, study facts and so on

If one fails, GitHub emails you and shows a red ❌ next to the change on the repository's front page. Click it to see which check failed and why. The site itself still updates, so if the problem is real, undo the change.

**To undo a change to one file:**
1. Open the file on GitHub and click **History** (top right).
2. Find the last version that worked and click it. Then click **…** → **View file**.
3. Click the **Raw** button, select all and copy.
4. Go back to the current file, click ✏️, select all, paste and **Commit changes**.

**To undo a whole change** (several files at once), the easiest way is the free **GitHub Desktop** app. Open the repository, go to **History**, right-click the change and choose **Revert changes in commit**, then **Push origin**.

**Students' progress is never at risk from any of this.** It's saved in each student's own browser, not on GitHub. Students can back it up from the **💾 Save** tab, and the site reminds them weekly.

---

## What's in each file

| File | What it is |
|---|---|
| `index.html` | The site itself: the home page, flashcards, quizzes, pets, the teacher page, and the SCHOOL CALENDAR |
| `styles.css` | How everything looks: colours, themes and layout |
| `content.js` | The question cards (written by the card editor) |
| `card-data.js` | Hand-written explanations and wrong options, the scenario cards and the extra research methods cards |
| `content-extra.js` | Exam-skills material and the explanations for every card |
| `extras.js` | The Squeaks Arcade games, 9-mark practice, mock papers and parent mode (loaded just after the page appears) |
| `editor.html` | The card editor |
| `guide.html` | The one-page guide for students and parents (it can be printed) |
| `linkcards.html` | Printable link cards with the site's QR code |
| `sw.js`, `manifest.webmanifest`, `icons/` | Let students install the site as an app and use it offline |
| `analytics/google-sheets-script.gs` | The script behind your Google Sheet |
| `tests/` | The automatic checks |
| `tools/stamp-content.py` | Only needed when editing files by hand (see below) |

**Editing files by hand?** After changing `content.js`, `card-data.js`, `content-extra.js`, `extras.js` or `styles.css` directly, students' browsers may keep using an old copy for a visit or two. The card editor handles this for you. If you edit by hand on a computer with Python, run `python3 tools/stamp-content.py`, which updates the version numbers in `index.html`. Otherwise, the new copy just reaches students a little later.

---

## Things the site deliberately never does

- No accounts, logins or adverts.
- No student names or progress stored online.
- Nothing personal in the anonymous stats.
- No school name anywhere.
