/* Plays every arcade game once, on a phone-sized screen, and fails if anything crashes.
   The Squeaks Arcade games are played to the end in smoke.js; this covers all the others, plus
   the newer extras (boss K.O., letter tiles, red pen, Higher or Lower roll, diagram labels,
   glossary, My cards). It also fails if any game screen is wider than the phone (sideways scroll).
   Run:  node tests/games.js        (needs: npm install playwright && npx playwright install chromium)
   Nothing here goes online: every request that isn't a local file is blocked. */
const { chromium } = require("playwright");
const path = require("path");

const PAGE = "file://" + path.resolve(__dirname, "..", "index.html");
const KEY = "rr-psych-gcse-v1";
const W = 375;
let failures = 0, passes = 0;
const pass = n => { passes++; console.log("  ✓ " + n); };
const fail = (n, why) => { failures++; console.log("  ✗ " + n + "\n      " + String(why).split("\n").join("\n      ")); };

function student() {
  const hist = {}, t = new Date();
  for (let i = 1; i < 60; i++) { const d = new Date(t); d.setDate(t.getDate() - i); if (i % 7 < 5) hist[d.toISOString().slice(0, 10)] = 25; }
  return { p: {}, g: { xp: 6000, streak: 4, best: 9, hist, starter: { s: 3 }, coins: 300, sound: false, seenWelcome: 1, year: "y11" } };
}

async function open(browser) {
  const ctx = await browser.newContext({ viewport: { width: W, height: 800 }, isMobile: true, hasTouch: true });
  await ctx.route("**/*", r => r.request().url().startsWith("file:") ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.clock.install({ time: new Date("2026-12-18T10:00:00") });   // a Friday in December, so the piñata and festival games are on
  await page.addInitScript(([key, store]) => { if (!sessionStorage.x) { localStorage.setItem(key, JSON.stringify(store)); sessionStorage.x = 1; } }, [KEY, student()]);
  await page.goto(PAGE + "?y11");
  await page.waitForFunction(() => window.FOUNT_BOOTED === true, null, { timeout: 15000 }).catch(() => errors.push("The page never finished loading"));
  await page.clock.runFor(800);
  await page.evaluate(() => document.querySelectorAll(".overlay").forEach(o => o.remove())).catch(() => {});
  return { page, ctx, errors };
}
const tidy = p => p.evaluate(() => document.querySelectorAll(".overlay,.learn-bg,.modal-bg,.kb-help").forEach(o => o.remove()));
const wide = p => p.evaluate(w => { if (document.documentElement.scrollWidth <= w + 1) return "";
  const el = [...document.querySelectorAll("body *")].filter(e => e.offsetParent !== null && e.getBoundingClientRect().right > w + 1).filter(e => ![...e.children].some(c => c.getBoundingClientRect().right > w + 1))[0];
  return `the page is ${document.documentElement.scrollWidth}px wide on a ${w}px phone` + (el ? ` (${el.tagName.toLowerCase()}.${[...el.classList].join(".")} "${(el.textContent || "").trim().slice(0, 40)}")` : ""); }, W);
const noErrors = e => e.length ? "Errors: " + [...new Set(e)].slice(0, 4).join(" | ") : "";

/** One move in whatever game is showing: the right answer where we know it, otherwise a random button. */
const move = p => p.evaluate(() => {
  const A = document.querySelector("#arcArea"), ph = arc.phase;
  const nextBtn = [...A.querySelectorAll("button:not(:disabled)")].find(b => b.offsetParent && /^(next|see results|next diagram|continue|start|go)\b/i.test(b.textContent.trim()));
  if (ph === "play" && arc.mode === "terms") { const i = document.querySelector("#gapIn"); if (i && !i.disabled) { i.value = arc.items[arc.i].term; gapCheck(); return; } }
  if (ph === "play" && !arc.locked && arc.cur) { arcPick(Math.random() < .8 ? arc.cur.correct : (arc.cur.correct + 1) % arc.cur.opts.length); return; }
  if (ph === "which" && !ws.locked) { const i = ws.opts.indexOf(ws.items[ws.i][0]); wsPick(i, A.querySelector(`[data-ws="${i}"]`)); return; }
  if (ph === "diag") { if (nextBtn) { nextBtn.click(); return; } const x = dg.list[dg.i], i = x.pts.findIndex((q, k) => !dg.done[k]); if (i >= 0) { dgTry(i, dg.chips.indexOf(x.pts[i][2])); return; } }
  if (nextBtn) { nextBtn.click(); return; }
  const inp = [...A.querySelectorAll("input:not(:disabled)")].find(i => i.offsetParent && !i.value);
  if (inp) { inp.value = "memory"; inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); return; }
  const bs = [...A.querySelectorAll("button:not(:disabled),[data-chip],[role=button]")].filter(b => b.offsetParent && !/arcQuit|arcMenu|Back|Quit/i.test(b.id) && !/end game|stop|menu|back|quit|give up/i.test(b.textContent));
  if (bs.length) bs[Math.floor(Math.random() * bs.length)].click();
  else document.body.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
});
const finished = p => p.evaluate(() => /done|over|finish|result|menu/i.test(arc.phase) || !!document.querySelector("#arcAgain"));

(async () => {
  const browser = await chromium.launch();
  console.log("Games");
  const modes = await (async () => { const s = await open(browser); const m = await s.page.evaluate(() => Object.keys(MODES).filter(k => !MODES[k].sq && !["gaunt"].includes(k))); await s.ctx.close(); return m; })();
  for (const k of modes.filter(k => !process.env.ONLY || process.env.ONLY.split(",").includes(k))) {
    const s = await open(browser), p = s.page; let why = "";
    try {
      await p.evaluate(k => { goTab("arcade"); startArc(k); }, k); await p.clock.runFor(400); await tidy(p);
      why = await wide(p);
      let steps = 0;
      for (; steps < 160 && !(await finished(p)); steps++) { await move(p); await p.clock.runFor(3500); await tidy(p); if (!why) why = await wide(p); }
      if (!why && steps >= 160 && ["exam", "terms", "maths", "blitz", "surv", "boss", "flaw", "which", "diag", "truths", "odd", "examiner", "hilo", "cmd"].includes(k)) why = "didn't reach the end";
    } catch (e) { why = e.message.split("\n")[0]; }
    why = noErrors(s.errors) || why;
    why ? fail(`${k} plays without errors`, why) : pass(`${k} plays without errors`);
    await s.ctx.close();
  }

  console.log("Newer extras");
  const extra = async (name, fn) => { const s = await open(browser); let why; try { why = await fn(s.page); } catch (e) { why = e.message.split("\n")[0]; } why = noErrors(s.errors) || why; why ? fail(name, why) : pass(name); await s.ctx.close(); };

  await extra("the boss can be knocked out", async p => {
    await p.evaluate(() => { goTab("arcade"); startBoss(Object.keys(BOSSES)[0], false); });
    for (let i = 0; i < 40 && await p.evaluate(() => arc.phase === "play"); i++) { await tidy(p); await p.evaluate(() => { if (!arc.locked) arcPick(arc.cur.correct); }); await p.clock.runFor(3500); }
    return await p.evaluate(() => document.querySelector(".boss-ko") ? "" : "no K.O. screen after beating the boss");
  });
  await extra("Key Terms letter tiles fill in and flip", async p => {
    await p.evaluate(() => { goTab("arcade"); startArc("terms"); }); await tidy(p);
    await p.evaluate(() => gapHint()); await p.locator("#gapIn").type("xy");
    const typed = await p.evaluate(() => document.querySelectorAll("#blanks .gapbox.ty").length);
    await p.evaluate(() => { $("#gapIn").value = arc.items[arc.i].term; gapCheck(); });
    const fin = await p.evaluate(() => document.querySelectorAll("#blanks .gapbox.fin.ok").length);
    return !typed ? "typed letters didn't show in the tiles" : !fin ? "tiles didn't flip at the end" : "";
  });
  await extra("Exam Skills red pen marks the answers", async p => {
    await p.evaluate(() => { goTab("arcade"); startArc("exam"); }); await tidy(p);
    await p.evaluate(() => arcPick((arc.cur.correct + 1) % arc.cur.opts.length));
    return await p.evaluate(() => document.querySelectorAll("#arcArea .opt .pen").length === 2 && document.querySelector(".pen-mark.zero") ? "" : "no tick, cross and 0/1 mark");
  });
  await extra("Higher or Lower rolls to the real answer", async p => {
    await p.evaluate(() => { goTab("arcade"); startArc("hilo"); }); await tidy(p);
    const want = await p.evaluate(() => { const it = nx.items[nx.i], [, , lo, hi, fmt] = it.f; nxPick(it.correct, document.querySelector("[data-nx]")); return lo === hi ? hiloFmt(fmt, lo) : null; });
    await p.clock.runFor(4000);
    const got = await p.evaluate(() => ($("#hrNum") || {}).textContent);
    return !got ? "no rolling number" : want && got !== want ? `rolled to ${got}, expected ${want}` : "";
  });
  await extra("every diagram can be labelled", async p => {
    await p.evaluate(() => { goTab("arcade"); startArc("diag"); dgStart(DIAGRAMS.slice(), false); });
    for (let i = 0; i < 400 && await p.evaluate(() => arc.phase === "diag"); i++) {
      await tidy(p); await p.evaluate(() => { const b = $("#dgNext"); if (b) return b.click(); const x = dg.list[dg.i], k = x.pts.findIndex((q, j) => !dg.done[j]); dgTry(k, dg.chips.indexOf(x.pts[k][2])); });
    }
    return await p.evaluate(() => arc.phase === "dgdone" && dg.score === dg.max ? "" : `stopped at ${arc.phase}, ${dg.score}/${dg.max}`);
  });
  await extra("the glossary lists key terms and searches", async p => {
    await p.evaluate(() => { goTab("browse"); document.querySelector('[data-bv="g"]').click(); });
    const n = await p.evaluate(() => document.querySelectorAll(".gl-it").length);
    await p.fill("#search", "agentic"); const m = await p.evaluate(() => document.querySelectorAll(".gl-it").length);
    return n < 100 ? `only ${n} terms` : !(m > 0 && m < n) ? "search didn't filter" : await wide(p);
  });
  await extra("My cards: write, review and keep after a reload", async p => {
    await p.evaluate(() => { goTab("cards"); setFilter("mine"); }); await tidy(p);
    await p.fill("#ownQ", "<b>test</b> question"); await p.fill("#ownA", "answer"); await p.click("#ownSave");
    await p.click('[data-ov="review"]'); await p.click("#ownShow"); await p.click("#ownYes");
    const saved = await p.evaluate(k => JSON.parse(localStorage.getItem(k)).g.own, KEY);
    if (!saved || saved.length !== 1 || !saved[0].due) return "card wasn't saved with a review date";
    if (await p.evaluate(() => !!document.querySelector("#cardArea b + b, #cardArea b b"))) return "typed HTML was not escaped";
    return await wide(p);
  });

  await browser.close();
  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
})();
