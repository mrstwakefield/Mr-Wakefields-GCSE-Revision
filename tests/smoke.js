/* Automatic checks for the revision site. GitHub runs these on every update (see .github/workflows/tests.yml).
   They open the site in a real browser (Chromium), click around like a student would, and fail if anything crashes.
   Run them yourself with:  npm install playwright && npx playwright install chromium && node tests/smoke.js
   Nothing here goes online: every request that isn't a local file is blocked, so no usage counts are ever sent. */
const { chromium, devices } = require("playwright");
const path = require("path");

const PAGE = "file://" + path.resolve(__dirname, "..", "index.html");
const KEY = "rr-psych-gcse-v1";
let failures = 0, passes = 0;
const pass = name => { passes++; console.log("  ✓ " + name); };
const fail = (name, why) => { failures++; console.log("  ✗ " + name + "\n      " + String(why).split("\n").join("\n      ")); };

/** A student who has been revising for a while (enough to unlock most things). */
function student(extra) {
  const hist = {}, t = new Date();
  for (let i = 1; i < 60; i++) { const d = new Date(t); d.setDate(t.getDate() - i); if (i % 7 < 5) hist[d.toISOString().slice(0, 10)] = 25; }
  return { p: {}, g: Object.assign({ xp: 6000, streak: 4, best: 9, hist, starter: { s: 3 }, coins: 300, sound: false, seenWelcome: 1 }, extra || {}) };
}

/** Open the site and collect every crash. opts: {query, store, time, device, teacher} */
async function open(browser, opts = {}) {
  const ctx = await browser.newContext(opts.device ? { ...devices[opts.device] } : { viewport: { width: 1280, height: 900 } });
  await ctx.route("**/*", r => r.request().url().startsWith("file:") ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  if (opts.time) await page.clock.install({ time: new Date(opts.time) });
  await page.addInitScript(([key, store, teacher]) => {
    if (store) localStorage.setItem(key, JSON.stringify(store));
    if (teacher) sessionStorage.setItem("fount-teacher", "1");
  }, [KEY, opts.store || null, !!opts.teacher]);
  await page.goto(PAGE + (opts.query || ""));
  await page.waitForFunction(() => window.FOUNT_BOOTED === true, null, { timeout: 15000 }).catch(() => errors.push("The page never finished loading"));
  await page.waitForTimeout(600);
  await page.evaluate(() => document.querySelectorAll(".overlay").forEach(o => o.remove())).catch(() => {});
  return { page, ctx, errors };
}
async function check(name, fn) {
  try { const why = await fn(); if (why) fail(name, why); else pass(name); }
  catch (e) { fail(name, e.message); }
}
const noErrors = errors => errors.length ? "Errors: " + [...new Set(errors)].slice(0, 5).join(" | ") : "";

(async () => {
  const browser = await chromium.launch();

  console.log("\nLoading the site");
  for (const [who, opts] of [
    ["a brand new student (desktop)", {}],
    ["a brand new student (phone)", { device: "iPhone 13" }],
    ["a student with progress (desktop)", { store: student() }],
    ["a student with progress (small phone)", { store: student(), device: "iPhone SE" }],
    ["the teacher page", { query: "?teacher" }],
    ["the demo", { query: "?demo", teacher: true }],
    ["teacher play", { query: "?play", teacher: true }],
    ["the Daily 10 reminder link", { query: "?daily", store: student() }],
  ]) await check(who, async () => { const s = await open(browser, opts); const r = noErrors(s.errors); await s.ctx.close(); return r; });

  console.log("\nEvery tab and page");
  await check("all tabs and trophy pages open", async () => {
    const s = await open(browser, { store: student() });
    for (const tab of ["cards", "quiz", "arcade", "browse", "trophies"]) { await s.page.evaluate(t => goTab(t), tab); await s.page.waitForTimeout(250); }
    for (const tp of ["progress", "pet", "badges", "looks", "scrolls", "weak", "save"]) { await s.page.evaluate(t => goTab("trophies", t), tp); await s.page.waitForTimeout(250); }
    await s.page.evaluate(() => goTab("trophies", "pet")); await s.page.fill("#capTa", "Dear future me, well done."); await s.page.click("#capSeal");
    const sealed = await s.page.evaluate(() => !!(G.capsule && G.capsule.note) && !!document.querySelector(".cap-locked") && !document.querySelector("#capOpen"));
    const r = noErrors(s.errors) || (sealed ? "" : "the time capsule didn't seal"); await s.ctx.close(); return r;
  });

  console.log("\nGames");
  await check("the Daily 10 can be played to the end", async () => {
    const s = await open(browser, { store: student() });
    await s.page.evaluate(() => { goTab("arcade"); startArc("daily"); });
    for (let i = 0; i < 10; i++) {
      await s.page.waitForSelector("#p-arcade .opt:not([disabled])", { timeout: 5000 });
      await s.page.evaluate(() => { document.querySelectorAll(".overlay").forEach(o => o.remove()); document.querySelector("#p-arcade .opt").click(); });
      await s.page.waitForTimeout(150);
      await s.page.evaluate(() => { const n = [...document.querySelectorAll("#p-arcade button")].find(b => /next|finish|see/i.test(b.textContent) && b.offsetParent); if (n) n.click(); });
      await s.page.waitForTimeout(150);
    }
    const done = await s.page.evaluate(() => !!(G.daily[today()] && G.daily[today()].log && G.daily[today()].log.length));
    await s.page.evaluate(() => { document.querySelectorAll(".overlay").forEach(o => o.remove()); startArc("daily"); });   // reopening a started Daily 10 shows its done screen
    await s.page.evaluate(() => document.querySelectorAll(".overlay").forEach(o => o.remove()));
    const cookie = await s.page.isVisible("#fcGo"); if (cookie) await s.page.evaluate(() => { document.querySelectorAll(".overlay").forEach(o => o.remove()); document.querySelector("#fcGo").click(); });
    const slip = cookie && (await s.page.locator(".fc-slip").count()) === 1;
    const r = noErrors(s.errors) || (done ? "" : "The Daily 10 didn't record any answers") || (slip ? "" : "no fortune cookie after the Daily 10"); await s.ctx.close(); return r;
  });

  await check("Higher or Lower, Fill the Gap and Squeaks' Maze can be played to the end", async () => {
    const s = await open(browser, { store: student() });
    const click = sel => s.page.evaluate(sel => { document.querySelectorAll(".overlay").forEach(o => o.remove()); const b = document.querySelector(sel); if (b) { b.click(); return true; } return false; }, sel);
    await s.page.evaluate(() => { goTab("arcade"); startArc("hilo"); });
    for (let i = 0; i < 40 && await s.page.evaluate(() => arc.phase === "nx"); i++) { (await click("[data-nx]:not(:disabled)")) || (await click("#nxGo")); await s.page.waitForTimeout(80); }
    const hilo = await s.page.evaluate(() => arc.phase);
    await s.page.evaluate(() => startArc("gap"));
    for (let i = 0; i < 40 && await s.page.evaluate(() => arc.phase === "nx"); i++) { (await click("#gapGive:not(:disabled)")) || (await click("#nxGo")); await s.page.waitForTimeout(80); }
    const gap = await s.page.evaluate(() => arc.phase);
    await s.page.evaluate(() => startArc("maze"));
    for (let i = 0; i < 30 && await s.page.evaluate(() => arc.phase === "maze"); i++) { await s.page.evaluate(() => { document.querySelectorAll(".overlay").forEach(o => o.remove()); const b = document.querySelector(`[data-mz="${mz.cur.correct}"]:not(:disabled)`); if (b) b.click(); }); await s.page.waitForTimeout(2500); }
    const maze = await s.page.evaluate(() => arc.phase);
    const r = noErrors(s.errors) || [hilo !== "nxdone" && "Higher or Lower didn't finish", gap !== "nxdone" && "Fill the Gap didn't finish", maze !== "mazedone" && "the maze didn't finish"].filter(Boolean).join(", ");
    await s.ctx.close(); return r;
  });
  await check("every Squeaks Arcade game can be played to the end", async () => {
    const s = await open(browser, { store: student() });
    await s.page.evaluate(() => { goTab("arcade"); });
    const listed = await s.page.evaluate(() => [...document.querySelectorAll('#arcArea [data-grp="sq"] [data-mode]')].map(b => b.dataset.mode).join(","));
    // one move: press Next if it's there, otherwise pick the right answer (or peek, or move to the right lane)
    const step = () => s.page.evaluate(() => {
      document.querySelectorAll(".overlay").forEach(o => o.remove());
      const n = document.querySelector("#sqNext"); if (n) { n.click(); return; }
      if (sq.kind === "dash") { dsFlap(); if (sq.ds && sq.ds.t > 2) document.querySelector("#arcQuit").click(); return; }   // float about for a moment, then end it
      if (sq.kind === "catch") { catchMove((sq.c.correct + 1) % 3); return; }   // miss on purpose: one life, so the game ends
      if (sq.kind === "hide" && sq.hd.phase === "peek") { const b = document.querySelector("[data-hd]:not(:disabled)"); if (b) b.click(); return; }
      const os = [...document.querySelectorAll("#arcArea [data-sq]:not(:disabled)")]; if (!os.length) return;
      const pick = sq.kind === "cafe" ? os.find(o => o.dataset.j === "0")
        : sq.kind === "askno" ? (sq.stage === "judge" ? os[sq.truth ? 0 : 1] : os.find(o => +o.dataset.k === sq.cur.correct))
        : sq.kind === "post" ? os[sq.items[sq.i].correct] : os.find(o => +o.dataset.sq === sq.cur.correct);
      (pick || os[0]).click(); });
    const bad = [];
    for (const k of ["post", "cafe", "askno", "sleep", "hide", "heist", "catch", "snack", "launch", "golf", "gaunt", "dash"]) {
      await s.page.evaluate(k => startArc(k), k);
      if (k === "heist") await s.page.evaluate(() => { sq.h.end = Date.now() + 6000; });
      if (k === "catch") await s.page.evaluate(() => { document.querySelector("#sqNext").click(); sq.c.lives = 1; });
      for (let i = 0; i < 300 && await s.page.evaluate(() => arc.phase === "sq"); i++) {
        await step(); await s.page.waitForTimeout(k === "catch" ? 100 : 60);
      }
      if (await s.page.evaluate(() => arc.phase) !== "sqdone") bad.push(k + " didn't finish");
    }
    const r = noErrors(s.errors) || (listed === "maze,post,cafe,askno,catch,dash,snack,launch,golf,heist,sleep,hide" ? "" : "Squeaks Arcade lists " + listed) || bad.join(", ");
    await s.ctx.close(); return r;
  });
  await check("the pace card counts today's new cards and the start-now slide opens", async () => {
    const s = await open(browser, { store: student() }); const p = s.page;
    await p.evaluate(() => { DATA.slice(0, 50).forEach(d => store.p[d.id] = "k"); G.pace = null; renderPlan(); });
    const need = await p.evaluate(() => +($("#pace .pace-n") || {}).textContent);
    await p.evaluate(n => { DATA.slice(50, 50 + n).forEach(d => store.p[d.id] = "k"); renderPlan(); }, need);
    const hit = await p.evaluate(() => !!document.querySelector("#pace .pace-ring.hit"));
    await s.ctx.close();
    const q = await open(browser, { query: "?projector" });
    await q.page.click("#pPace"); const rows = await q.page.locator(".pp-row").count(); await q.page.click("#pBack");
    await q.page.click("#pStarter"); const sq = await q.page.locator(".ps-list li").count(); await q.page.click("#psShow");
    const sa = await q.page.locator(".ps-a").count(); await q.page.click("#pBack");
    await q.page.click("#pBingo"); const bt = await q.page.locator(".bg-terms span").count(); await q.page.click("#bgGo"); await q.page.click("#bgShow"); await q.page.click("#bgNext"); await q.page.click("#bgCheck");
    const bon = await q.page.locator(".bg-terms span.on").count(); await q.page.click("#pBack");
    const back = await q.page.isVisible("#pGo") && sq === 6 && sa === 6 && bt === 16 && bon === 2;
    const r = noErrors(s.errors) || noErrors(q.errors) || (need > 0 ? "" : "no daily number on the pace card") || (hit ? "" : "learning today's cards didn't tick the pace card") || (rows > 3 && back ? "" : "start-now slide: " + rows + " rows, back " + back);
    await q.ctx.close(); return r;
  });
  await check("Team Battle on the projector", async () => {
    const s = await open(browser, { query: "?projector" });
    await s.page.click("[data-pmode=battle]"); await s.page.click('[data-auto="0"]'); await s.page.click("#pGo"); await s.page.waitForTimeout(200);
    await s.page.keyboard.press("y"); await s.page.keyboard.press(" "); await s.page.waitForTimeout(200);
    await s.page.click("#pWrong"); await s.page.keyboard.press("1"); await s.page.waitForTimeout(200);
    const sc = await s.page.evaluate(() => P.scores.slice(0, 2).join(","));
    const r = noErrors(s.errors) || (sc === "3,0" ? "" : "Scores were " + sc + " (expected 3,0)"); await s.ctx.close(); return r;
  });

  await check("every projector game type plays to a winner (auto-marked and teacher-marked)", async () => {
    const s = await open(browser, { query: "?projector" }); const p = s.page, bad = [];
    const modes = await p.evaluate(() => Object.keys(PMODES));
    for (const auto of [1, 0]) for (const m of modes) {
      await p.evaluate(() => projSetup()); await p.click(`[data-pmode=${m}]`); await p.click('[data-teams="3"]'); await p.click(`[data-auto="${auto}"]`);
      if (await p.$('[data-n="5"]')) await p.click('[data-n="5"]'); if (await p.$('[data-secs="0"]')) await p.click('[data-secs="0"]');
      await p.click("#pGo"); let n = 0, a = 0;
      while (n++ < 150 && !(await p.$(".proj-win"))) {
        if (await p.$("[data-cell]")) { await p.click("[data-cell]"); continue; }
        if (await p.$(".proj-boxpick .proj-box:not([disabled])")) { await p.click(".proj-boxpick .proj-box:not([disabled])"); await p.waitForTimeout(50); }
        else if (await p.$("[data-lock]")) { const t = await p.evaluate(k => { const L = projLockers().filter(i => P.picks[i] == null); return L.length ? L[0] + ":" + (k % 3 ? P.opts.correct : (P.opts.correct + 1) % P.opts.opts.length) : null; }, a++);
          if (t) await p.click(`[data-lock="${t}"]`); await p.waitForTimeout(30); if (await p.$("#pReveal")) await p.keyboard.press(" "); if (await p.$("#pStealGo")) await p.click("#pStealGo"); }
        else if (await p.$("#pStealGo")) await p.click("#pStealGo");
        else if (await p.$("#pRight")) { await p.keyboard.press(a++ % 3 ? "y" : "n"); if (await p.$("#pNobody")) await p.click("#pNobody"); }
        else if (await p.$("#pReveal")) { await p.keyboard.press(" "); await p.keyboard.press(String(1 + n % 3)); }
        if (await p.$("#pNext")) await p.keyboard.press(" ");
      }
      if (!(await p.$(".proj-win"))) { bad.push(m + (auto ? " (auto)" : "") + " didn't finish"); await p.click("#pEnd").catch(() => {}); }
      await p.click("#pSetup");
    }
    const r = noErrors(s.errors) || (modes.length >= 9 ? "" : "Only " + modes.length + " game types") || bad.join(", "); await s.ctx.close(); return r;
  });
  await check("on the projector, a team that gets everything right wins every game type (and finishes Topic Race)", async () => {
    const s = await open(browser, { query: "?projector" }); const p = s.page, bad = [];
    const modes = await p.evaluate(() => Object.keys(PMODES));
    for (const m of modes) {
      await p.evaluate(() => projSetup()); await p.click(`[data-pmode=${m}]`); await p.click('[data-teams="3"]'); await p.click('[data-auto="1"]');
      if (await p.$('[data-n="20"]')) await p.click('[data-n="20"]'); if (await p.$('[data-secs="0"]')) await p.click('[data-secs="0"]');
      await p.click("#pGo"); let n = 0;
      while (n++ < 400 && !(await p.$(".proj-win"))) {
        if (await p.$("[data-cell]")) { await p.click("[data-cell]"); continue; }
        if (await p.$(".proj-boxpick .proj-box:not([disabled])")) { await p.click(".proj-boxpick .proj-box:not([disabled])"); await p.waitForTimeout(50); }
        else if (await p.$("[data-lock]")) {   // Team 1 always right, everyone else always wrong
          const t = await p.evaluate(() => { const L = projLockers().filter(i => P.picks[i] == null); return L.length ? L[0] + ":" + (L[0] === 0 ? P.opts.correct : (P.opts.correct + 1) % P.opts.opts.length) : null; });
          if (t) await p.click(`[data-lock="${t}"]`); await p.waitForTimeout(30); if (await p.$("#pReveal")) await p.keyboard.press(" "); if (await p.$("#pStealGo")) await p.click("#pStealGo"); }
        else if (await p.$("#pStealGo")) await p.click("#pStealGo");
        else if (await p.$("#pReveal")) await p.keyboard.press(" ");
        if (await p.$("#pNext")) await p.keyboard.press(" ");
      }
      const out = await p.evaluate(() => ({ win: (document.querySelector(".proj-win") || {}).textContent || "", pos: P.pos[0], fin: RACE_LEN }));
      if (m === "bomb") { if (!out.win) bad.push("bomb didn't finish"); }   // the bomb's fuse is real time, so at test speed it rarely goes off: a draw is fair
      else if (!/Team 1 wins/.test(out.win)) bad.push(m + ": " + (out.win || "didn't finish"));
      else if (m === "race" && out.pos < out.fin) bad.push("race: Team 1 only reached square " + out.pos + " of " + out.fin);
      if (!out.win) await p.click("#pEnd").catch(() => {});
      await p.click("#pSetup");
    }
    const r = noErrors(s.errors) || bad.join(", "); await s.ctx.close(); return r;
  });
  await check("Year 11 pets (Nim, Kanzi, Clever Hans) can be won by Year 11 only", async () => {
    const res = [];
    for (const yr of ["y11", "y10"]) {
      const s = await open(browser, { store: student(), query: "?" + yr });
      res.push(await s.page.evaluate(() => { G.psychle = {}; for (let i = 0; i < 10; i++) G.psychle["2026-11-" + (10 + i)] = { won: true, done: true, g: [] }; G.st.mathsBest = 10;
        const out = ["kanzi", "hans"].map(petUnlocked).join(","); ["nim", "kanzi", "hans"].forEach(k => petSVG(3, "happy", 80, k)); return out; }));
      const e = noErrors(s.errors); if (e) res.push(e); await s.ctx.close();
    }
    return res.join(" ") === "true,true false,false" ? "" : "Got " + res.join(" ") + " (expected Year 11 true,true and Year 10 false,false)";
  });

  console.log("\nSqueaks' den");
  await check("the den opens and every item can be placed and tapped", async () => {
    const s = await open(browser, { store: student() });
    await s.page.evaluate(() => { const d = denInit(); d.own = DEN_ITEMS.map(x => x.id); goTab("trophies", "pet"); DEN_OPEN = false; document.querySelector("#denGo").click(); });
    await s.page.waitForTimeout(500);
    const missing = await s.page.evaluate(() => {
      const out = [];
      DEN_ITEMS.forEach(it => { const d = denInit(); d.place[it.slot] = it.id; denRefresh();
        const el = document.querySelector(".den-room .ds-" + it.slot); if (!el) { out.push(it.id + " has nowhere to go"); return; } el.click(); });
      return out;
    });
    const r = noErrors(s.errors) || (missing.length ? missing.join(", ") : ""); await s.ctx.close(); return r;
  });

  console.log("\nEvery theme (loaded fresh, the way a student opens the site)");
  {
    const s = await open(browser, { store: student() });
    const keys = await s.page.evaluate(() => THEMES.map(t => t.k)); await s.ctx.close();
    const n = keys.length, broken = [];
    for (let i = 0; i < n; i++) {
      // Each theme is turned on as a 24-hour trial so it doesn't need unlocking. The log names themes by number only.
      const k = keys[i];
      const u = await open(browser, { store: student({ skin: k, trial: { k, until: Date.now() + 864e5, prev: "" } }) });
      const shown = await u.page.evaluate(() => !!document.querySelector(".tabs") && document.body.innerText.length > 200);
      if (u.errors.length || !shown) broken.push("theme #" + i + (u.errors.length ? ": " + u.errors[0] : ": page looks empty"));
      await u.ctx.close();
    }
    if (broken.length) fail(n + " themes load without errors", broken.join("\n")); else pass(n + " themes load without errors");
  }

  console.log("\nSpecial dates");
  for (const day of ["2026-10-31", "2026-11-05", "2026-12-25", "2027-01-01", "2027-02-14", "2027-04-01", "2027-05-20", "2027-07-25", "2027-08-20", "2027-09-03"]) {
    await check(day, async () => { const s = await open(browser, { store: student(), time: day + "T17:30:00" }); await s.page.evaluate(() => goTab("trophies", "pet")); await s.page.waitForTimeout(200); const r = noErrors(s.errors); await s.ctx.close(); return r; });
  }

  console.log("\nSafety net");
  await check("progress is never saved over with less XP", async () => {
    const s = await open(browser, { store: student({ xp: 5000 }) });
    const xp = await s.page.evaluate(k => { G.xp = 0; save(); return JSON.parse(localStorage.getItem(k)).g.xp; }, KEY);
    const bar = await s.page.evaluate(() => !!document.querySelector("#crashBar"));
    await s.ctx.close(); return xp !== 5000 ? "Saved XP became " + xp : bar ? "" : "No reload message was shown";
  });
  await check("a crash shows the friendly reload message", async () => {
    const s = await open(browser, { store: student() });
    await s.page.evaluate(() => setTimeout(() => { throw new Error("test crash"); }, 0)); await s.page.waitForTimeout(300);
    const bar = await s.page.evaluate(() => !!document.querySelector("#crashBar")); await s.ctx.close();
    return bar ? "" : "No reload message was shown";
  });

  await browser.close();
  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
