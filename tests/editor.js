/* Checks the card editor (editor.html): makes some changes, builds the new content.js, then loads the
   real site with that file and checks the changes show up and nothing breaks.
   Run:  node tests/editor.js        (needs: npm install playwright && npx playwright install chromium)
   Nothing here goes online: every request that isn't a local file is blocked. */
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const REAL = (()=>{ const w={}; new Function("window", fs.readFileSync(path.join(__dirname,"..","content.js"),"utf8"))(w); return w.FOUNT_CARDS; })();

const ROOT = path.resolve(__dirname, "..");
const EDITOR = "file://" + path.join(ROOT, "editor.html"), SITE = "file://" + path.join(ROOT, "index.html");
const KEY = "rr-psych-gcse-v1";
let failures = 0, passes = 0;
const check = (n, ok, why) => { if (ok) { passes++; console.log("  ✓ " + n); } else { failures++; console.log("  ✗ " + n + "\n      " + String(why)); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, acceptDownloads: true });
  await ctx.route("**/*", r => r.request().url().startsWith("file:") ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));

  console.log("\nThe editor");
  await page.goto(EDITOR);
  await page.fill("#pass", "not the passcode"); await page.click("#lockForm button");
  check("a wrong passcode keeps it locked", await page.isVisible("#lock") && /not the passcode/.test(await page.textContent("#lockMsg")), "it opened");
  await page.evaluate(() => { sessionStorage.setItem("fount-teacher", "1"); localStorage.removeItem("fount-editor-draft"); });
  await page.reload(); await page.waitForSelector("#list .row");
  check("it lists every card", (await page.textContent("#count")).includes(REAL.length.toLocaleString("en-GB")+" cards"), await page.textContent("#count"));
  check("with no changes it would write content.js exactly as it is", await page.evaluate(() => buildContent()) === fs.readFileSync(path.join(ROOT, "content.js"), "utf8"), "the rebuilt file is different");

  // 1. change card 1's answer
  await page.fill("#q", "#1"); await page.click('[data-id="1"]');
  await page.fill("#eA", "Turning information into a code so it can be stored"); await page.click("#eSave");
  check("a change is saved and counted", /1 change/.test(await page.textContent("#changes")), await page.textContent("#changes"));
  // 2. a broken card can't be saved
  await page.fill("#eA", ""); await page.click("#eSave");
  check("an empty answer can't be saved", /Write an answer/.test(await page.textContent("#eMsg")), await page.textContent("#eMsg"));
  await page.click('[data-id="1"]');
  // 3. remove card 2
  page.once("dialog", d => d.accept());
  await page.fill("#q", "#2"); await page.click('[data-id="2"]'); await page.click("#eDel");
  // 4. switch off card 4's explanation
  await page.fill("#q", "#4"); await page.click('[data-id="4"]'); await page.fill("#eY", ""); await page.click("#eSave");
  // 5. add a new card with its own wrong options
  await page.fill("#q", ""); await page.selectOption("#topic", "Perception"); await page.click("#add");
  const newId = await page.evaluate(() => sel);
  await page.fill("#eQ", "What is a test card for the editor?"); await page.fill("#eA", "A card the automatic checks make");
  await page.fill("#eW0", "A card a student wrote"); await page.fill("#eW1", "A card from a past paper");
  await page.click("#eSave");
  check("three wrong options are needed (not two)", /all three wrong options/.test(await page.textContent("#eMsg")), await page.textContent("#eMsg"));
  await page.fill("#eW2", "A card from the glossary"); await page.click("#eSave");
  check("the new card gets the next free number", newId === Math.max(...REAL.map(c=>c.id))+1, newId);
  check("changes survive closing the page", await page.evaluate(() => { const d = JSON.parse(localStorage.getItem("fount-editor-draft")); return Object.keys(d.ed).length === 3 && d.del.length === 1; }), "the draft wasn't kept");
  await page.click("#pubBtn");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click("#dlC")]);
  const built = fs.readFileSync(await dl.path(), "utf8");
  check("it makes a content.js to upload", built.startsWith("// Question cards") && built.includes("FOUNT_RETIRED=[2]"), built.slice(0, 120));
  check("no errors in the editor", !errors.length, errors.join(" | "));

  console.log("\nThe site with the new content.js");
  const ctx2 = await browser.newContext({ viewport: { width: 390, height: 800 } });
  await ctx2.route("**/*", r => { const u = r.request().url();
    if (u.startsWith("file:") && /\/content\.js(\?|$)/.test(u)) return r.fulfill({ body: built, contentType: "text/javascript" });
    return u.startsWith("file:") ? r.continue() : r.abort(); });
  const site = await ctx2.newPage(), errs = [];
  site.on("pageerror", e => errs.push(e.message));
  // a student who had progress on the removed card
  const store = { p: { 2: "k", 3: "l" }, g: { xp: 500, starter: { s: 3 }, seenWelcome: 1, toured: 1, newsSeen: 999, sound: false, year: "y11", mistakes: { 2: 0, 3: 0 }, lcount: { 2: 3 } } };
  await site.addInitScript(([k, s]) => { if (!sessionStorage.x) { localStorage.setItem(k, JSON.stringify(s)); sessionStorage.x = 1; } }, [KEY, store]);
  await site.goto(SITE + "?y11");
  await site.waitForFunction(() => window.FOUNT_BOOTED === true, null, { timeout: 15000 }).catch(() => errs.push("never finished loading"));
  await site.waitForFunction(() => typeof EXTRAS_OK !== "undefined" && EXTRAS_OK, null, { timeout: 15000 }).catch(() => {});
  await site.evaluate(() => loadExtras()); await site.waitForTimeout(1500);
  const f = await site.evaluate(id => ({ a1: BY_ID[1] && BY_ID[1].a, has2: !!BY_ID[2], why4: BY_ID[4] && BY_ID[4].why, why5: !!(BY_ID[5] && BY_ID[5].why),
    nu: BY_ID[id] && { t: BY_ID[id].t, wrong: BY_ID[id].wrong } }), newId);
  check("the changed answer shows", f.a1 === "Turning information into a code so it can be stored", f.a1);
  check("the removed card is gone", !f.has2, "card 2 is still there");
  check("the switched-off explanation is off (others stay)", !f.why4 && f.why5, JSON.stringify(f));
  check("the new card is there with its wrong options", f.nu && f.nu.t === "Perception" && f.nu.wrong.length === 3, JSON.stringify(f.nu));
  for (const t of ["cards", "quiz", "arcade", "browse", "trophies"]) { await site.evaluate(t => { document.querySelectorAll(".overlay").forEach(o => o.remove()); goTab(t); }, t).catch(e => errs.push(t + ": " + e.message)); await site.waitForTimeout(300); }
  check("every tab opens, even for a student with progress on the removed card", !errs.length, errs.join(" | "));

  await browser.close();
  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
})();
