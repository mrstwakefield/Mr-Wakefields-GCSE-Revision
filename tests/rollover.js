/* Pretends it's a later school year and checks the site still works out its dates and year groups by itself:
   Year 10s move up to Year 11 in September (keeping their progress and themes), Year 11s who have left
   don't crash anything, and exams, mocks, holidays, terms and topic unlock dates all land in the right year.
   Run:  node tests/rollover.js        (needs: npm install playwright && npx playwright install chromium)
   Nothing here goes online: every request that isn't a local file is blocked. */
const { chromium } = require("playwright");
const path = require("path");

const PAGE = "file://" + path.resolve(__dirname, "..", "index.html");
const KEY = "rr-psych-gcse-v1";
let failures = 0, passes = 0;
const pass = n => { passes++; console.log("  ✓ " + n); };
const fail = (n, why) => { failures++; console.log("  ✗ " + n + "\n      " + String(why).split("\n").join("\n      ")); };

/** A save made in the 2026-27 school year (no "cohort" in it, like every save from before the change). */
function oldSave(year, extra = {}) {
  const hist = { "2026-11-23": 30, "2026-11-24": 25, "2026-12-01": 40 };
  return { p: {}, g: { xp: 9000, streak: 0, best: 12, hist, last: "2026-12-01", starter: { s: 3 }, coins: 200, sound: false, seenWelcome: 1, toured: 1, newsSeen: 999, year, ...extra } };
}

async function visit(browser, when, store, query = "") {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
  await ctx.route("**/*", r => r.request().url().startsWith("file:") ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.clock.install({ time: new Date(when + "T10:00:00") });
  await page.addInitScript(([key, s]) => { if (!sessionStorage.x) { if (s) localStorage.setItem(key, JSON.stringify(s)); sessionStorage.x = 1; } }, [KEY, store]);
  await page.goto(PAGE + query);
  await page.waitForFunction(() => window.FOUNT_BOOTED === true, null, { timeout: 15000 }).catch(() => errors.push("The page never finished loading"));
  await page.clock.runFor(3000);
  return { page, ctx, errors };
}
/** Everything the checks need, read from inside the page. */
const facts = p => p.evaluate(() => ({
  YR, COHORT, AY_NOW, savedYear: G.year, savedCohort: G.cohort, wasY10: !!G.wasY10,
  exams: EXAMS.filter(e => e.year === "y11").map(e => e.d), y10test: EXAMS.find(e => e.year === "y10").d,
  pace: PACE_BY, mockEnd: MOCK_END, rmUntil: RM_Y10_UNTIL, terms: SCHOOL_TERMS.map(t => t.id), term: termNow().id,
  hols: HOLIDAYS.map(h => h.join("~")), capsule: capOpenDay(), url: location.search,
  locked: TOPICS.map(t => t.key).filter(k => !taught(k)), toast: document.body.innerText.includes("Welcome to Year 11") && G.movedUp === AY_NOW,
  classTheme: THEMES.find(t => t.k === "y10class").name, y10ThemeMine: themeMine(THEMES.find(t => t.k === "y10class")),
}));
/** Open every main tab: none of them may throw. */
async function tour(p) {
  for (const t of ["home", "cards", "quiz", "arcade", "browse", "progress", "trophies"]) {
    await p.evaluate(t => { try { document.querySelectorAll(".overlay").forEach(o => o.remove()); goTab(t); } catch (e) { window.__tourErr = (window.__tourErr || "") + t + ": " + e.message + " "; } }, t).catch(() => {});
    await p.clock.runFor(400);
  }
  return p.evaluate(() => window.__tourErr || "");
}
function check(name, ok, why) { ok ? pass(name) : fail(name, why); }

(async () => {
  const browser = await chromium.launch();

  console.log("\nThis school year (December 2026): nothing changes");
  { const { page, ctx, errors } = await visit(browser, "2026-12-18", oldSave("y10"), "?y10"), f = await facts(page);
    check("a Year 10 stays in Year 10, class of 2028", f.YR === "y10" && f.COHORT === 2028 && f.savedCohort === 2028, JSON.stringify(f));
    check("the real dates are used: Perception test 15 Dec, RM until 28 Feb", f.y10test === "2026-12-15" && f.rmUntil === "2027-02-28", JSON.stringify(f));
    check("Year 11 exams are 10 and 17 May 2027", f.exams.slice(2).join() === "2027-05-10,2027-05-17", f.exams);
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  console.log("\nSeptember 2027: last year's Year 10 come back as Year 11");
  { const { page, ctx, errors } = await visit(browser, "2027-09-10", oldSave("y10", { skin: "y10class" }), "?y10"), f = await facts(page);
    check("they're in Year 11 now, still class of 2028", f.YR === "y11" && f.savedYear === "y11" && f.savedCohort === 2028, JSON.stringify(f));
    check("they're welcomed to Year 11 (once)", f.toast, "no 'Welcome to Year 11' card");
    check("their bookmark's ?y10 is changed to ?y11", f.url === "?y11", f.url);
    check("they keep their Year 10 theme, now called Class of 2028", f.y10ThemeMine && f.classTheme === "Class of 2028", JSON.stringify(f));
    check("their mocks are the first two Fridays of December 2027", f.exams.slice(0, 2).join() === "2027-12-03,2027-12-10", f.exams);
    check("their exams are 8 and 15 May 2028", f.exams.slice(2).join() === "2028-05-08,2028-05-15", f.exams);
    check("they should know every card by 28 April 2028", f.pace === "2028-04-28", f.pace);
    check("their time capsule opens on results day 2028", f.capsule === "2028-08-17", f.capsule);
    check("only Language, thought & communication waits until March", f.locked.join() === "Language, thought & communication", f.locked);
    check("the October half term 2027 is a holiday", f.hols.includes("2027-10-23~2027-10-31"), f.hols.slice(-8));
    check("the term report knows it's the autumn term 2027", f.term === "aut27" && f.terms[0] === "aut26", f.terms);
    const e = await tour(page); check("every tab opens", !e, e);
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  console.log("\nSeptember 2027: last year's Year 11 have left");
  { const { page, ctx, errors } = await visit(browser, "2027-09-10", oldSave("y11"), "?y11"), f = await facts(page);
    check("they stay Year 11, class of 2027", f.YR === "y11" && f.savedCohort === 2027, JSON.stringify(f));
    check("their exams stay in the past (no new countdown)", f.exams.every(d => d < "2027-09-10"), f.exams);
    const e = await tour(page); check("every tab opens", !e, e);
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  console.log("\nSeptember 2027: a brand new Year 10");
  { const { page, ctx, errors } = await visit(browser, "2027-09-10", null, "?y10"), f = await facts(page);
    check("they're Year 10, class of 2029", f.YR === "y10" && f.COHORT === 2029, JSON.stringify(f));
    check("Perception isn't in their games until 1 December", f.locked.includes("Perception"), f.locked);
    check("their Perception test is 21 December 2027 and RM opens 28 February 2028", f.y10test === "2027-12-21" && f.rmUntil === "2028-02-28", JSON.stringify(f));
    const e = await tour(page); check("every tab opens", !e, e);
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  console.log("\nMarch 2028: that Year 10 later in the year");
  { const s = oldSave("y10"); s.g.cohort = 2029; s.g.hist = { "2027-10-01": 20 }; s.g.last = "2027-10-01";
    const { page, ctx, errors } = await visit(browser, "2028-03-20", s, "?y10"), f = await facts(page);
    check("still Year 10, with Perception, RM, Social influence and Brain open", f.YR === "y10" && !f.locked.some(k => ["Perception", "RM", "Social influence", "Brain & neuropsychology"].includes(k)), JSON.stringify(f));
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  console.log("\nJanuary 2031: years after anything was typed in");
  { const { page, ctx, errors } = await visit(browser, "2031-01-14", null, "?y11"), f = await facts(page);
    check("Year 11 exams are worked out: 12 and 19 May 2031", f.exams.slice(2).join() === "2031-05-12,2031-05-19", f.exams);
    check("the Easter holiday 2031 is worked out (Easter Sunday is 13 April)", f.hols.includes("2031-04-12~2031-04-27"), f.hols.slice(-6));
    const e = await tour(page); check("every tab opens", !e, e);
    check("no errors", !errors.length, errors.join(" | "));
    await ctx.close(); }

  await browser.close();
  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
})();
