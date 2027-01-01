/* Extras for Mr Wakefield's Fount: arcade games, Rare Find, the escape room, 9-mark practice and essay plans,
   exam skills, mock papers and parent mode. Loaded by index.html straight after the home page appears.
   It shares the page's globals (G, DATA, TOPICS, helpers), so it must load after index.html's main script. */
DATA.forEach(d=>{ const w=(window.FOUNT_WHY||{})[d.id]; if(w && !d.why && !d.noWhy){ d.why=w; d.whyAuto=1; } });   // explanations for every card (content.js)
/* ---- arcade (the modes list, game of the day, arc state and bosses are in index.html) ---- */
function bestLabel(k){
  const st=G.st, dd=G.daily[today()];
  return k==="blitz" ? (st.blitz?`Best: ${st.blitz.toLocaleString()} points`:"No score yet")
    : k==="surv" ? (st.surv?`Best: ${st.surv} questions`:"No score yet")
    : k==="boss" ? `${Object.values(G.bosses).filter(b=>b.won).length}/${Object.keys(BOSSES).length} bosses defeated`
    : k==="exam" ? (st.exam?`Best: ${st.exam}/10`:"No score yet")
    : k==="terms" ? (st.terms?`Best: ${st.terms}/30 points`:"No score yet")
    : k==="maths" ? (st.mathsBest?`Best: ${st.mathsBest}/10`:"No score yet")
    : k==="sleigh" ? (G.st.sleighBest ? `Best: ${G.st.sleighBest} presents` : "Deliver as many as you can")
    : k==="escape" ? (G.esc && G.esc.k===escWeek().key && G.esc.done ? `Escaped in ${mmss(G.esc.time)} · new room Monday` : G.esc && G.esc.k===escWeek().key && G.esc.i ? `${G.esc.i}/5 locks open · clock running` : `Room #${escWeek().n}: ${escRoom().name}`)
    : k==="rare" ? (G.rare && G.rare.k===rareRound().key && G.rare.done ? `Done: ${rareMetres(G.rare).toLocaleString()} m · next round ${rareRound().next}` : G.rare && G.rare.k===rareRound().key && G.rare.res.length ? `Round #${rareRound().n} in progress` : `Round #${rareRound().n} is ready`)
    : k==="who" ? (whoSt().done ? (whoSt().won?`Done today: ${whoSt().clue} clue${whoSt().clue===1?"":"s"} ✓`:"Done today: stumped!") : `Who Am I? #${whoNo()} is ready`)
    : k==="pinata" ? (!isFriday() ? "Fridays only!" : (G.pin&&G.pin.d===today()&&G.pin.won ? "Burst today! 🍬 Come back next Friday" : "It's Friday: whack it!"))
    : k==="psychle" ? (G.psychle&&G.psychle[today()]&&G.psychle[today()].done ? (G.psychle[today()].won?`Done today: ${G.psychle[today()].g.length}/6 ✓`:"Done today: X/6") : `Psychle #${psyNo()} is ready`)
    : k==="swipe" ? (Object.keys(G.st.swipe||{}).length?`Best: ${Math.max(...Object.values(G.st.swipe))}`:"No score yet")
    : k==="which" ? (G.st.whichBest?`Best: ${G.st.whichBest}/40`:"No score yet")
    : k==="diag" ? (G.st.dgBest?`Best: ${G.st.dgBest}%`:"New! 🏷️")
    : k==="match" ? ((st.mtBest||{}).mixed?`Mixed fastest: ${st.mtBest.mixed}s`:st.matchBest?`Fastest: ${st.matchBest}s`:"No time yet")
    : k==="flaw" ? (st.flawBest?`Best: ${st.flawBest}/16`:"No score yet")
    : k==="order" ? (st.orderBest?`Best: ${st.orderBest}/18`:"No score yet")
    : k==="maze" ? (st.mazeBest?`Fastest: ${mzClock(st.mazeBest)}`:"No time yet")
    : k==="sleep" ? (st.sleepDone?`Tucked in ${st.sleepDone} time${st.sleepDone===1?"":"s"}`:"No timer, no rush")
    : k==="catch" ? (st.catchBest?`Best: ${st.catchBest} cheeses`:"No score yet")
    : k==="snack" ? (st.snackBest?`Best: ${st.snackBest}/10 snacks`:"New! 🧀")
    : k==="dash" ? (st.dashBest?`Best: ${st.dashBest} gate${st.dashBest===1?"":"s"}`:"New! 🎈")
    : k==="gaunt" ? (st.gauntWins?`🏆 Conquered ${st.gauntWins===1?"once":st.gauntWins+" times"}`:st.gauntBest?`Best: floor ${st.gauntBest+1}`:"New! 🏰")
    : k==="golf" ? (st.golfBest?`Best: ${28-st.golfBest} strokes (par 18)`:"New! ⛳")
    : k==="launch" ? (st.launchBest?(st.launchBest>=10?"🌕 Reached the Moon!":`Best: ${st.launchBest}/10 rides`):"New! 🚀")
    : k==="heist" ? (st.heistBest?`Best: ${st.heistBest} vault${st.heistBest===1?"":"s"}`:"No score yet")
    : k==="post" ? (st.postBest?`Best: ${st.postBest}/6`:"No score yet")
    : k==="cafe" ? (st.cafeBest?`Best: ${st.cafeBest}/12`:"No score yet")
    : k==="askno" ? (st.askBest?`Best: ${st.askBest}/16`:"No score yet")
    : k==="hide" ? (st.hideBest?`Best: ${st.hideBest}/15`:"No score yet")
    : k==="lab" ? (Object.keys(st.lab||{}).length?`${Object.keys(st.lab).length}/4 experiments tried`:"4 experiments to try")
    : NX_BEST[k] ? (st[NX_BEST[k]]?`Best: ${st[NX_BEST[k]]}/${NX_ROUNDS[k]*NX_PTS[k]}`:"No score yet")
    : k==="fix" ? (mistakeCount()?`${mistakeCount()} mistake${mistakeCount()===1?"":"s"} to fix`:"Nothing to fix right now 🎉")
    : dd&&dd.done ? `Done today: ${dd.score}/10 ✓` : "Ready to play";
}
function modeCard(k, m, dd, n){
  const lockMsg=modeLock(k), dis = !!lockMsg || ((k==="blitz"||k==="surv") && !n) || (k==="fix" && !mistakeCount());
  const g=k===gotd();
  const tag = g ? `<span class="new gotd-tag">🌟 Game of the day · ${m.hot?"4× XP":"2× XP"}</span>` : k==="daily"&&!(dd&&dd.done) ? '<span class="new">NEW</span>' : m.hot ? `<span class="new" style="background:#9A6324">${m.hot}</span>` : "";
  return `<button class="mode ${k==="exam"?"featured":""} ${g?"gotd":""}" style="--c:${m.c}" data-mode="${k}" ${dis?"disabled":""}>${tag}<span class="mi${m.art?" sq-mi":""}">${m.art?m.art(124):m.icon}</span><h3>${m.name}</h3><p>${lockMsg?"🔒 "+esc(lockMsg):m.desc}</p><span class="best">${lockMsg?"":bestLabel(k)}</span></button>`; }
// the arcade's sections (like the A-level site): [icon, name, id, games]. Anything not listed lands in "More"
const ARC_GROUPS=[["🎉","Festival specials","fest",["sleigh"]],["📰","Daily and weekly","daily",["casefile","news","crossword","who","pinata","psychle","escape","rare","exam"]],
  ["⚡","Quick play","quick",["blitz","surv","terms","swipe","odd","hilo","gap","match"]],["🕵️","Study skills","study",["showdown","trial","jigsaw","which","diag","truths","lab","flaw","order","maths","fix"]],
  ["✍️","Exam technique","examt",["cmd","examiner","tdee","evald","synoptic"]],["🐉","Challenges","chal",["duel","boss","gaunt"]]];
// which sections are open: remembered on this device only (a convenience, so it's fine if it can't be saved)
function arcOpen(){ try{ return JSON.parse(localStorage.getItem("fount-arc-open")||"{}")||{}; }catch(e){ return {}; } }
function renderArcade(){ try{ lastLife(); }catch(e){}
  const area=$("#arcArea");
  if(["sq","sqdone","maze","mazedone","who","pinata","diagmenu","diag","dgdone","sd","sddone","cw","cwdone","trial","trialdone","news","newsdone","jig","jigdone","case","casedone"].includes(arc.phase)) return;   // these games keep their own screen when you switch tabs
  if(arc.phase==="menu"){
    const dd=G.daily[today()], n=pool().length;
    const gm0=MODES[gotd()];
    const card=k=>MODES[k] && (!MODES[k].dec || isDecember()) ? modeCard(k,MODES[k],dd,n) : "";
    const used=new Set(ARC_GROUPS.flatMap(g=>g[3]).concat(["daily"])), rest=Object.keys(MODES).filter(k=>!used.has(k) && !MODES[k].sq && card(k));
    const groups=ARC_GROUPS.map(g=>[g[0],g[1],g[2],g[3].filter(k=>card(k))]).filter(g=>g[3].length).concat(rest.length?[["✨","More","more",rest]]:[]);
    const open=arcOpen(), isOpen=g=>open[g[2]]!=null ? open[g[2]] : g[2]==="sq" || g[3].includes(gotd());
    area.innerHTML=`${(()=>{ const nx=nextUnlocks(); const off=TOPICS.filter(t=>NOT_YET.has(t.key)); return off.length?`<p class="arc-note year-note">🎮 <b>${YEAR_NAME(YR)} games</b> only use topics you've been taught. ${nx.length?`Coming up: ${nx.map(([k,d])=>`${esc(TMAP[k].name)} (${niceDate(d)})`).join(", ")}.`:""} Flashcards have every topic.</p>`:""; })()}
      <div class="modes arc-daily">${card("daily")}</div>
      <div class="gotd-bar"><span class="gotd-ico">🌟</span><div><b>Game of the day: ${gm0.icon} ${esc(gm0.name)}</b><span>Double XP on every answer and the end-of-game bonus, today only. A new game tomorrow!</span></div><button class="btn" id="gotdGo">Play</button></div>
      <div class="arc-groups">
        <details class="mgroup" data-grp="sq" ${isOpen(["","","sq",SQ_GAMES])?"open":""}><summary><span>🐀</span>Squeaks Arcade<small>${SQ_GAMES.length}</small></summary>
          <p class="mgroup-note">Professor Squeaks stars in all of these. Every right answer still earns XP and coins.</p>
          <div class="modes sq-tiles">${SQ_GAMES.map(k=>modeCard(k,MODES[k],dd,n)).join("")}</div></details>
        ${groups.map(g=>`<details class="mgroup" data-grp="${g[2]}" ${isOpen(g)?"open":""}><summary><span>${g[0]}</span>${g[1]}<small>${g[3].length}</small></summary><div class="modes">${g[3].map(card).join("")}</div></details>`).join("")}
      </div>
      <p class="arc-note">Blitz, Survival and Key Terms use the topics you've selected above${n?` (${n} questions)`:". Pick at least one"}. Wrong answers go into your still-learning pile. Press A, B, C or D (or 1–4) to answer quickly.</p>`;
    area.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>startArc(b.dataset.mode));
    area.querySelectorAll("details[data-grp]").forEach(d=>d.addEventListener("toggle",()=>{ const o=arcOpen(); o[d.dataset.grp]=d.open; try{ localStorage.setItem("fount-arc-open", JSON.stringify(o)); }catch(e){} }));
    $("#gotdGo").onclick=()=>startArc(gotd());
    return;
  }
  if(arc.phase==="sqmenu"){
    const dd=G.daily[today()], n=pool().length;
    area.innerHTML=`<div class="arc-top"><span class="big">🐀 Squeaks Arcade</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
      <div class="sq-hello">${sqPet("happy",64)}<p><b>Welcome to my arcade!</b> Mazes, cheese heists, letters from my friends, my café… Every game uses the topics you've been taught.</p></div>
      <div class="modes">${SQ_GAMES.map(k=>modeCard(k,MODES[k],dd,n)).join("")}</div>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    area.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>startArc(b.dataset.mode));
    return;
  }
  if(arc.phase==="bossmenu"){
    area.innerHTML=`<div class="arc-top"><span class="big">🐉 Boss Battles</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
      <div class="modes">${TOPICS.filter(t=>taught(t.key)).map(t=>{ const B=BOSSES[t.key], r=G.bosses[t.key]||{}; return `<button class="mode bosscard" style="--c:${t.c}" data-boss="${esc(t.key)}">${r.won?`<span class="new" style="background:${r.flawless?"#E0A100":"#1C8A5E"};animation:none">${r.flawless?"👑 Flawless":"✓ Defeated"}</span>`:""}<span class="mi">${B.icon}</span><h3>${esc(B.name)}</h3><p>Boss of ${esc(t.name)}</p><span class="best">${r.won?`Beaten ${r.wins} time${r.wins>1?"s":""}${r.hardWon?" · 🔥 Hard mode beaten":""}`:r.tries?`Best: ${BOSS_HP-r.bestHp}/${BOSS_HP} damage`:"Undefeated"}</span>${r.won?`<span class="hardbtn" role="button" tabindex="0" data-hard="${esc(t.key)}">🔥 ${r.hardWon?"Hard mode again":"Rematch on hard mode"}</span>`:""}</button>`; }).join("")}</div>
      <p class="arc-note">Bosses use your hardest cards first: still learning, then not yet known. Beat a boss without losing a life for a 👑.</p>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    area.querySelectorAll("[data-boss]").forEach(b=>b.onclick=e=>{ const hd=e.target.closest("[data-hard]"); startBoss(b.dataset.boss, !!hd); });
    return;
  }
  if(arc.phase==="play"){
    const d=arc.items[arc.i], t=TMAP[d.t]||TMAP.RM, m=MODES[arc.mode];
    const right = arc.mode==="blitz" ? `<span>Score</span><span class="big" id="arcScore">${arc.score.toLocaleString()}</span>`
      : arc.mode==="surv" ? `<span class="hearts" aria-label="${arc.lives} lives left">${heartsHTML(arc.lives)}</span><span class="big">${arc.right}</span>`
      : arc.mode==="terms" ? `<span>Points</span><span class="big">${arc.score}</span><span class="big">${arc.i+1}/10</span>`
      : `<span>Question</span><span class="big">${arc.i+1}/10</span>`;
    const timed = arc.mode==="blitz"||arc.mode==="surv"||arc.mode==="boss";
    const B=BOSSES[arc.boss], bt=TMAP[arc.boss];
    const top = arc.mode==="boss" ? `<div class="bossbar ${arc.hp/bossMax()<=.34?"angry":""}" id="bossBar" style="--c:${bt?bt.c:"#B91C1C"}"><div class="boss-ico" id="bossIco">${B.icon}</div><div class="boss-info"><b>${esc(B.name)}</b><div class="hp" style="--seg:${(100/bossMax()).toFixed(3)}%"><i class="hp-ghost" id="hpGhost" style="width:${arc.hp/bossMax()*100}%"></i><i id="hpFill" style="width:${arc.hp/bossMax()*100}%"></i></div><span class="muted" id="hpTxt">${arc.hp}/${bossMax()} HP${arc.hard?' · <b style="color:#E0533D">🔥 HARD MODE</b>':""}</span><div class="boss-say" id="bossSay"></div></div><div class="boss-side"><span class="hearts" aria-label="${arc.lives} lives left">${heartsHTML(arc.lives)}</span><span class="big" id="arcTime"></span></div></div><div class="timebar" id="tb"><i id="tbFill"></i></div>`
      : `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span>${right}${timed?`<span class="big" id="arcTime" style="min-width:2.2em;text-align:right"></span>`:""}</div>
      ${timed?`<div class="timebar" id="tb"><i id="tbFill"></i></div>`:`<div class="progressline"><i style="width:${arc.i*10}%"></i></div>`}`;
    const quit=`<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">${arc.mode==="daily"?"Stop (counts as your go)":"End game"}</button></p>`;
    if(arc.mode==="terms"){
      area.innerHTML=top+`<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">Fill the gap</span></div>
        <div class="def">${esc(d.def)}</div>
        <div class="blanks" id="blanks" aria-hidden="true">${blanksHTML(d)}</div>
        <label for="gapIn" class="muted" style="display:block;margin:4px 0 6px;font-size:15px">Type the key term</label>
        <input id="gapIn" class="search gapin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
        <div id="gapFb" class="gapfb" aria-live="polite"></div>
        <div class="card-actions" id="gapActs"><button class="btn ghost" id="gapHint">Hint<kbd>?</kbd></button><button class="btn ghost" id="gapSkip">I don't know</button><button class="btn" id="gapGo">Check<kbd>Enter</kbd></button></div><div class="rep-row">${repBtnHTML(d.id,4)}</div></div>`+quit;
      const inp=$("#gapIn"); inp.focus({preventScroll:true});
      inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); gapCheck(); } else if(e.key==="?"){ e.preventDefault(); gapHint(); } };
      inp.oninput=gapTyped;
      $("#gapGo").onclick=gapCheck; $("#gapHint").onclick=gapHint; $("#gapSkip").onclick=()=>gapDone(false);
    } else {
      area.innerHTML=top+`<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)}${d.t==="Exam skills"&&arc.mode!=="exam"?' <span class="goldtag">Bonus: exam skills</span>':""}</div>${scHTML(d)}<div class="q ${d.sc?"has-sc":""}">${esc(d.q)}</div>
        <div class="opts">${arc.cur.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div><div class="rep-row">${repBtnHTML(d.id,3)}</div></div>`+quit;
      area.querySelectorAll(".opt").forEach(b=>b.onclick=()=>arcPick(+b.dataset.i));
      try{ mvMount(d); }catch(e){}
    }
    $("#arcQuit").onclick=()=>{ arc.quit=true; arcFinish(); };
    arcTick();
    return;
  }
  // done
  const m=MODES[arc.mode], missed=arc.log.filter(x=>!x.ok);
  let head="", extra="";
  if(arc.mode==="blitz") head=`<p class="score">${arc.score.toLocaleString()}</p><p class="muted">${arc.right} right in 60 seconds</p>`;
  if(arc.mode==="surv") head=`<p class="score">${arc.right}</p><p class="muted">questions survived</p>`;
  if(arc.mode==="exam"||arc.mode==="maths"||arc.mode==="cmd") head=`<p class="score">${arc.right}/10</p>`;
  if(arc.mode==="duel"){ const D=arc.duel, time=Date.now()-arc.t0, txt=duelShare(arc.right, time), th=D.them;
    head=`<p class="score">${arc.right}/10</p><p class="muted">Challenge <b>${esc(D.code)}</b> · ${fmtTime(time)}</p>${th?`<p class="duel-vs">You <b>${arc.right}</b> · Your friend <b>${th.s}</b>${th.t?` <small class="muted">(${esc(th.t)})</small>`:""}<br>${arc.right>th.s?"🏆 You win!":arc.right<th.s?"Your friend wins this time. Rematch?":"🤝 It's a draw!"}</p>`:""}`;
    extra=`<p class="muted" style="font-size:14px">${th?"Send your score back:":"Send this to a friend. They paste it into 🤝 Challenge a friend to get the same 10 questions."}</p><div class="share" id="shareTxt">${esc(txt)}</div><br><button class="btn ghost" id="duelCopy">Copy</button> ${navigator.share?'<button class="btn ghost" id="duelShare">Share…</button>':""}`; }
  if(arc.mode==="fix") head=`<p class="score">${arc.right}/${arc.items.length}</p><p class="muted">${mistakeCount()?`${mistakeCount()} mistake${mistakeCount()===1?"":"s"} still in your bank. Each needs two correct answers in a row.`:"Your mistakes bank is empty! 🎉"}</p>`;
  if(arc.mode==="terms") head=`<p class="score">${arc.score}/30</p><p class="muted">${arc.right} of 10 terms correct</p>`;
  if(arc.mode==="daily"){
    const dd=G.daily[today()];
    head=`<p class="score">${dd.score}/10</p><p class="muted">Daily 10 #${dailyNo()} · ${fmtTime(dd.time)}</p>`;
    extra=`<div class="share" id="shareTxt">${esc(shareText())}</div><br>${boxReady()?'<button class="btn" id="boxGo">🎁 Open your mystery box</button> ':""}<button class="btn ghost" id="copyShare">Copy result</button> ${navigator.share?'<button class="btn ghost" id="nativeShare">Share…</button> ':""}${fortuneHTML()}`;
  }
  if(arc.mode==="boss"){ const B=BOSSES[arc.boss], win=arc.hp<=0;
    head = win ? `<div class="boss-ko"><div class="boss-ico big ko">${B.icon}</div><span class="ko-stars" aria-hidden="true">💫⭐💫</span></div><p class="score" style="font-size:48px">Victory!</p><p class="muted">You defeated ${esc(B.name)}${arc.hard?" on 🔥 hard mode":""}${arc.lives===3?" without losing a life 👑":` with ${arc.lives} li${arc.lives>1?"ves":"fe"} left`}.</p>`
      : `<div class="boss-ico big" style="filter:grayscale(.2)">${B.icon}</div><p class="score" style="font-size:48px">Defeated</p><p class="muted">${esc(B.name)} survived with ${arc.hp}/${bossMax()} HP${arc.hard?" on hard mode":""}. “${esc(bossLine(B))}”</p>`; }
  area.innerHTML=`<div class="empty">${arc.best?`<div class="newbest">${arc.mode==="boss"?(arc.hard?"🔥 HARD MODE CLEARED":"⚔️ BOSS DEFEATED"):"🏆 NEW PERSONAL BEST"}</div>`:""}${arc.mode==="boss"?"":`<h3>${m.icon} ${m.name} over</h3>`}${head}
    <p style="margin-top:10px">+${arc.xp} XP earned${arc.mode==="daily"?". Next Daily 10 in "+untilMidnight()+".":""}</p>${extra}${arc.mode==="daily"&&!G.remind&&!TEACHER?`<p><button class="btn ghost" id="arcRemind">⏰ Remind me to do this every day</button></p>`:""}
    ${arc.mode!=="daily"?`<button class="btn" id="arcAgain">${arc.mode==="boss"?(arc.hp<=0?"Fight again":"Rematch"):"Play again"}</button> `:""}${arc.mode==="boss"&&arc.hp<=0&&!arc.hard?`<button class="btn" id="arcHard" style="background:#E0533D;border-color:#E0533D">🔥 Rematch on hard mode</button> `:""}<button class="btn ghost" id="arcMenu">${arc.mode==="boss"?"All bosses":"Arcade menu"}</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.slice(0,20).map(x=>{const d=x.item;return `<li class="no">${d.sc?`<div class="ans" style="margin:0 0 4px">${esc(d.sc)}</div>`:""}<b>${esc(d.def?"_____: "+d.def:d.q)}</b><div class="ans">${esc(d.def?d.term:d.a)}</div>${whyHTML(BY_ID[d.id]||d)}</li>`}).join("")}</ul>`:""}</div>`;
  const a=$("#arcAgain"); if(a) a.onclick=()=>arc.mode==="boss"?startBoss(arc.boss, arc.hard):startArc(arc.mode);
  const hb=$("#arcHard"); if(hb) hb.onclick=()=>startBoss(arc.boss, true);
  $("#arcMenu").onclick=()=>{ arc.phase = arc.mode==="boss" ? "bossmenu" : "menu"; renderArcade(); };
  const c=$("#copyShare"); if(c) c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(shareText()).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
  const ns=$("#nativeShare"); if(ns) ns.onclick=()=>{ navigator.share({text:shareText()}).catch(()=>{}); };
  const bg=$("#boxGo"); if(bg) bg.onclick=()=>{ openBox(); bg.remove(); };
  const dc=$("#duelCopy"); if(dc) dc.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText($("#shareTxt").textContent).then(()=>{ dc.textContent="Copied ✓"; }).catch(()=>{}); };
  const ds=$("#duelShare"); if(ds) ds.onclick=()=>{ navigator.share({text:$("#shareTxt").textContent}).catch(()=>{}); };
  const rm=$("#arcRemind"); if(rm) rm.onclick=()=>openReminder();
  const fc=$("#fcGo"); if(fc) fc.onclick=fortuneCrack;
}
/** Fortune cookie after the Daily 10: one psychology-flavoured fortune a day. Just for fun: no XP. */
const FORTUNES = [
  "A cue you didn't expect will unlock a memory you thought was gone.",
  "Your short-term memory holds about 7 things. Today, one of them will be the right answer.",
  "Rehearse it once, and it fades. Rehearse it often, and it moves in for good.",
  "Someone near you is about to conform. Be the one who doesn't.",
  "Your frontal lobe is planning great things. Let it.",
  "Expectation shapes what you see. Expect to do well.",
  "The first and last things you revise tonight will stick best. Choose them wisely.",
  "A growth mindset is about to pay off. Keep going.",
  "Neurons that fire together wire together. Fire a few more tonight.",
  "Context is everything: revise where you'll need to remember it.",
  "A small step today becomes a big leap in May.",
  "Your brain is plastic. Today it gets a little bit cleverer.",
  "Sleep is when memories are saved. Hit 'save' early tonight.",
  "You will spot an illusion today, and you'll know exactly why it fooled you.",
  "Spaced practice beats cramming. Future you says thanks.",
  "A bystander does nothing. Be the helper instead.",
  "Your lucky numbers are 7, plus or minus 2.",
  "Something you got wrong today will be right next time. That's how learning works.",
  "Chunk it. Big lists are just small lists in disguise.",
  "Retrieval is the workout. You just did ten reps.",
  "A friend could use a quiz. Challenge them, and you both win.",
  "Your confidence will grow faster than your to-do list shrinks.",
  "Fear of failing shrinks every time you have a go.",
  "Interference is real: take a short break before the next topic.",
  "The answer was on the tip of your tongue. Tomorrow it'll be on the page.",
  "Explain it to someone else and you'll understand it twice.",
  "Today's effort is tomorrow's easy question.",
  "Your memory is reconstructive. Make sure what you rebuild is accurate: check the card.",
  "Mistakes are just data. Collect them, then fix them.",
  "Write the study, the finding and one evaluation. That's a strong answer in three lines.",
  "You notice more than you think. Trust your first reading of the question.",
  "Little and often is the secret. You've just done the 'often'.",
  "A good night's sleep tonight will tidy up everything you learned today.",
  "Squeaks believes in you, and he's a very wise rat.",
  "The best time to start was yesterday. The second best was just now. Well done.",
  "Read the command word first. It tells you what the examiner wants.",
  "Ten today, ten tomorrow: that's how mountains get climbed.",
  "Your brain loves a story. Turn a study into one and it'll stick.",
  "Something you revised weeks ago is about to come back stronger.",
  "Calm is a skill. Breathe in for four, out for six, then turn the page."
];
const fortuneOf = d => FORTUNES[((dayNum(d)%FORTUNES.length)+FORTUNES.length)%FORTUNES.length];
const fortuneHTML = () => { const t=today(), got=(G.fortune||{})[t];
  return `<div class="fc" id="fc">${got?`<div class="fc-slip">🥠 ${esc(fortuneOf(t))}</div>`:`<button class="fc-cookie" id="fcGo" aria-label="Crack your fortune cookie"><span>🥠</span><small>Crack your fortune cookie</small></button>`}</div>`; };
function fortuneCrack(){ const t=today(); G.fortune={[t]:1}; save(); sfx("badge");
  const box=$("#fc"); if(!box) return; box.innerHTML=`<div class="fc-crack"><span class="l">🥠</span><span class="r">🥠</span></div><div class="fc-slip open">${esc(fortuneOf(t))}</div>`; }

/* ---------- 🗣️ Command Words: what each exam command word is asking for (own wording) ---------- */
const CMD = [
  ["Identify","Pick out one thing and say what it is, briefly: a word or phrase is often enough","short"],
  ["Name","Give the name of something, with no explanation","short"],
  ["State","Say a fact or point briefly, with no explanation","short"],
  ["Give","Write down a fact, example or point, briefly","short"],
  ["Outline","Set out the main points briefly, without going into detail"],
  ["Describe","Give a detailed account of what something is or what happened, without saying why"],
  ["Explain","Say how or why: give reasons and link the ideas together"],
  ["Evaluate","Weigh up strengths and weaknesses, then make a judgement"],
  ["Discuss","Look at different sides, for example strengths and weaknesses, to give a balanced answer"],
  ["Compare","Say what is similar and what is different about two things"],
  ["Distinguish between","Say how two things are different from each other"],
  ["Suggest","Use what you know to put forward a sensible idea for a new situation"],
  ["Calculate","Work out a number, showing your working"],
  ["Justify","Give reasons that back up your choice or answer"],
  ["Complete","Fill in the missing parts of a table, diagram or sentence"],
];
const CMD_STEMS = [
  ["Outline","___ what is meant by deindividuation. [2 marks]","They want the main points of the idea in brief."],
  ["Describe","___ the procedure of a study into conformity. [4 marks]","They want a detailed account of what happened, step by step."],
  ["Explain","___ one weakness of the multi-store model. [2 marks]","They want the weakness AND why it is a problem."],
  ["Identify","___ the independent variable in this study. [1 mark]","They just want you to pick it out."],
  ["Calculate","___ the mean number of words recalled. Show your working. [2 marks]","They want a number, with working shown."],
  ["Suggest","___ one way a teacher could use this research to help students revise. [2 marks]","They want a sensible idea applied to a new situation."],
  ["Compare","___ the two sampling methods used in these studies. [4 marks]","They want similarities and differences."],
  ["Distinguish between","___ short-term memory and long-term memory. [2 marks]","They want how the two are different."],
  ["Justify","Choose a research method for this study and ___ your choice. [3 marks]","They want reasons that support your choice."],
  ["Evaluate","___ the theory, then say how useful you think it is overall. [9 marks]","They want strengths and weaknesses AND a judgement."],
  ["Complete","___ the table by filling in the two missing percentages. [2 marks]","They want the gaps filled in."],
  ["Discuss","___ the nature/nurture debate in perception, looking at both sides. [6 marks]","They want a balanced look at different sides."],
];
function CMD_ITEMS(){ const r=Math.random, pick=(arr,n)=>shuffle(arr).slice(0,n), out=[];
  const meaning=c=>c[1], nonShort=x=>a=>!(x[2]==="short" && a[2]==="short");
  CMD.forEach(c=>{ const others=CMD.filter(x=>x!==c && nonShort(c)(x));
    out.push({t:"Exam skills", q:`What does the command word “${c[0]}” ask you to do?`, a:meaning(c), opt:meaning(c), wrong:pick(others,3).map(meaning)});
    out.push({t:"Exam skills", q:`Which command word means: ${meaning(c).charAt(0).toLowerCase()+meaning(c).slice(1)}?`, a:c[0], opt:c[0], wrong:pick(others,3).map(x=>x[0])}); });
  CMD_STEMS.forEach(([w,stem,why])=>{ const c=CMD.find(x=>x[0]===w), others=CMD.filter(x=>x!==c && nonShort(c)(x));
    out.push({t:"Exam skills", q:`Which command word fills the gap? “${stem}” ${why}`, a:w, opt:w, wrong:pick(others,3).map(x=>x[0])}); });
  out.push({t:"Exam skills", q:"In the exam, about how long should you spend on each mark?", a:"About a minute per mark", opt:"About a minute per mark", wrong:["About 10 seconds per mark","About 5 minutes per mark","It doesn't matter: just write as much as you can"]});
  out.push({t:"Exam skills", q:"A question starts “Explain one strength…” and is worth 2 marks. What gets both marks?", a:"Saying the strength and explaining why it is a strength", opt:"Saying the strength and explaining why it is a strength", wrong:["Naming the strength in one word","Listing three different strengths","Describing the whole study"]});
  out.push({t:"Exam skills", q:"A question says “Describe…” only. Should you evaluate as well?", a:"No: describing gets the marks, evaluation uses up time for nothing", opt:"No: describing gets the marks, evaluation uses up time for nothing", wrong:["Yes: always add strengths and weaknesses","Yes: evaluation is worth double","Only if it's a 1-mark question"]});
  return out; }

/* ---------- 🤝 Challenge a friend: a code gives both of you the same 10 questions. No accounts; scores travel in the message you send. ---------- */
const DUEL_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";   // no 0/O or 1/I/L to mix up
const DUEL_TOPICS = () => TOPICS.map(t=>t.key).filter(k=>k!=="Exam skills");
function duelEncode(seed, topics){ const all=DUEL_TOPICS(); let mask=0; topics.forEach(k=>{ const i=all.indexOf(k); if(i>=0) mask|=1<<i; });
  let n=seed*256+mask, c=""; for(let i=0;i<6;i++){ c=DUEL_ABC[n%31]+c; n=Math.floor(n/31); } return c; }
function duelDecode(code){ code=String(code||"").toUpperCase().replace(/[^A-Z0-9]/g,""); if(code.length!==6) return null; let n=0;
  for(const ch of code){ const i=DUEL_ABC.indexOf(ch); if(i<0) return null; n=n*31+i; }
  const mask=n%256, all=DUEL_TOPICS(), topics=all.filter((k,i)=>mask&(1<<i)); return topics.length ? {code, topics} : null; }
function duelShare(score, ms){ return `🤝 Squeaks challenge ${arc.duel.code}\nI got ${score}/10 in ${fmtTime(ms)}. Can you beat me?\nOpen the revision site → Arcade → Challenge a friend, and paste this message.`; }
function duelOpen(){
  const el=document.createElement("div"); el.className="rep-ov"; const sel=(store.sel||[]).filter(k=>DUEL_TOPICS().includes(k));
  el.innerHTML=`<div class="rep-sheet" role="dialog" aria-modal="true" aria-labelledby="duH"><h3 id="duH">🤝 Challenge a friend</h3>
    <p class="muted" style="margin:0 0 10px;font-size:14px">You both get the same 10 questions. No accounts and nothing is uploaded: your score travels in the message you send.</p>
    <div class="box" style="margin:0 0 10px"><b>Start a new challenge</b><p class="muted" style="font-size:13px;margin:4px 0 8px">Topics: ${sel.length?esc(sel.map(k=>TMAP[k].name).join(", ")):"all topics"} <span>(pick topics at the top of the page to change them)</span></p><button class="btn" id="duNew">Make a challenge</button></div>
    <div class="box" style="margin:0"><label for="duIn"><b>Got a challenge?</b> <span class="muted" style="font-size:13px">Paste your friend's message or type the 6-letter code</span></label>
      <textarea id="duIn" class="search" rows="3" style="width:100%;margin:6px 0" placeholder="e.g. 🤝 Squeaks challenge K7QMXA…"></textarea><p class="muted" id="duMsg" style="font-size:13px;margin:0 0 6px" aria-live="polite"></p><button class="btn" id="duGo">Play their challenge</button></div>
    <div class="rep-foot"><button class="btn ghost" id="duX">Close</button></div></div>`;
  document.body.appendChild(el); el.onclick=e=>{ if(e.target===el) el.remove(); }; el.querySelector("#duX").onclick=()=>el.remove();
  const go=D=>{ el.remove(); arc.duel=D; arc.duelGo=true; startArc("duel"); };
  el.querySelector("#duNew").onclick=()=>{ const topics=sel.length?sel:DUEL_TOPICS(); go({code:duelEncode(Math.floor(Math.random()*9e5)+1000, topics), topics, them:null}); };
  el.querySelector("#duGo").onclick=()=>{ const raw=el.querySelector("#duIn").value, m=raw.match(/challenge\s+([A-Z0-9]{6})/i) || raw.trim().match(/^([A-Za-z0-9]{6})$/), D=m&&duelDecode(m[1]);
    if(!D){ el.querySelector("#duMsg").textContent="Hmm, that doesn't look like a challenge code. It's 6 letters and numbers, like K7QMXA."; return; }
    const sc=raw.match(/got\s+(\d{1,2})\/10(?:\s+in\s+([\d:]+))?/i); D.them=sc?{s:+sc[1], t:sc[2]||""}:null; go(D); };
}

/* ---------- 🕵️ Who Am I? A daily riddle: one famous name from psychology, clues get easier. Same for everyone. ---------- */
const WHO = [
  ["Milgram","Social influence",["My participants thought my study was about punishment and learning.","I recruited 40 men through newspaper adverts.","My study took place at Yale University.","I studied obedience: would people give 'shocks' when told to?"]],
  ["Asch","Social influence",["When I used 2 confederates, the effect was 13.6%. With 3, it was 31.8%.","Writing answers down privately made my effect drop.","Everyone in the room except one person was secretly working with me.","I asked people to match the length of lines, to study conformity."]],
  ["Piliavin","Social influence",["Men were more likely to help in my study.","I found no diffusion of responsibility, even when it was busy.","Sometimes my 'victim' carried a cane; sometimes he smelled of alcohol.","I studied bystanders helping on a New York subway train."]],
  ["Adorno","Social influence",["I said very strict parents and conditional love shape us.","I thought obedience comes from who you are, not the situation.","I measured people with the F-scale.","I came up with the authoritarian personality."]],
  ["Zimbardo","Social influence",["My participants were female students.","Some wore identical coats and hoods; others had name badges.","The ones who couldn't be identified gave twice as many shocks.","I studied deindividuation."]],
  ["Murdock","Memory",["My task was artificial, so it lacks mundane realism.","I gave people lists of words to recall in any order.","The middle of the list was remembered worst.","I found the serial position effect: primacy and recency."]],
  ["Bartlett","Memory",["My participants retold a story after 15 minutes, a day, a week…","Unfamiliar parts changed to fit English culture.","I called it repeated reproduction, and found levelling.","My story was the War of the Ghosts."]],
  ["Godden and Baddeley","Memory",["We had 4 conditions and 36 unrelated words.","Our 18 participants were divers.","Some learned on the beach, some 10 feet down.","We showed recall is best in the same context you learned in."]],
  ["Loftus and Pickrell","Memory",["Relatives gave us four childhood stories about each person.","Three of the stories were true; one was not.","25% recalled the false event fully or partly.","We planted a memory of being lost in a shopping mall."]],
  ["Clive Wearing","Memory",["A virus damaged my brain.","I can't form new long-term memories.","My diary is full of 'now I am awake' entries.","I'm a musician who can still play the piano."]],
  ["Gregory","Perception",["I said perception is top-down.","We use what we already know to make sense of what we see.","Visual illusions fooled the brain, in my view.","My theory of perception is the constructivist theory."]],
  ["Gibson","Perception",["I said sensation and perception are the same thing.","I said perception is bottom-up.","All the information we need is already in the light reaching our eyes.","My theory of perception is the direct theory."]],
  ["Bruner and Minturn","Perception",["92% of one group saw it one way; 83% of the other saw it the other way.","Some participants saw letters first; others saw numbers.","Our ambiguous figure could be read as a B or as 13.","We showed that context creates perceptual set."]],
  ["Piaget","Development",["I watched my own children closely.","I said children go through stages in a fixed order.","Sensorimotor, pre-operational, concrete operational, formal operational.","My three mountains task tested egocentrism."]],
  ["McGarrigle and Donaldson","Development",["62% could do it in one condition and only 16% in the other.","We were testing conservation.","We said children got confused when an adult changed the display on purpose.","Our study used a 'naughty teddy'."]],
  ["Hughes","Development",["I said the three mountains task was confusing for young children.","My task made sense to children because it was like a game.","Children had to hide a boy doll.","My study used a policeman doll."]],
  ["Dweck","Development",["My study had 48 underachieving 12 to 13-year-olds.","Half were taught the brain is like a muscle.","I said praise for effort beats praise for talent.","I developed mindset theory: fixed and growth."]],
  ["Willingham","Development",["I said teaching should match the content, not the student.","Maps in geography, for example.","I said there's no good evidence for my target theory.","I criticised learning styles."]],
  ["Sapir and Whorf","Language, thought & communication",["Our ideas have a strong and a weak version.","We did many cross-cultural studies.","We said language comes before thought.","Our hypothesis says language shapes how you think."]],
  ["von Frisch","Language, thought & communication",["I was an ethologist: I studied animals in their natural habitat.","The slower the dance, the further away the food.","A figure of eight shows the direction.","I studied the bee waggle dance."]],
  ["Yuki","Language, thought & communication",["My sample came from the USA and Japan.","I found cultural differences in reading emotions.","Japanese participants focused more on the eyes.","I studied emoticons: eyes versus mouths."]],
  ["Darwin","Language, thought & communication",["I said facial expressions are similar across cultures.","Blind children's expressions support my idea.","I said non-verbal behaviour is innate: it has evolved.","My big theory was evolution by natural selection."]],
  ["Penfield","Brain & neuropsychology",["My sample was over 1,000 patients.","They all had epilepsy.","They were awake while I stimulated their brains with a mild current.","I studied the interpretive cortex during brain surgery."]],
  ["Tulving","Brain & neuropsychology",["My sample was just 6 people, including me and my wife.","I used radioactive gold.","I used PET scans.","My 'gold' memory study showed episodic and semantic memories use different brain areas."]],
  ["Kaij","Psychological problems",["My sample was 174 pairs of male twins.","I used records from a temperance board.","My study took place in Sweden.","I did a twin study of alcoholism."]],
  ["Wiles et al.","Psychological problems",["Our study had 469 participants.","It was published in 2013.","One group had antidepressants only; the other had antidepressants plus CBT.","Our study was the CoBalT trial."]],
];
const WHO_BUCKS = [20,15,10,5];
const whoNo = () => dayNum(today())-dayNum("2026-12-01")+1;
function whoList(){ const L=WHO.filter(w=>taught(w[1])); return L.length>=6 ? L : WHO; }
function whoToday(){ const L=whoList(), O=shuffleR(L, rngFrom("who-order-v1")); return O[((whoNo()%O.length)+O.length)%O.length]; }
function whoSt(){ G.who=G.who||{}; const t=today(); Object.keys(G.who).forEach(k=>{ if(k<plusDays(t,-14)) delete G.who[k]; }); return G.who[t]=G.who[t]||{g:[], clue:1, done:false, won:false}; }
function whoOpts(){ const w=whoToday(), r=rngFrom("who-opts-"+today()), same=whoList().filter(x=>x!==w && x[1]===w[1]), other=whoList().filter(x=>x!==w && x[1]!==w[1]);
  return shuffleR([w].concat(shuffleR(same,r).slice(0,3), shuffleR(other,r)).slice(0,6), r).map(x=>x[0]); }
function whoStart(){ anPlay("who"); clearInterval(arc.timer); arc.phase="who"; arc.mode="who"; whoRender(); arcToTop(); }
function whoShare(){ const s=whoSt(); return `🕵️ Who Am I? #${whoNo()}\n${"🔍".repeat(s.won?s.clue-1:s.clue)}${s.won?"✅":"❌"} ${s.won?`got it in ${s.clue} clue${s.clue===1?"":"s"}`:"stumped!"}`; }
function whoRender(){ const w=whoToday(), s=whoSt(), opts=whoOpts();
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🕵️ Who Am I? #${whoNo()}</span><span class="spacer"></span><span class="pill">${s.done?"Done":"Clue "+s.clue+" of 4"}</span></div>
    ${s.done||s.g.length?"":`<p class="arc-note" style="margin:0 0 8px">A famous name from your GCSE. The clues get easier. Guess early for more Squeaks Bucks: ${WHO_BUCKS.join(", ")}. A wrong guess shows the next clue. Same mystery for everyone today.</p>`}
    <div class="who-clues">${w[2].map((c,i)=>i<(s.done?4:s.clue)?`<p class="who-clue${i===s.clue-1&&!s.done?" new":""}"><b>${i+1}</b>${esc(c)}</p>`:`<p class="who-clue hid"><b>${i+1}</b>???</p>`).join("")}</div>
    ${s.done?`<div class="who-end"><p class="score" style="font-size:34px">${s.won?"✅ "+esc(w[0])+"!":"It was "+esc(w[0])}</p><p class="muted">${s.won?`Got it in ${s.clue} clue${s.clue===1?"":"s"}: +${WHO_BUCKS[s.clue-1]} Squeaks Bucks.`:"Stumped this time. There's a new mystery tomorrow."} ${esc(TMAP[w[1]]?TMAP[w[1]].name:"")}</p>
      <div class="share" id="whoTxt">${esc(whoShare())}</div><p><button class="btn ghost" id="whoCopy">Copy result</button> <button class="btn" id="arcMenu">Arcade menu</button></p></div>`
    :`<div class="opts who-opts">${opts.map((o,i)=>`<button class="opt" data-who="${i}" ${s.g.includes(o)?"disabled":""}><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">Back to the arcade</button></p>`}`;
  document.querySelectorAll("[data-who]").forEach(b=>b.onclick=()=>whoGuess(opts[+b.dataset.who], b));
  const q=$("#arcQuit"); if(q) q.onclick=()=>{ arc.phase="menu"; renderArcade(); };
  const m=$("#arcMenu"); if(m) m.onclick=()=>{ arc.phase="menu"; renderArcade(); arcToTop(); };
  const c=$("#whoCopy"); if(c) c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(whoShare()).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); }; }
function whoGuess(name, el){ const s=whoSt(), w=whoToday(); if(s.done || s.g.includes(name)) return; s.g.push(name);
  if(name===w[0]){ s.done=s.won=true; addCoins(WHO_BUCKS[s.clue-1]); addXP(10,false); sfx("badge"); confetti(90); track("who", "clue "+s.clue); }
  else { sfx("no"); if(s.clue>=4){ s.done=true; track("who","stumped"); } else s.clue++; }
  save(); whoRender(); }

/* ---------- 🎊 Friday piñata: 10 right answers burst it. First burst each Friday wins a prize. ---------- */
const PIN_HITS = 10;
const isFriday = () => DEMO || new Date().getDay()===5;
function pinStart(){ if(!isFriday()){ toast("🎊","The piñata only comes out on Fridays","See you on Friday!",true); return; }
  anPlay("pinata"); clearInterval(arc.timer); arc.phase="pinata"; arc.mode="pinata";
  const ok=unlockedNow(); arc.base=shuffle(pool().filter(gameOK)); if(!arc.base.length) arc.base=shuffle(DATA.filter(d=>d.id<5000 && gameOK(d) && ok(d)));
  Object.assign(arc,{pin:{hits:0, miss:0, sel:null, q:null, fx:"", burst:false}, bi:0, xp:0}); resetCombo(); pinNext(); arcToTop(); }
function pinNext(){ const P=arc.pin; for(let n=0;n<20;n++){ if(arc.bi>=arc.base.length){ arc.base=shuffle(arc.base); arc.bi=0; } const d=arc.base[arc.bi++], c=mcFor(d); if(c.opts.every(o=>o.length<=110)){ P.q={d,c}; break; } } P.sel=null; P.fx=""; pinRender(); }
function pinArt(){ const P=arc.pin, h=P.hits, burst=!!P.burst, cracks=Math.min(5,Math.floor(h/2));
  return `<div class="pin-stage${P.fx?" "+P.fx:""}"><div class="pin-rope"></div>${burst?`<div class="pin-burst" aria-hidden="true">${"🍬🍭🍫🍬🍭🎉🍬🍫".split("").filter(x=>x.trim()).join("")}</div>`:`<svg class="pin-svg" viewBox="0 0 160 120" aria-hidden="true"><g transform="translate(20 10)">
    <rect x="10" y="40" width="90" height="44" rx="10" fill="#FF7043"/><g fill="none" stroke-width="6"><path d="M14 52H96" stroke="#FFEB3B"/><path d="M14 64H96" stroke="#4FC3F7"/><path d="M14 76H96" stroke="#AB47BC"/></g>
    <rect x="80" y="14" width="22" height="40" rx="8" fill="#FF7043"/><path d="M80 30H102" stroke="#FFEB3B" stroke-width="5"/><path d="M86 14l-2-14 8 10zM98 14l4-14-10 10z" fill="#FF7043"/><circle cx="96" cy="24" r="2.6" fill="#263238"/>
    <rect x="18" y="82" width="10" height="22" rx="4" fill="#FF7043"/><rect x="40" y="82" width="10" height="22" rx="4" fill="#FF7043"/><rect x="62" y="82" width="10" height="22" rx="4" fill="#FF7043"/><rect x="84" y="82" width="10" height="22" rx="4" fill="#FF7043"/>
    <path d="M10 52l-14 6 14 4" fill="#4FC3F7"/>${Array.from({length:cracks},(_,i)=>`<path d="M${24+i*15} 42l5 10-6 8 7 10" stroke="#3E2723" stroke-width="2" fill="none"/>`).join("")}</g></svg>`}
    <div class="pin-pet">${sqPet(burst?"ecstatic":P.sel!=null&&P.sel!==P.q.c.correct?"missed":"happy",80)}</div></div>`; }
function pinRender(){ const P=arc.pin, d=P.q.d, c=P.q.c, sel=P.sel, burst=!!P.burst, t=TMAP[d.t]||{c:"#888",name:d.t}, prize=G.pin&&G.pin.d===today()?G.pin:null;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🎊 Friday Piñata</span><span class="spacer"></span><span class="big">💥 ${Math.min(P.hits,PIN_HITS)}/${PIN_HITS}</span></div>
    <div class="progressline"><i style="width:${Math.min(1,P.hits/PIN_HITS)*100}%"></i></div>
    ${P.hits||sel!=null?"":`<p class="arc-note" style="margin:0 0 8px">Every right answer is a whack. ${PIN_HITS} whacks and it bursts! Wrong answers just swing and miss.</p>`}
    ${pinArt()}
    ${burst?`<div class="who-end"><p class="score" style="font-size:34px">🎉 It burst!</p><p class="muted">${prize&&prize.got?esc(prize.got):"Sweets everywhere!"}${P.miss?` · ${P.miss} miss${P.miss===1?"":"es"}`:" · no misses!"}</p><p><button class="btn" id="pinAgain">Hang up another one</button> <button class="btn ghost" id="arcMenu">Arcade menu</button></p></div>`
    :`<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)}</div>${d.sc?`<div class="sc">${esc(d.sc)}</div>`:""}<div class="q">${esc(d.q)}</div>
      <div class="opts">${c.opts.map((o,i)=>`<button class="opt ${sel==null?"":i===c.correct?"right":i===sel?"wrong":"dim"}" data-pin="${i}" ${sel==null?"":"disabled"}><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      ${sel!=null&&sel!==c.correct?`<div class="gapfb"><b style="color:var(--warn)">Swing and a miss!</b> <span class="muted">It was: ${esc(c.opts[c.correct])}</span></div>`:""}</div>
      ${sel!=null?`<p style="text-align:right;margin-top:10px"><button class="btn" id="pinNext">${P.hits>=PIN_HITS?"Burst it! ›":"Next swing ›"}</button></p>`:""}
      <p style="text-align:right;margin-top:6px"><button class="linkbtn" id="arcQuit">End game</button></p>`}`;
  document.querySelectorAll("[data-pin]").forEach(b=>b.onclick=()=>pinPick(+b.dataset.pin, b));
  const n=$("#pinNext"); if(n) n.onclick=()=>{ if(P.hits>=PIN_HITS){ P.sel=null; pinBurst(); } else pinNext(); };
  const a=$("#pinAgain"); if(a) a.onclick=pinStart;
  const q=$("#arcQuit"); if(q) q.onclick=()=>{ arc.phase="menu"; renderArcade(); };
  const m=$("#arcMenu"); if(m) m.onclick=()=>{ arc.phase="menu"; renderArcade(); arcToTop(); }; }
function pinPick(i, el){ const P=arc.pin; if(P.sel!=null) return; P.sel=i; const d=P.q.d, ok=i===P.q.c.correct;
  mark(d.id, ok?"k":"l"); trackMistake(d.id, ok, P.q.c.opts&&P.q.c.opts[i]); arc.xp+=answer({ok, el, mode:"arcade", topic:d.t})||0;
  if(ok){ P.hits++; P.fx="whack"; } else { P.miss++; P.fx="swing"; }
  pinRender(); }
function pinBurst(){ const P=arc.pin, t=today(); let got=""; if(P.burst) return; P.burst=true;
  if(!(G.pin && G.pin.d===t && G.pin.won)){ const c=[30,40,50,60][Math.floor(Math.random()*4)]+(P.miss?0:20); addCoins(c); got=`Prize: +${c} Squeaks Bucks${P.miss?"":" (including +20 for no misses)"}! 🍬`; G.pin={d:t, won:1, got}; save(); track("pinata", P.miss+" misses"); }
  else got="Sweets everywhere! (Today's prize is already yours: come back next Friday.)";
  G.pin.got=got; confetti(220, ["#FF7043","#FFEB3B","#4FC3F7","#AB47BC","#66BB6A"]); sfx("lvl"); pinRender(); }

function fmtTime(ms){ const s=Math.round(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function untilMidnight(){ const n=new Date(), m=new Date(n); m.setHours(24,0,0,0); const h=Math.floor((m-n)/36e5), mi=Math.floor((m-n)%36e5/6e4); return h?`${h}h ${mi}m`:`${mi}m`; }
/** Share card: one emoji per question, the topic's emoji if right and ❌ if wrong, in two rows of five. */
const TOPIC_EMOJI={"Memory":"💭","Perception":"👁️","Development":"🧸","RM":"🔬","Social influence":"👥","Language, thought & communication":"💬","Brain & neuropsychology":"🧠","Psychological problems":"💊","Exam skills":"📝"};
function shareText(){ const dd=G.daily[today()], e=dd.log.map((ok,i)=>ok?(TOPIC_EMOJI[(dd.items[i]||{}).t]||"⭐"):"❌");
  return `Fount Daily 10 #${dailyNo()}\n${e.slice(0,5).join("")}\n${e.slice(5,10).join("")}\n${dd.score}/10${dd.score===10?" 🏆":""} · ${fmtTime(dd.time)}`; }
const slim = d => ({id:d.id, t:d.t, q:d.q, a:d.a, sc:d.sc, def:d.def, term:d.term});
function streamItem(){
  if(arc.mode==="boss"){ if(arc.boss==="RM" && Math.random()<.4) return genRM(Math.random); if(arc.bi>=arc.base.length){ arc.base=shuffle(arc.base); arc.bi=0; } return arc.base[arc.bi++]; }
  const r=Math.random();
  if(r<.18) return pickR(EXAM_ITEMS(),Math.random);   // exam skills pushed into every game
  if(r<.26 && taught("RM")) return genRM(Math.random);
  if(!arc.base.length) return taught("RM") ? genRM(Math.random) : shuffle(EXAM_ITEMS())[0];
  if(arc.bi>=arc.base.length){ arc.base=shuffle(arc.base); arc.bi=0; }
  return arc.base[arc.bi++];
}
function startBoss(key, hard=false){
  if(stageInfo().locked.has(key)){ toast("🔒",`${TMAP[key].name} is locked for now`,`Get every topic to ${Math.round(stageInfo().cap*100)}% known to unlock it, then come back for the boss.`,true); return; }
  clearInterval(arc.timer);
  const order=d=>status(d.id)==="l"?0:status(d.id)===""?1:2;
  Object.assign(arc,{mode:"boss", boss:key, hard, phase:"play", i:0, score:0, right:0, lives:3, hp:hard?HARD_HP:BOSS_HP, log:[], xp:0, best:false, locked:false, t0:Date.now(), items:[], bi:0, rng:Math.random});
  arc.base=shuffle(DATA.filter(d=>d.t===key)).sort((a,b)=>order(a)-order(b));
  resetCombo(); arc.timer=setInterval(arcTick,100);
  arcNewQ(); renderArcade(); arcToTop();
}
function arcToTop(){ const a=$("#arcArea"), r=a.getBoundingClientRect(), hud=$("#hud").getBoundingClientRect().bottom; if(r.top<hud+8 || r.top>innerHeight*.5) scrollTo({top:scrollY+r.top-hud-12, behavior:reduced()?"auto":"smooth"}); }
function startArc(mode){ anPlay("arcade:"+mode); try{ pmNote({game:mode}); }catch(e){}
  if(mode==="lab" && !modeLock(mode)) return labMenu();
  if(NX_BUILD[mode] && !modeLock(mode)) return nxStart(mode);
  if(modeLock(mode)){ toast("🔒",`${MODES[mode].name} isn't in your games yet`, modeLock(mode), true); return; }
  if(mode==="flaw"||mode==="order") return gmStart(mode);
  if(mode==="match") return mtStart();
  if(mode==="maze") return mzStart();
  if(SQ_START[mode]) return SQ_START[mode]();
  if(mode==="swipe") return swStart();
  if(mode==="which") return wsStart();
  if(mode==="diag") return dgMenu();
  if(mode==="psychle") return psyStart();
  if(mode==="who") return whoStart();
  if(mode==="pinata") return pinStart();
  if(mode==="rare") return rareStart();
  if(mode==="escape") return escStart();
  if(mode==="showdown") return sdStart();
  if(mode==="crossword") return cwStart();
  if(mode==="trial") return trStart();
  if(mode==="news") return nwStart();
  if(mode==="jigsaw") return jgStart();
  if(mode==="casefile") return caseStart();
  if(mode==="sleigh") return isDecember() ? sleighStart() : undefined;
  if(mode==="duel" && !arc.duelGo){ duelOpen(); return; }
  if(mode==="boss"){ clearInterval(arc.timer); arc.phase="bossmenu"; arc.mode="boss"; renderArcade(); arcToTop(); return; }
  if(mode==="daily"){
    const dd=G.daily[today()];
    if(dd && (dd.done || dd.started)){ if(!dd.done){ dd.done=true; save(); } arc.mode="daily"; arc.phase="done"; arc.xp=0; arc.best=false; arc.log=(dd.items||[]).map((it,i)=>({item:it, ok:dd.log[i]})); renderArcade(); return; }
  }
  clearInterval(arc.timer);
  Object.assign(arc,{mode, phase:"play", i:0, score:0, right:0, lives:3, log:[], xp:0, best:false, locked:false, t0:Date.now(), items:[], base:[], bi:0});
  resetCombo();
  if(mode==="daily"){
    const rng=rngFrom("daily-"+today()), core=DATA.filter(d=>d.id<5000 && taught(d.t) && !heldItem(d.t, d.q+" "+d.a));
    const items=taught("RM") ? shuffleR(core,rng).slice(0,6).concat(shuffleR(EXAM_ITEMS(),rng).slice(0,2), [genRM(rng,"maths"), genRM(rng,"rm")]) : shuffleR(core,rng).slice(0,7).concat(shuffleR(EXAM_ITEMS(),rng).slice(0,3));
    { const L=stageInfo().locked; if(L.size){ const used=new Set(items.map(x=>x.id)), spare=shuffleR(core.filter(d=>!L.has(d.t) && !used.has(d.id)), rngFrom("daily-spare-"+today()));
        for(let i=0;i<items.length;i++) if(items[i] && L.has(items[i].t) && spare.length) items[i]=spare.shift(); } }   // locked topics stay locked, even in the Daily 10
    arc.items=shuffleR(items,rng); arc.rng=rng;
    G.daily[today()]={started:true, done:false, score:0, time:0, log:[], items:arc.items.map(slim)}; save();
  } else if(mode==="exam"){
    arc.items=taught("RM") ? shuffle(shuffle(EXAM_ITEMS()).slice(0,6).concat([genRM(Math.random,"rm"),genRM(Math.random,"rm"),genRM(Math.random,"rm"),genRM(Math.random,"maths")])) : shuffle(EXAM_ITEMS()).slice(0,10); arc.rng=Math.random;
  } else if(mode==="maths"){
    arc.items=Array.from({length:10},(_,i)=>genRM(Math.random, i<7?"maths":"rm")); arc.items=shuffle(arc.items); arc.rng=Math.random;
  } else if(mode==="fix"){
    const ok=unlockedNow(); arc.items=shuffle(DATA.filter(d=>G.mistakes[d.id]!==undefined && gameOK(d) && ok(d))).slice(0,10); arc.rng=Math.random;
    if(!arc.items.length){ arc.phase="menu"; renderArcade(); return; }
  } else if(mode==="cmd"){
    arc.items=shuffle(CMD_ITEMS()).slice(0,10); arc.rng=Math.random;
  } else if(mode==="duel"){
    const D=arc.duel; arc.duelGo=false; arc.rng=rngFrom("duel-"+D.code);
    arc.items=shuffleR(DATA.filter(d=>d.id<5000 && D.topics.includes(d.t)).sort((a,b)=>a.id-b.id), arc.rng).slice(0,10);
  } else if(mode==="terms"){
    const s=new Set(store.sel), L=stageInfo().locked; let p=TERMS.filter(x=>s.has(x.t) && taught(x.t) && !L.has(x.t) && !heldItem(x.t, x.term+" "+x.def)); if(p.length<10) p=TERMS.filter(x=>taught(x.t) && !L.has(x.t));
    arc.items=shuffle(p).slice(0,10);
  } else {
    const ok=unlockedNow(); arc.base=shuffle(pool().filter(gameOK)); if(!arc.base.length) arc.base=shuffle(DATA.filter(d=>d.id<5000 && gameOK(d) && ok(d))); arc.rng=Math.random;
    if(mode==="blitz") arc.end=Date.now()+60000;
    arc.timer=setInterval(arcTick,100);
  }
  arcNewQ(); renderArcade(); arcToTop();
}
function arcNewQ(){
  if(arc.i>=arc.items.length) arc.items.push(streamItem());
  const d=arc.items[arc.i];
  arc.cur = arc.mode==="terms" ? null : mcFor(d, arc.rng||Math.random);
  arc.locked=false; arc.tries=0; arc.hints=0;
  if(arc.mode==="surv") arc.qEnd=Date.now()+12000;
  if(arc.mode==="boss") arc.qEnd=Date.now()+bossSecs();
}
/* ---- game juice helpers ---- */
const heartsHTML = n => [0,1,2].map(i=>`<i class="hrt ${i<n?"":"gone"}">${i<n?"❤️":"🖤"}</i>`).join("");
function bump(el, cls){ if(!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function heartBreak(n){ document.querySelectorAll("#arcArea .hearts").forEach(h=>{ const i=h.querySelectorAll(".hrt")[Math.max(0,n)]; if(!i) return; h.setAttribute("aria-label", Math.max(0,n)+" lives left");
  i.classList.add("breaking"); i.innerHTML=`<span class="hb l">❤️</span><span class="hb r">❤️</span>`; setTimeout(()=>{ i.classList.remove("breaking"); i.classList.add("gone"); i.textContent="🖤"; }, 800); }); }
function lastLife(){ document.body.classList.toggle("lastlife", arc.phase==="play" && (arc.mode==="surv"||arc.mode==="boss") && arc.lives===1); }
function bossDmg(ic, dmg){ const bb=ic.closest(".bossbar"); if(!bb) return; const d=document.createElement("b"); d.className="boss-dmg"+(dmg>1?" crit":""); d.textContent=dmg>1?"−2 CRIT!":"−1";
  d.style.left=(ic.offsetLeft+ic.offsetWidth/2)+"px"; d.style.top=(ic.offsetTop)+"px"; bb.appendChild(d); setTimeout(()=>d.remove(), 1100); }
/* ---- RM Maths: the numbers as tiles + a dot plot; after answering, the working plays out ---- */
function mvData(d){ if(!d || d.kind!=="maths") return null; const k=/\bmean\b/i.test(d.q)?"mean":/\bmedian\b/i.test(d.q)?"median":/\bmode\b/i.test(d.q)?"mode":/\brange\b/i.test(d.q)?"range":null; if(!k) return null;
  const m=/were: ([\d, .]+?)\.(\s|$)/.exec(d.sc||""); if(!m) return null; const xs=m[1].split(",").map(x=>+x.trim()).filter(x=>x===x); return xs.length>=3 ? {k, xs} : null; }
function mvMount(d){ const D=mvData(d), q=document.querySelector("#arcArea .quiz-q .q"); if(!D || !q) return; arc.mv=D;
  const lo=Math.min(...D.xs), hi=Math.max(...D.xs), X=v=>20+(v-lo)/((hi-lo)||1)*260, stack={};
  const dots=D.xs.map(v=>{ const h=stack[v]=(stack[v]||0)+1; return `<circle class="mv-dot" data-v="${v}" cx="${X(v).toFixed(1)}" cy="${54-(h-1)*11}" r="5"/>`; }).join("");
  const labs=[...new Set(D.xs)].sort((a,b)=>a-b).filter((v,i,a)=>i===0||i===a.length-1||(X(v)-X(a[i-1])>16 && X(a[i+1])-X(v)>16)).map(v=>`<text x="${X(v).toFixed(1)}" y="76" text-anchor="middle">${v}</text>`).join("");
  q.insertAdjacentHTML("afterend", `<div class="mv" id="mv"><div class="mv-tiles" id="mvTiles">${D.xs.map((v,i)=>`<b data-v="${v}" data-i="${i}">${v}</b>`).join("")}</div>
    <svg class="mv-plot" viewBox="0 0 300 80" aria-hidden="true"><path d="M12 62H288" class="mv-axis"/>${dots}${labs}<g id="mvMark"></g></svg><div class="mv-cap" id="mvCap" aria-live="polite"></div></div>`); }
function mvReveal(){ const D=arc.mv, box=$("#mv"); if(!D || !box || box.dataset.done) return false; box.dataset.done=1; arc.mv=null;
  const xs=D.xs, n=xs.length, so=xs.slice().sort((a,b)=>a-b), lo=so[0], hi=so[n-1], X=v=>20+(v-lo)/((hi-lo)||1)*260, mark=$("#mvMark"), cap=$("#mvCap"), tiles=[...box.querySelectorAll("#mvTiles b")];
  const fmt=v=>Math.round(v*10)/10;
  if(D.k==="median"){ const first=tiles.map(t=>t.getBoundingClientRect().left), wrap=$("#mvTiles");
    tiles.slice().sort((a,b)=>a.dataset.v-b.dataset.v || a.dataset.i-b.dataset.i).forEach(t=>wrap.appendChild(t));
    tiles.forEach((t,i)=>{ const dx=first[i]-t.getBoundingClientRect().left; t.animate([{transform:`translateX(${dx}px)`},{transform:"none"}],{duration:reduced()?0:700, easing:"cubic-bezier(.3,.8,.3,1)"}); });
    const sorted=[...wrap.children], mid=n%2?[sorted[(n-1)/2]]:[sorted[n/2-1],sorted[n/2]], med=n%2?so[(n-1)/2]:(so[n/2-1]+so[n/2])/2;
    setTimeout(()=>mid.forEach(t=>t.classList.add("hot")), 650);
    mark.innerHTML=`<path class="mv-line" d="M${X(med)} 16V64"/><text class="mv-lab" x="${X(med)}" y="11" text-anchor="middle">median ${fmt(med)}</text>`;
    cap.textContent=`In order: ${so.join(", ")}. The middle ${n%2?"value is":"two are averaged to"} ${fmt(med)}.`; }
  else if(D.k==="mean"){ const sum=xs.reduce((a,b)=>a+b,0), m=sum/n;
    mark.innerHTML=`<path class="mv-line drop" d="M${X(m)} 16V64"/><text class="mv-lab" x="${X(m)}" y="11" text-anchor="middle">mean ${fmt(m)}</text>`;
    cap.textContent=`Add them up: ${xs.join(" + ")} = ${sum}. Divide by ${n}: ${sum} ÷ ${n} = ${fmt(m)}. It's the balance point of the dots.`; }
  else if(D.k==="mode"){ const c={}; xs.forEach(v=>c[v]=(c[v]||0)+1); const md=+Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
    box.querySelectorAll(`.mv-dot[data-v="${md}"]`).forEach(e=>e.classList.add("hot")); tiles.filter(t=>+t.dataset.v===md).forEach(t=>t.classList.add("hot"));
    cap.textContent=`${md} appears ${c[md]} times: the tallest stack of dots. That's the mode.`; }
  else { mark.innerHTML=`<path class="mv-brk" d="M${X(lo)} 24V16H${X(hi)}V24"/><text class="mv-lab" x="${(X(lo)+X(hi))/2}" y="11" text-anchor="middle">range ${hi-lo}</text>`;
    tiles.filter(t=>+t.dataset.v===lo||+t.dataset.v===hi).forEach(t=>t.classList.add("hot"));
    cap.textContent=`Highest ${hi} − lowest ${lo} = ${hi-lo}.`; }
  box.classList.add("shown"); return true; }
function arcTick(){
  if(arc.phase!=="play" || !(arc.mode==="blitz"||arc.mode==="surv"||arc.mode==="boss")) return;
  const now=Date.now(), left = arc.mode==="blitz" ? arc.end-now : arc.qEnd-now, total = arc.mode==="blitz"?60000:arc.mode==="boss"?bossSecs():12000;
  const f=$("#tbFill"), tm=$("#arcTime"), tb=$("#tb");
  if(f && !arc.locked){ f.style.width=Math.max(0,left/total*100)+"%"; tb.classList.toggle("low", left<(arc.mode==="blitz"?10000:4000)); }
  if(tm && !arc.locked){ const sec=Math.max(0,Math.ceil(left/1000)); tm.textContent=sec+"s"; const hurry=arc.mode==="blitz" && sec<=10 && sec>0; tm.classList.toggle("hurry", hurry);
    if(hurry && arc.tickSec!==sec){ arc.tickSec=sec; sfx("tick"); bump(tm,"beat"); } }
  if(arc.mode==="blitz" && left<=0) return arcFinish();
  if((arc.mode==="surv"||arc.mode==="boss") && left<=0 && !arc.locked) arcPick(-1);
}
function logResult(d, ok, el, picked){
  arc.log.push({item:d, ok});
  if(d.id) trackMistake(d.id, ok, picked);
  if(arc.mode==="daily"){ const dd=G.daily[today()]; if(dd){ dd.log=arc.items.map((x,j)=>arc.log[j]?arc.log[j].ok:false); dd.score=dd.log.filter(Boolean).length; dd.time=Date.now()-arc.t0; } }
  if(ok && d.kind==="maths") G.st.maths++;
  if(ok && d.t==="Exam skills") G.st.examR++;
  arc.xp += answer({ok, el, mode:"arcade", x2: arc.mode==="exam" || (d.t==="Exam skills"), topic:d.t, boss:arc.mode==="boss"});
  if(ok) arc.right++;
  if(!ok && d.id && status(d.id)!=="k") mark(d.id,"l");
}
function arcPick(i){
  if(arc.locked || arc.phase!=="play") return;
  arc.locked=true;
  const d=arc.items[arc.i], ok=i===arc.cur.correct, btns=[...document.querySelectorAll("#arcArea .opt")];
  btns.forEach((b,j)=>{ b.disabled=true; if(j===arc.cur.correct) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); else b.classList.add("dim"); });
  logResult(d, ok, btns[i]||btns[arc.cur.correct], arc.cur.opts&&arc.cur.opts[i]);
  let mvShown=false; try{ mvShown=arc.mode!=="blitz" && mvReveal(); }catch(e){}
  if(arc.mode==="exam"||arc.mode==="cmd"||arc.mode==="maths") try{ redPen(btns, i, arc.cur.correct, ok); }catch(e){}
  if(ok && arc.mode==="boss"){ const dmg=comboMult()>1?2:1; arc.hp=Math.max(0,arc.hp-dmg); const f=$("#hpFill"), tx=$("#hpTxt"), ic=$("#bossIco"); if(f) f.style.width=(arc.hp/bossMax()*100)+"%"; if(tx) tx.textContent=`${arc.hp}/${bossMax()} HP${arc.hard?" · 🔥 HARD MODE":""}`; if(ic){ ic.classList.remove("hit"); void ic.offsetWidth; ic.classList.add("hit"); bossDmg(ic, dmg); } const gh=$("#hpGhost"); if(gh) gh.style.width=(arc.hp/bossMax()*100)+"%"; const bb=$("#bossBar"); if(bb) bb.classList.toggle("angry", arc.hp>0 && arc.hp/bossMax()<=.34); }
  if(ok){ if(arc.mode==="blitz"){ arc.score+=Math.round(100*comboMult()); const s=$("#arcScore"); if(s){ s.textContent=arc.score.toLocaleString(); bump(s,"bump"); } } }
  else {
    if(arc.mode==="blitz"){ arc.end-=3000; floater("−3s", $("#arcTime"), "meh"); bump($("#arcTime"),"zap"); }
    if(arc.mode==="surv"||arc.mode==="boss"){ arc.lives--; heartBreak(arc.lives); lastLife(); }
    if(arc.mode==="boss") bump($("#bossIco"),"lunge");
    if(arc.mode==="boss"){ const say=$("#bossSay"); if(say) say.textContent=`“${bossLine(BOSSES[arc.boss])}”`; const a=$("#arcArea"); a.classList.remove("hurt"); void a.offsetWidth; a.classList.add("hurt"); }
    if(i===-1) floater("Time's up!", btns[arc.cur.correct], "meh");
  }
  const full=BY_ID[d.id]; if(!ok){ const qq=document.querySelector("#arcArea .quiz-q"); if(qq) qq.insertAdjacentHTML("beforeend", full ? mcExplainHTML(full, i>=0 ? arc.cur.opts[i] : "") : `<div class="why" style="background:var(--good-bg)"><b>✓ Answer:</b> ${esc(arc.cur.opts[arc.cur.correct])}</div>`); }
  if(ok && full && full.why && arc.mode!=="blitz"){ const qq=document.querySelector("#arcArea .quiz-q"); if(qq) qq.insertAdjacentHTML("beforeend", whyHTML(full)); }   // explain right answers too (not in Blitz: the clock is running)
  const wait = ok ? (full && full.why && arc.mode!=="blitz" ? 1800 : 380) : arc.mode==="blitz" ? 1600 : 2800;   // time to read the explanation (Blitz keeps it short: the clock is running)
  setTimeout(arcAdvance, mvShown ? Math.max(wait, ok?2800:3400) : wait);
}
/* examiner's red pen: a hand-drawn tick or cross, and a mark in the margin */
const PEN_TICK='<svg class="pen" viewBox="0 0 60 40" aria-hidden="true"><path pathLength="1" d="M6 22 C10 25 15 30 20 35 C28 22 40 10 56 4"/></svg>';
const PEN_CROSS='<svg class="pen" viewBox="0 0 60 40" aria-hidden="true"><path pathLength="1" d="M14 6 C24 16 36 26 46 35"/><path pathLength="1" class="p2" d="M46 5 C36 15 24 26 13 36"/></svg>';
function redPen(btns, i, c, ok){
  if(btns[c]) btns[c].insertAdjacentHTML("beforeend", PEN_TICK.replace('class="pen"', `class="pen${ok?"":" small"}"`));
  if(!ok && btns[i]) btns[i].insertAdjacentHTML("beforeend", PEN_CROSS);
  const q=document.querySelector("#arcArea .quiz-q"); if(q) q.insertAdjacentHTML("afterbegin", `<span class="pen-mark ${ok?"":"zero"}" aria-hidden="true">${ok?1:0}<small>/1</small></span>`);
}
function arcAdvance(){
  if(arc.phase!=="play") return;
  arc.i++;
  if(((arc.mode==="surv"||arc.mode==="boss") && arc.lives<=0) || (ROUND10[arc.mode] && arc.i>=10) || (arc.mode==="fix" && arc.i>=arc.items.length) || (arc.mode==="boss" && arc.hp<=0)) return arcFinish();
  if(arc.mode==="blitz" && arc.end<=Date.now()) return arcFinish();
  arcNewQ(); renderArcade();
}
/* gap-fill handlers */
function blanksHTML(d, o={}){ let li=0; const step=Math.min(55, 650/Math.max(1,d.term.replace(/[^a-z0-9]/gi,"").length)), typed=(o.typed||"").replace(/[^a-z0-9]/gi,"").toUpperCase();
  return d.term.split("").map(ch=>{ if(/\s/.test(ch)) return '<span class="gapsp"></span>'; if(!/[a-z0-9]/i.test(ch)) return `<span class="gapch">${esc(ch)}</span>`;
    const n=li++, show=n<arc.hints, ty=!show && !o.fin && typed[n];
    const cls=[show?"on":"", ty?"ty":"", o.flip===n?"flip":"", o.fin?("fin "+(o.fin==="ok"?"ok":"no")):""].join(" ");
    return `<span class="gapbox ${cls}" style="--d:${Math.round(n*step)}ms">${show?esc(ch.toUpperCase()):ty?esc(ty):""}</span>`; }).join(""); }
function gapTyped(){ const d=arc.items[arc.i], b=$("#blanks"), inp=$("#gapIn"); if(!b||!inp||arc.locked) return; b.innerHTML=blanksHTML(d,{typed:inp.value}); }
function gapHint(){ if(arc.locked) return; const d=arc.items[arc.i], letters=d.term.replace(/[^a-z0-9]/gi,"").length; if(arc.hints>=letters-1) return; arc.hints++; $("#blanks").innerHTML=blanksHTML(d,{flip:arc.hints-1, typed:$("#gapIn").value}); $("#gapIn").focus(); sfx("tick"); }
function gapCheck(){
  if(arc.locked) return; const inp=$("#gapIn"), d=arc.items[arc.i];
  if(!inp.value.trim()){ inp.focus(); return; }
  if(normT(inp.value)==="pavlov") setTimeout(()=>foundScroll("pavlov"),900);
  if(termMatch(inp.value,d)) return gapDone(true);
  arc.tries++;
  if(arc.tries>=2) return gapDone(false);
  inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake");
  $("#gapFb").innerHTML=`<span style="color:var(--warn)">Not quite. One more go, or take a hint.</span>`; sfx("no"); inp.select();
}
function gapDone(ok){
  if(arc.locked) return; arc.locked=true;
  const d=arc.items[arc.i], pts = ok ? Math.max(1,3-arc.hints) : 0;
  arc.score+=pts;
  arc.hints=99; $("#blanks").innerHTML=blanksHTML(d,{fin:ok?"ok":"no"});
  $("#gapIn").disabled=true;
  $("#gapFb").innerHTML = ok ? `<b style="color:var(--good)">✓ ${esc(d.term)}</b> · +${pts} point${pts>1?"s":""}` : `<b style="color:var(--warn)">The answer is: ${esc(d.term)}</b>`;
  logResult(d, ok, $("#gapGo"));
  $("#gapActs").innerHTML=`<button class="btn" id="gapNext">${arc.i>=9?"See results":"Next"}<kbd>Enter</kbd></button>`;
  const nx=$("#gapNext"); nx.focus({preventScroll:true}); nx.onclick=arcAdvance;
  if(ok) setTimeout(()=>{ if(arc.phase==="play" && $("#gapNext")===nx) arcAdvance(); }, 1100);
}
function arcFinish(){
  if(arc.phase!=="play") return;
  clearInterval(arc.timer); arc.phase="done"; arc.best=false; track("game_finish", `${arc.mode==="boss"?"boss "+arc.boss:arc.mode}: ${arc.right} right${arc.quit?" (ended early)":""}`);
  let bonus=0; const st=G.st;
  if(arc.mode==="blitz"){ bonus=arc.right*2; if(arc.score>st.blitz && arc.score>0){ st.blitz=arc.score; arc.best=true; } if(arc.right>st.blitzR) st.blitzR=arc.right; }
  if(arc.mode==="surv"){ bonus=arc.right*3; if(arc.right>st.surv && arc.right>0){ st.surv=arc.right; arc.best=true; } }
  const fin=!arc.quit && arc.right>0; arc.quit=false;
  if(arc.mode==="exam"){ bonus=(fin?20:0)+arc.right*6; if(arc.right>st.exam){ st.exam=arc.right; arc.best=true; } }
  if(arc.mode==="maths"){ bonus=(fin?10:0)+arc.right*4; if(arc.right>st.mathsBest){ st.mathsBest=arc.right; arc.best=true; } }
  if(arc.mode==="boss"){
    const win=arc.hp<=0, flaw=win&&arc.lives===3, r=G.bosses[arc.boss]||{tries:0,wins:0,bestHp:BOSS_HP};
    r.tries++; r.bestHp=Math.min(r.bestHp,arc.hp);
    if(win) addCoins(25);
    if(win && arc.hard){ if(!r.hardWon) arc.best=true; r.hardWon=true; G.st.hardWins=(G.st.hardWins||0)+1; }
    else if(win){ if(!r.won) arc.best=true; r.won=true; r.wins=(r.wins||0)+1; if(flaw){ if(!r.flawless) arc.best=true; r.flawless=true; } }
    G.bosses[arc.boss]=r; bonus = win ? (arc.hard?200:100)+(flaw?50:0) : arc.right*3;
    if(win){ G.st.bossWins=(G.st.bossWins||0)+1; if(flaw) G.st.flawless=(G.st.flawless||0)+1; }
  }
  if(arc.mode==="fix"){ bonus=arc.right*3; }
  if(arc.mode==="terms"){ bonus=(fin?10:0)+arc.score*2; if(arc.score>st.terms){ st.terms=arc.score; arc.best=true; } }
  if(arc.mode==="daily"){
    const log=arc.items.map((x,i)=>arc.log[i]?arc.log[i].ok:false), score=log.filter(Boolean).length;
    G.daily[today()]={started:true, done:true, score, time:Date.now()-arc.t0, log, items:arc.items.map(slim)};
    arc.log=arc.items.map((x,i)=>({item:x, ok:log[i]}));
    bonus=(fin?30:0)+score*5; if(score===10) bonus+=50;   // no base bonus for opening it and quitting
  }
  if(Date.now()-arc.t0<5000) G.flags.ragequit=1;
  if(arc.mode==="blitz" && arc.score===450) G.flags.shock450=1;
  if(arc.mode==="boss"){ const win=arc.hp<=0;
    if(win && arc.lives===1) G.flags.comeback=1;
    if(!win && arc.lives<=0 && arc.log.length<=3) G.flags.ouch=1;
    if(win){ const t=today(); G.bossDays={[t]:[...new Set([...(G.bossDays[t]||[]), arc.boss])]}; if(G.bossDays[t].length>=3) G.flags.bossrush=1; } }
  bonus*=gotdMult(); arc.xp+=bonus; addXP(bonus,false); checkPal();
  if(arc.best || (arc.mode==="daily" && G.daily[today()].score>=8)){ confetti(200); sfx("lvl"); }
  checkBadges(); save(); renderArcade();
}


/* ================= SPOT THE FLAW + PUT IT IN ORDER ================= */
// [scenario, flaw, [wrong flaws], fix, [wrong fixes], why]
const FLAWS = [
 ["A teacher tested whether music helps memory using 8 friends from her own Year 11 class.", "The sample is small and biased: only 8 of her friends", "Deception: the friends were misled about the true aim", "Low mundane realism: music is never used while revising", "Researcher bias: she used a recording of the words", "Use a larger random sample from different year groups", "Use counterbalancing so half hear music first", "Debrief the friends at the end of the study", "Run it as a field experiment in a real exam hall", "Her friends may not represent all students and may guess the aim, so the findings can't be generalised."],
 ["Participants learned a list of words in silence, then the same participants learned a second list with music. Silence was always first.", "Order effects: practice or tiredness could explain the difference", "Participant variables: different people were in each condition", "Demand characteristics: a confederate gave the answers", "Ethics: participants were harmed by the music", "Counterbalance: half do music first, half do silence first", "Use independent groups with different word lists", "Use a larger sample from the same class", "Tell participants the aim before they start", "If silence always comes first, any difference could be due to practice or boredom rather than the music."],
 ["Volunteers from a sports club drank an energy drink; volunteers from a chess club drank water. Then both groups did a reaction-time test.", "Participant variables: the sports club group may already have faster reactions", "Order effects: everyone did water first, then energy drink", "Experimenter bias: the researcher timed both groups", "Low ecological validity: reaction tests are never used", "Take one group of people and randomly allocate them to the two conditions", "Use counterbalancing so half drink water first", "Use a bigger sample from the sports club only", "Give both groups the energy drink", "The groups differ in more than the drink, so the difference may be caused by the people, not the IV."],
 ["A researcher asked 'Don't you agree that phones are bad for teenagers?' in a questionnaire.", "It is a leading question, which pushes people towards an answer", "It is a closed question, so it gives too little detail", "It is an open question, so answers are hard to compare", "It breaks confidentiality by asking for names", "Rewrite it neutrally, e.g. 'How do you think phones affect teenagers?'", "Turn it into a yes/no question so it is quicker to analyse", "Give it to a larger and more varied sample", "Ask it face to face in an unstructured interview", "Leading questions bias the answers, so the data is not valid."],
 ["Students wrote their names on a questionnaire about how many hours they revise, then handed it to their teacher.", "Social desirability bias: students may exaggerate their revision", "Order effects: students answered the questions in the same order", "Leading questions push students towards an answer", "Researcher bias: the teacher wrote the questions", "Make the questionnaire anonymous and collect it in a sealed box", "Use counterbalancing so questions are in different orders", "Rewrite the questions so they are less leading", "Give the questionnaire to a larger sample of students", "People want to look good to the teacher, so their answers may not be honest."],
 ["One observer sat in a park and wrote down anything she thought counted as 'aggressive behaviour' between children.", "Observer bias and no behavioural categories", "Order effects: the children were watched in the same order", "Demand characteristics: the children knew they were watched", "Ethics: the children's parents gave no consent", "Use two observers with clear behavioural categories and check inter-observer reliability", "Use counterbalancing to vary the order of observations", "Use a covert observation so children don't know", "Get consent from parents before observing", "Without set categories, one observer may record what they expect, so the data isn't reliable."],
 ["In a memory test, the condition with background noise was run at 4 pm and the silent condition at 9 am.", "Time of day is a confounding variable", "Social desirability bias: participants wanted to look clever", "Leading questions in the instructions", "Demand characteristics: participants guessed the aim", "Test both conditions at the same time of day", "Make the word list anonymous so no one feels judged", "Use a larger sample tested at 4 pm", "Use standardised instructions for both conditions", "Afternoon tiredness could explain worse recall, rather than the noise."],
 ["A researcher who knew the hypothesis read the word lists aloud and scored the recall herself.", "Researcher (experimenter) bias", "Social desirability bias: participants wanted to look clever", "Order effects: the lists were always read in the same order", "Sample bias: only psychology students took part", "Use a recording of the words and a scorer who doesn't know the hypothesis (blind)", "Ask participants to rate how well they think they did", "Use counterbalancing so lists are read in a different order", "Use a random sample from a wider population", "She might read some words more clearly or score generously in the condition she expects to do better."],
 ["Participants went without food for 24 hours before rating how bright pictures of food looked.", "Ethics: risk of harm and distress from going without food", "Order effects: the pictures were always shown in the same order", "Low control: the brightness of the pictures varied", "Social desirability bias: participants lied about hunger", "Shorten the time without food, check health first and remind them of the right to withdraw", "Show the pictures in a different random order", "Make sure all pictures are equally bright", "Ask participants to rate their hunger anonymously", "Going without food for a whole day could make people unwell, so they aren't protected from harm."],
 ["A psychologist found that the more hours teenagers spend gaming, the lower their grades. She concluded gaming causes low grades.", "A correlation can't show cause and effect", "The sample is too small to show a correlation", "Social desirability bias: teenagers lied about their grades", "It is a negative correlation, so it shows no relationship", "Say it shows a relationship only, and suggest a third variable, e.g. lack of sleep", "Use a larger sample so the correlation proves cause", "Ask teachers for grades instead of the teenagers", "Plot the results on a bar chart instead", "Something else (e.g. less sleep or less support at home) could cause both."],
 ["Passers-by in a shopping centre were secretly filmed to see if they would help a confederate who fell over. They were never told.", "No debrief and no consent", "Order effects: people saw the confederate fall more than once", "Low mundane realism: people rarely see someone fall", "Researcher bias: the confederate chose who to film", "Debrief people afterwards and give them the right to withdraw their data", "Make sure each person only sees one fall", "Run it in a lab where it can be controlled", "Use a random sample of shoppers instead", "Deceiving the public without debriefing them is unethical; they may also have been distressed."],
 ["To test conformity, students were asked to judge line lengths with confederates in a classroom. All the students were psychology students.", "Psychology students may know about Asch and guess the aim (demand characteristics)", "Order effects: they judged the lines in the same order", "The sample was too small to find any conformity", "Low control: the line lengths changed between trials", "Use students who don't study psychology", "Use counterbalancing so the line order varies", "Use a much larger sample of psychology students", "Use a computer to show the lines identically", "If they guess the aim, they may change their behaviour, so the results are not valid."],
 ["A study measured 'helpfulness' but didn't say how it would be measured.", "The DV is not operationalised", "The sample was too small to measure helpfulness", "There were order effects between the conditions", "Social desirability bias in a questionnaire", "Define it as something measurable, e.g. the number of dropped pens picked up in 1 minute", "Use counterbalancing to remove order effects", "Use a larger and more varied sample", "Ask people to rate their helpfulness anonymously", "If the DV isn't operationalised, it can't be measured consistently or replicated."],
 ["Each participant received slightly different instructions depending on which researcher they met.", "No standardised instructions, so it is less reliable", "Order effects, as everyone did the tasks in one order", "The sample was biased because it used volunteers", "There was no control group to compare with", "Use the same written or recorded instructions for everyone", "Use counterbalancing to vary the order of tasks", "Use a random sample instead of volunteers", "Add a control group who get no instructions", "Different instructions could change performance, and the study couldn't be replicated."],
 ["A researcher tested the memory of 10 people aged over 80 and concluded that memory gets worse with age for everyone.", "Overgeneralising from a small, unrepresentative sample with no comparison group", "Order effects, as the same people did the test twice", "Social desirability bias, as they wanted to look young", "Low mundane realism, as memory tests are artificial", "Compare a larger sample of different age groups", "Use counterbalancing so they do the tests in a different order", "Make the memory test anonymous", "Use a more realistic task such as a shopping list", "Without a younger comparison group, you can't conclude anything about change with age."],
 ["To see if a revision app works, students who downloaded it were compared with students who didn't.", "Self-selection: students who download the app may already be more motivated", "Order effects: students used the app before the test", "Social desirability bias: students lied about using it", "Researcher bias: the app makers wrote the test", "Randomly allocate students to use the app or not", "Use counterbalancing so half test before using the app", "Make the questions about the app anonymous", "Ask a researcher with no link to the app to mark it", "More motivated students might do better anyway, so the app may not be the cause."],
 ["An interviewer asked questions about stress, nodding and smiling whenever participants said they were very stressed.", "Interviewer bias / effects: the nods may encourage certain answers", "Order effects: the questions were always in the same order", "The sample was too small to measure stress", "It used closed questions, so it lacked detail", "Train the interviewer to stay neutral, or use a structured interview script", "Use counterbalancing to vary the order of questions", "Interview a larger and more varied sample", "Add some open questions about stress", "The interviewer's reactions may change what participants say, so data is less valid."],
 ["Ten children were tested in a cramped noisy room for one condition and a quiet room for the other.", "Situational variables differ between conditions", "Social desirability bias: the children wanted to please", "The sample was biased because they were volunteers", "Demand characteristics: the children guessed the aim", "Test all children in the same room under the same conditions", "Tell the children their answers are anonymous", "Use a random sample of children", "Don't tell the children what the study is about", "The room, not the IV, could explain any difference."],
 ["A conformity study used only men from one American university in the 1950s.", "Biased sample: androcentric, ethnocentric and dated", "Order effects: the men judged the lines in one order", "The task was too realistic to need control", "Too few trials to measure conformity", "Include women and people from other cultures, today", "Use counterbalancing so the line order varies", "Use a computer to show the lines", "Add more trials to each session", "The findings may not apply to women, other cultures or the present day."],
 ["Participants were told the study was about vision, but it was really about obedience. They were not told the truth afterwards.", "Deception without a debrief", "Order effects: everyone did the tasks in the same order", "The sample was biased because it used volunteers", "Low mundane realism: the task was artificial", "Debrief fully at the end, explain the true aim and offer the right to withdraw data", "Use counterbalancing to vary the order of tasks", "Use a random sample instead of volunteers", "Use a more realistic task", "Deception can be acceptable if needed, but participants must be debriefed."],
 ["A study used a matched pairs design but matched participants only on their favourite colour.", "They were matched on an irrelevant variable", "Order effects: each pair did the conditions in one order", "The sample was too small to match properly", "Participants guessed the aim from their colour", "Match on variables that affect the DV, e.g. memory ability or age", "Use counterbalancing for each pair", "Use a larger sample so pairs are closer", "Keep participants' favourite colours secret", "Matching only controls participant variables if it is on something that could affect the results."],
 ["A researcher compared the reaction times of gamers and non-gamers and concluded that gaming improves reactions.", "It's a quasi/natural comparison: people weren't randomly allocated, so it can't show gaming caused it", "Order effects: the gamers were tested first", "The sample was too large to analyse", "Researcher bias: the researcher timed the tests by hand", "Say it shows a difference only; people with quick reactions may choose to game", "Use counterbalancing so non-gamers are tested first", "Use a smaller sample of gamers", "Use a computer to time the reactions", "Gamers may already have faster reactions, so cause and effect can't be shown."],
 ["Children were asked the same question twice by an adult in a conservation task, and changed their answer the second time.", "Demand characteristics: being asked twice suggests the first answer was wrong", "Order effects: the counters were always shown first", "The sample was too large, so children were rushed", "Low mundane realism: counting is not an everyday task", "Ask the question only once, or make the change look accidental (naughty teddy)", "Use counterbalancing so the question comes first", "Use a smaller sample of children", "Use real objects like sweets instead of counters", "Children may think the adult wants a different answer, so the task underestimates them."],
 ["Only 6 participants, including the lead researcher and his wife, took part in a brain-scan study.", "Tiny sample and researcher bias (they knew the aim)", "Order effects: the scans were done in the same order", "Social desirability bias: they wanted to impress", "Leading questions in the scanner instructions", "Use a larger sample of participants who don't know the aim", "Use counterbalancing so the scans vary in order", "Make the scans anonymous", "Rewrite the instructions so they are neutral", "It can't be generalised, and those who know the aim may change their behaviour."],
 ["A sleep study recorded hours of sleep by asking people to guess how much they slept last month.", "Unreliable self-report based on memory", "Order effects: the questions were asked in the same order", "Researcher bias: the researcher chose who to ask", "The IV was not operationalised", "Use a sleep diary each night or a sleep tracker", "Use counterbalancing so the questions vary in order", "Use a random sample instead", "Define the IV more precisely", "People's guesses about the past may be inaccurate, so the data isn't valid."]
];

// [title, steps in order]
const ORDERS = [
 ["Synaptic transmission",["An electrical impulse travels down the neuron","It reaches the presynaptic terminal","Neurotransmitters are released into the synapse","They bind to receptors on the postsynaptic neuron","The message is passed on to the next neuron"]],
 ["Multi-store model",["Information enters sensory memory","Attention transfers it to short-term memory","Rehearsal transfers it to long-term memory","Retrieval brings it back to short-term memory"]],
 ["Piaget's stages",["Sensorimotor (0–2)","Pre-operational (2–7)","Concrete operational (7–11)","Formal operational (11+)"]],
 ["James-Lange theory",["Event (e.g. seeing a bear)","Physiological arousal","Interpretation of the arousal","Emotion (e.g. fear)"]],
 ["Fight or flight",["A threat is detected","The hypothalamus activates the sympathetic nervous system","Adrenaline is released from the adrenal glands","Heart rate and breathing increase","Once the threat passes, the parasympathetic system returns the body to rest"]],
 ["A CBT session",["Identify negative thoughts","Record them in a thought diary","The therapist disputes them: 'Where is the evidence?'","Replace them with more rational thoughts","Practise with homework between sessions"]],
 ["Answering 'Describe a study' (AMRC)",["Aim","Method","Results","Conclusion"]],
 ["A TDEE paragraph",["Term: 'One strength is research support'","Define: 'This means that…'","Evidence: 'For example…'","Explain: 'This is a strength because…'"]],
 ["Random sampling",["Identify the target population","Get a list of everyone in it","Give each person a number or put names in a hat","Draw the required number at random"]],
 ["Stratified sampling",["Identify the subgroups (strata) in the population","Work out what proportion each subgroup is","Choose that proportion of the sample from each subgroup","Select people in each subgroup randomly"]],
 ["Carrying out an experiment",["Write a hypothesis","Operationalise the IV and DV","Choose a design and sample","Run the study with standardised instructions","Debrief participants","Analyse the results"]],
 ["Calculating a percentage to 2 s.f.",["Divide the part by the total","Multiply by 100","Look at the third significant figure","Round to two significant figures"]],
 ["Finding the median",["Write the scores out","Put them in order from smallest to largest","Find the middle score","If there are two middle scores, find the mean of them"]],
 ["Aversion therapy (classical conditioning)",["Alcohol produces pleasure","Alcohol is paired with an emetic drug (e.g. Antabuse)","The drug makes the person vomit","Alcohol becomes associated with feeling sick","The person avoids alcohol"]],
 ["Von Frisch's bees: what happens",["A forager bee finds food","It returns to the hive","It dances: round dance if close, waggle dance if far","Other bees follow the direction and distance","They fly to the food"]],
 ["Milgram's procedure",["Volunteers answer a newspaper advert","A rigged draw makes the participant the 'teacher'","The learner is strapped into a chair in another room","The teacher gives shocks for wrong answers, rising by 15V","The experimenter uses verbal prods if they want to stop","Participants are debriefed and meet the learner"]],
 ["Piliavin's subway study",["A confederate boards the train","About 70 seconds after it leaves, he collapses","Observers record who helps and how quickly","If no one helps, a 'model' confederate helps","The victim gets off at the next stop"]],
 ["Hebb's theory",["We learn something new","Neurons fire together","Repeated practice strengthens the connections","Cell assemblies form","The skill becomes quick and automatic"]],
 ["Bruner and Minturn",["Participants are split into two groups","One group sees letters, the other numbers","Both see the same ambiguous 'broken B'","Letters group mostly report B; numbers group mostly 13","Conclusion: expectation affects perceptual set"]],
 ["Writing a 9-marker",["Read the question and spot the command words","Describe for 4 marks (AMRC or four key points)","Apply to the scenario if there is one","Write three TDEE paragraphs","Check each paragraph explains why it matters"]],
];

ORDERS.push(...[["Multi-store model: losing information", ["Information not attended to is lost from sensory memory", "Information in STM not rehearsed decays", "Information in STM can be displaced by new information", "Information in LTM may be hard to retrieve"]], ["Gregory's constructivist theory", ["Sensory information enters the eyes", "The brain uses past experience to form a hypothesis", "We perceive the most likely interpretation", "If cues are misleading, we may be fooled by an illusion"]], ["Early brain development", ["Brain stem develops first (basic functions like breathing)", "Thalamus develops (relays sensory information)", "Cerebellum develops (balance and coordination)", "Cortex develops last (thinking and language)"]], ["Agency theory", ["An authority figure gives an order", "The person sees them as legitimate", "The person shifts from autonomous to agentic state", "They obey and don't feel responsible", "They may feel moral strain"]], ["Bystander: Latané and Darley's steps", ["Notice the event", "Interpret it as an emergency", "Take responsibility", "Decide how to help", "Help"]], ["SSRI action", ["Serotonin is released into the synapse", "It binds to receptors on the next neuron", "SSRIs block reuptake into the presynaptic neuron", "More serotonin stays in the synapse", "Mood, sleep and energy improve"]], ["Designing an experiment", ["Decide on the aim", "Write a hypothesis", "Choose the IV and operationalise the DV", "Choose a sampling method and design", "Run a pilot study", "Carry out the study and debrief"]], ["Systematic sampling", ["Get a list of the target population", "Decide how many you need", "Work out the interval (n)", "Pick every nth person on the list"]], ["Hughes' policeman doll study", ["Children were introduced to the model and dolls", "One policeman doll was placed by the walls", "The child hid the boy doll from it", "A second policeman was added", "90% hid the boy from both"]], ["CBT thought diary", ["Write down the situation", "Write the emotion felt", "Write the automatic negative thought", "Write a more rational response", "Rate how you feel now"]]]);
FLAWS.push(...[
 ["A researcher tested whether energy drinks improve memory but only tested 5 people.", "The sample is too small to generalise from", "Order effects: they tested memory before the drink", "Low control: the type of drink varied", "Social desirability bias: they lied about the drink", "Use a much larger sample", "Use counterbalancing for the drink and no drink conditions", "Use exactly the same drink for everyone", "Make the memory test anonymous", "With only 5 people, a few unusual scores could distort the results."],
 ["In a memory study, the same word list was used in both conditions of a repeated measures design.", "Practice effects: they may remember words from the first condition", "Social desirability bias: participants wanted to look clever", "Sample bias: only students took part", "Leading questions in the instructions", "Use two different but equally difficult word lists", "Ask participants to rate their own memory", "Use a random sample from the wider population", "Rewrite the instructions so they are neutral", "Recognising the list again would boost recall in the second condition."],
 ["A questionnaire about wellbeing used only yes/no questions.", "Closed questions give little detail about how people feel", "Order effects: the questions were always in the same order", "Leading questions push people towards an answer", "The sample was too large to analyse", "Add some open questions or a rating scale", "Use counterbalancing to vary the order of questions", "Rewrite the questions so they are neutral", "Use a smaller sample so it is quicker", "Yes/no answers can't capture how strongly people feel."],
 ["A study of children's sharing was carried out without asking parents.", "No informed consent for under-16s", "Order effects: the children did the tasks in one order", "Observer bias: there were no behavioural categories", "Sample bias: only one school took part", "Get consent from parents/carers and the school first", "Use counterbalancing to vary the order of tasks", "Agree clear behavioural categories", "Include children from several schools", "Children can't give fully informed consent themselves."],
 ["A researcher concluded that a revision app works, after testing it only on top-set students.", "Biased sample: top-set students may not represent all students", "Order effects: top-set students did the test first", "Social desirability bias: students liked the app", "Researcher bias: the teacher marked the test", "Test it on students from all sets, randomly allocated", "Use counterbalancing so the test comes first for half", "Make the questions about the app anonymous", "Ask an independent researcher to mark it", "Top-set students might do well anyway."],
 ["Observers counted 'aggressive acts' in a playground, but each observer defined aggression differently.", "Low inter-observer reliability: no shared behavioural categories", "Order effects: the observers watched in the same order", "The sample was too small to see aggression", "Demand characteristics: the children knew they were watched", "Agree clear behavioural categories and check observers' agreement", "Use counterbalancing to vary when observers watch", "Watch a larger playground with more children", "Use a covert observation so the children don't know", "If observers disagree on what counts, the data isn't reliable."],
 ["In a study on noise and concentration, the noisy condition used loud music and the quiet condition used a different room with comfy chairs.", "Confounding variable: the room/chairs differ as well as the noise", "Social desirability bias: participants wanted to seem focused", "The sample was too small to compare conditions", "Leading questions in the instructions", "Keep everything the same except the noise level", "Make participants' scores anonymous", "Use a larger sample in each condition", "Rewrite the instructions so they are neutral", "If the rooms differ, you can't tell which change caused the results."],
 ["A survey on exam stress was handed out in the week after exams finished.", "Timing: stress may have dropped, so results won't reflect exam stress", "Leading questions push students towards an answer", "The sample was too small to measure stress", "Social desirability bias: students wanted to seem calm", "Give the survey during the exam period", "Rewrite the questions so they are neutral", "Give it to a larger sample of students", "Make the survey anonymous", "The timing changes what's being measured."],
 ["A researcher told participants 'I expect people who chew gum to remember more' before the test.", "Demand characteristics / experimenter bias", "Order effects: gum chewers were tested first", "The sample was too small to compare groups", "Low mundane realism: chewing gum is artificial", "Don't tell participants the hypothesis; use standardised instructions", "Use counterbalancing so the gum condition varies", "Use a larger sample in each condition", "Use a more realistic everyday memory task", "Knowing what's expected can change how people perform."],
 ["A correlation found that ice-cream sales and sunburn cases rise together, so the researcher said ice cream causes sunburn.", "Correlation doesn't show cause: hot, sunny weather causes both", "The sample was too small to find a correlation", "It is a negative correlation, so it shows no link", "Sunburn cases were not operationalised", "Identify the third variable (sunny weather) and avoid claiming cause", "Collect data over more years so the correlation proves cause", "Measure sunburn more precisely, e.g. by hospital visits", "Plot the results on a bar chart instead", "A third variable explains both."]
]);
const gm = {kind:null, items:[], i:0, step:0, score:0, max:0, picked:[], wrongs:0, xp:0, log:[], locked:false};
function gmStart(kind){ anPlay(kind);
  clearInterval(arc.timer); arc.phase="game"; arc.mode=kind;
  Object.assign(gm,{kind, i:0, step:0, score:0, picked:[], wrongs:0, xp:0, log:[], locked:false});
  if(kind==="flaw"){ gm.items=freshTake("flaw",FLAWS,8,f=>f[0]).map(f=>({f, o1:shuffle([f[1],...f[2]]), o2:shuffle([f[3],...f[4]])})); gm.max=16; }
  else { gm.items=freshTake("order",ORDERS,6,o=>o[0]).map(o=>({o, pool:shuffle(o[1].map((s,i)=>({s,i})))})); gm.max=gm.items.reduce((a)=>a+3,0); }
  resetCombo(); gmRender(); arcToTop();
}
function gmTop(){ const m=MODES[gm.kind]; return `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span><span>Points</span><span class="big">${gm.score}</span><span class="big">${gm.i+1}/${gm.items.length}</span></div><div class="progressline"><i style="width:${gm.i/gm.items.length*100}%"></i></div>`; }
/* Spot the Flaw: the exact phrase that holds the flaw in each study (lit up once you find it) */
const FLAW_HL = ["8 friends from her own Year 11 class", "Silence was always first", "volunteers from a chess club", "'Don't you agree that phones are bad for teenagers?'", "wrote their names", "anything she thought counted as 'aggressive behaviour'", "at 4 pm and the silent condition at 9 am", "who knew the hypothesis", "went without food for 24 hours", "She concluded gaming causes low grades", "They were never told", "All the students were psychology students", "didn't say how it would be measured", "slightly different instructions", "memory gets worse with age for everyone", "students who downloaded it", "nodding and smiling", "a cramped noisy room", "only men from one American university in the 1950s", "They were not told the truth afterwards", "only on their favourite colour", "concluded that gaming improves reactions", "the same question twice", "including the lead researcher and his wife", "guess how much they slept last month", "Participants knew whether their drink had caffeine in it", "ended up with very different totals", "students chose for themselves", "wrote their names on it and handed it to their form tutor", "one condition was tested at 9am and the other at 3pm", "concluded that video games cause aggression", "secretly watched shoppers in a private changing room", "several participants said the instructions were confusing", "told they had to finish every task before they could leave", "only 3 in the 'no sleep' group", "almost everyone scored 5 out of 5", "while smiling and nodding", "only tested 5 people", "the same word list was used in both conditions", "used only yes/no questions", "without asking parents", "testing it only on top-set students", "each observer defined aggression differently", "a different room with comfy chairs", "in the week after exams finished", "'I expect people who chew gum to remember more'", "so the researcher said ice cream causes sunburn"];
function flawSc(f, lit){ const ph=[...FLAW_HL].sort((a,b)=>b.length-a.length).find(p=>f[0].includes(p)); let h=esc(f[0]);
  if(lit && ph){ const e=esc(ph); h=h.replace(e, `<mark class="fl-hl">${e}</mark>`); }
  return `<div class="sc fl-sc ${lit?"lit":"scan"}">${h}${lit?"":'<i class="fl-lens" aria-hidden="true"></i>'}</div>`; }
function gmRender(){
  const area=$("#arcArea"), quit=`<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  if(gm.i>=gm.items.length) return gmFinish();
  const it=gm.items[gm.i];
  if(gm.kind==="flaw"){
    const f=it.f, opts=gm.step===0?it.o1:it.o2;
    area.innerHTML=gmTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🔍 Spot the flaw <span class="muted">Step ${gm.step+1} of 2</span></div>${flawSc(f, gm.step===1)}
      <div class="q has-sc">${gm.step===0?"What is the main flaw in this study?":`Flaw: <i>${esc(f[1])}</i>. What is the best fix?`}</div>
      <div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div><div id="gmFb" class="gapfb" aria-live="polite"></div></div>`+quit;
    area.querySelectorAll(".opt").forEach(b=>b.onclick=()=>gmPick(+b.dataset.i));
  } else {
    const o=it.o, n=o[1].length;
    area.innerHTML=gmTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🔢 Put it in order <span class="muted">Tap the steps in the right order · ${3-Math.min(3,gm.wrongs)} point${3-gm.wrongs===1?"":"s"} left</span></div><div class="q">${esc(o[0])}</div>
      <ol class="ord-done">${gm.picked.map(i=>`<li>${esc(o[1][i])}</li>`).join("")}${Array.from({length:n-gm.picked.length},()=>'<li class="ord-empty"></li>').join("")}</ol>
      <div class="ord-pool">${it.pool.filter(p=>!gm.picked.includes(p.i)).map(p=>`<button class="opt ord-step" draggable="true" data-s="${p.i}"><span class="ord-grip" aria-hidden="true">⠿</span><span>${esc(p.s)}</span></button>`).join("")}</div>
      <p class="muted ord-tip">Tap the steps in order, or drag them into the next empty slot.</p><div id="gmFb" class="gapfb" aria-live="polite"></div></div>`+quit;
    area.querySelectorAll("[data-s]").forEach(b=>{ b.onclick=()=>gmOrder(+b.dataset.s, b);
      b.ondragstart=e=>{ e.dataTransfer.setData("text/plain", b.dataset.s); e.dataTransfer.effectAllowed="move"; b.classList.add("dragging"); };
      b.ondragend=()=>{ b.classList.remove("dragging"); document.querySelectorAll(".ord-done li").forEach(l=>l.classList.remove("over")); }; });
    const slot=document.querySelector(".ord-done .ord-empty"), list=document.querySelector(".ord-done");
    if(list){ list.ondragover=e=>{ e.preventDefault(); if(slot) slot.classList.add("over"); };
      list.ondragleave=e=>{ if(!list.contains(e.relatedTarget) && slot) slot.classList.remove("over"); };
      list.ondrop=e=>{ e.preventDefault(); const s=e.dataTransfer.getData("text/plain"); const btn=document.querySelector(`[data-s="${s}"]`); if(btn) gmOrder(+s, btn); }; }
  }
  $("#arcQuit").onclick=()=>{ gm.quit=true; gmFinish(); };
}
function gmPick(i){
  if(gm.locked) return; gm.locked=true;
  const it=gm.items[gm.i], f=it.f, opts=gm.step===0?it.o1:it.o2, right=gm.step===0?f[1]:f[3], ok=opts[i]===right, btns=[...document.querySelectorAll("#arcArea .opt")];
  btns.forEach((b,j)=>{ b.disabled=true; if(opts[j]===right) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); else b.classList.add("dim"); });
  if(gm.step===0){ const sc=document.querySelector(".fl-sc"); if(sc) sc.outerHTML=flawSc(f, true); }
  if(ok) gm.score++;
  gm.xp+=answer({ok, el:btns[i], mode:"arcade", topic:"Exam skills"});
  if(gm.step===1){ $("#gmFb").innerHTML=`<span class="muted">💡 ${esc(f[5])}</span>`; gm.log.push({t:f[0], ok:ok&&gm.stepOk, ans:`${f[1]} → ${f[3]}`}); }
  gm.stepOk = gm.step===0 ? ok : gm.stepOk;
  setTimeout(()=>{ gm.locked=false; if(gm.step===0){ gm.step=1; } else { gm.step=0; gm.i++; } gmRender(); }, gm.step===1 ? (ok?1600:2600) : (ok?1300:2000));
}
function gmOrder(s, btn){
  if(gm.locked) return;
  const it=gm.items[gm.i], next=gm.picked.length;
  if(s===next){ gm.picked.push(s); sfx("tick");
    if(gm.picked.length===it.o[1].length){ gm.locked=true; const pts=Math.max(0,3-gm.wrongs), ok=pts>0; gm.score+=pts;
      gm.log.push({t:it.o[0], ok:pts===3, ans:it.o[1].join(" → ")});
      gm.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
      gmRender(); $("#gmFb").innerHTML=`<b style="color:var(--good)">✓ ${pts}/3 points</b>`;
      setTimeout(()=>{ gm.locked=false; gm.i++; gm.picked=[]; gm.wrongs=0; gmRender(); }, 1400); return; }
    gmRender();
  } else { gm.wrongs++; sfx("no"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong"); setTimeout(()=>btn.classList.remove("wrong"),500);
    const fb=$("#gmFb"); if(fb) fb.innerHTML=`<span style="color:var(--warn)">Not that one yet.</span>`; const tg=document.querySelector(".quiz-q .tag .muted"); if(tg) tg.textContent=`Tap the steps in the right order · ${Math.max(0,3-gm.wrongs)} point${3-gm.wrongs===1?"":"s"} left`; }
}
document.addEventListener("keydown",e=>{
  if(e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  const oi=optKey(e.key); if(oi<0) return;
  if(arc.phase==="game" && gm.kind==="flaw" && document.querySelector(`.opt[data-i="${oi}"]`)){ e.preventDefault(); gmPick(oi); }
  else if(arc.phase==="which" && document.querySelector(`[data-ws="${oi}"]:not(:disabled)`)){ e.preventDefault(); wsPick(oi, document.querySelector(`[data-ws="${oi}"]`)); }
});
function gmFinish(){
  if(arc.phase!=="game") return; arc.phase="gdone"; track("game_finish", `${gm.kind}: ${gm.score}${gm.quit?" (ended early)":""}`);
  const key=gm.kind==="flaw"?"flawBest":"orderBest", best=gm.score>(G.st[key]||0);
  if(best) G.st[key]=gm.score;
  const fin=!gm.quit && gm.score>0; gm.quit=false; const bonus=((fin?10:0)+gm.score*3)*2*gotdMult(); gm.xp+=bonus; addXP(bonus,false);
  if(best && gm.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const m=MODES[gm.kind], missed=gm.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&gm.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>${m.icon} ${m.name} over</h3><p class="score">${gm.score}/${gm.max}</p>
    <p style="margin-top:10px">+${gm.xp} XP earned (2× exam skills XP)</p><button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.t)}</b><div class="ans">${esc(x.ans)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>gmStart(gm.kind);
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= STUDY MATCHER ================= */
// [study, aim, procedure, finding, conclusion]
const STUDY_FACTS = [
 ["Milgram","To see if ordinary people would obey an order to harm an innocent person","Volunteers gave 'shocks' up to 450V to a learner when told to by a man in a lab coat","All went to 300V and 65% went all the way to 450V","Obedience is due to the situation (a legitimate authority), not personality"],
 ["Asch","To see if people would conform to a majority giving an obviously wrong answer","Students judged which of three lines matched a standard line, alongside confederates","75% conformed at least once; conformity rose with group size up to 3","People conform to group pressure even when the group is clearly wrong"],
 ["Piliavin","To see whether the type of victim affects whether bystanders help","A man collapsed on a New York subway train, carrying either a cane or a bottle","The cane victim was helped 95% of the time, the 'drunk' victim 50%","People weigh up the costs of helping, and there was no diffusion of responsibility"],
 ["Murdock","To find out whether there are separate STM and LTM stores","Participants heard lists of 10–40 words and recalled them in any order","Words at the start and end of a list were recalled best","The serial position effect supports separate short- and long-term stores"],
 ["Bartlett","To see whether culture and schemas affect how we recall a story","English students retold a Native American folk tale several times over months","The story got shorter and unfamiliar details changed, e.g. canoe became boat","Memory is reconstructive: we change memories to fit our schemas"],
 ["Bruner and Minturn","To see whether expectation affects perceptual set","Participants saw letters or numbers, then an ambiguous 'broken B' for under a second","92% who saw letters said B; 83% who saw numbers said 13","Expectation shapes what we perceive"],
 ["Gilchrist and Nesberg","To see whether motivation (hunger) affects perception","Food-deprived and fed participants adjusted the brightness of pictures of meals","Hungry participants saw food pictures as brighter, more so the longer without food","Motivation affects perceptual set: we notice the things we need"],
 ["Hughes","To see whether children under 7 are as egocentric as Piaget claimed","Children hid a boy doll from policeman dolls behind two crossed walls","90% of children aged 3½–5 hid the doll correctly","Young children can decentre when the task makes sense to them"],
 ["McGarrigle and Donaldson","To see whether children conserve earlier if the change looks accidental","A toy teddy 'accidentally' messed up one of two rows of counters","62% conserved when teddy moved the counters vs 16% when an adult did","Piaget underestimated children's ability to conserve"],
 ["Piaget (three mountains)","To find out when children stop being egocentric","Children picked a picture of what a doll could see from across a model of mountains","Most 4-year-olds chose their own view; most 7-year-olds chose the doll's","Pre-operational children are egocentric"],
 ["Gibson and Walk","To see whether depth perception is innate","Mothers called their babies across a glass table with a 'shallow' and a 'deep' side","27 of 36 babies crawled on the shallow side; only 3 crossed the deep side","Depth perception may be innate rather than learned"],
 ["Hudson","To see whether culture affects how people perceive depth in pictures","People from different backgrounds were shown 2D drawings of a hunter, antelope and elephant","Schooled participants were more likely to see depth in the drawings","Perception is affected by experience and culture, supporting Gregory"],
 ["Von Frisch","To find out how bees tell each other where food is","Paint-marked bees were watched at a glass hive with sugar water at different distances","Round dance for food close by, waggle dance for food further away","Bees communicate the distance and direction of food through dance"],
 ["Yuki","To see whether cultures differ in how they read facial expressions","Japanese and American students rated emoticons with different eyes and mouths","Japanese students focused on the eyes, Americans on the mouth","Reading facial expressions is partly learned through culture"],
 ["Penfield","To see what happens when areas of the brain are stimulated","Awake patients having brain surgery had their cortex stimulated with a mild current","About 8% relived vivid memories when the temporal lobe was stimulated","The temporal lobe has an interpretive cortex: evidence for localisation"],
 ["Tulving","To see whether episodic and semantic memories use different brain areas","6 participants injected with radioactive gold had PET scans while recalling memories","Episodic memories lit up the front of the brain, semantic memories the back","Different types of LTM are stored in different areas of the brain"],
 ["Kaij","To see whether there is a genetic vulnerability to alcohol abuse","Male twin pairs in Sweden were interviewed about their drinking","54% concordance in identical twins vs 28% in non-identical twins","Alcohol abuse has a genetic component, but genes aren't the whole story"],
 ["Wiles","To see whether adding CBT helps when depression hasn't responded to medication","469 patients were randomly given antidepressants alone or antidepressants plus CBT","The CBT group was about twice as likely to improve (46% vs 22%)","CBT plus antidepressants works better than antidepressants alone"],
 ["Maguire","To see whether learning changes the structure of the brain","Brain scans compared London taxi drivers with people who weren't taxi drivers","Taxi drivers had a larger hippocampus, especially the back part","Practice changes the brain, supporting Hebb's theory"],
];
STUDY_FACTS.push(...[["Godden and Baddeley", "To see whether recall is better in the same context as learning", "Divers learned words on a beach or underwater, then recalled them on land or underwater", "Recall was best when learning and recall happened in the same place", "Context acts as a cue that helps recall"], ["Loftus and Pickrell", "To see whether a false memory could be implanted", "Participants read three true childhood stories from relatives and one invented one", "25% remembered being lost in a shopping mall, which never happened", "Imagining an event can create a false memory"], ["McGinnies", "To see whether emotion affects perception", "Students said aloud neutral and taboo words while their arousal was measured with GSR", "Taboo words took longer to recognise and caused bigger arousal", "Emotion affects perceptual set (perceptual defence)"], ["Latané and Darley", "To see whether the presence of others affects reporting an emergency", "Participants filled in a survey while a room filled with smoke, alone or with others", "People alone were much more likely to report the smoke", "The presence of others reduces helping"], ["Zimbardo (deindividuation)", "To see whether anonymity increases antisocial behaviour", "Female students in hoods or with name badges gave 'shocks' to a confederate", "Hooded participants gave about twice as many shocks", "Anonymity leads to deindividuation and more antisocial behaviour"]]);
const MT_TYPES = {aim:["🎯","Aims",1], method:["🧪","Procedures",2], find:["📊","Findings",3], conc:["💡","Conclusions",4]};
const MT_MODES = {mixed:["🔀","Mixed","One round each of aims, procedures, findings and conclusions"], aim:["🎯","Aims","Match each study to what it was trying to find out"], method:["🧪","Procedures","Match each study to what the researchers did"], find:["📊","Findings","Match each study to its results"], conc:["💡","Conclusions","Match each study to what it showed"]};
const mt = {mode:"mixed", rounds:[], r:0, sel:null, done:new Set(), wrong:0, t0:0, pen:0, timer:null, xp:0, missed:[], right:[]};
const mtBestKey = m => "mt_"+m;
function mtStart(mode){ anPlay("match:"+mode);
  clearInterval(arc.timer); clearInterval(mt.timer); arc.phase="match"; arc.mode="match";
  if(!mode){ mtMenu(); return; }
  const types = mode==="mixed" ? shuffle(Object.keys(MT_TYPES)) : [mode,mode,mode];
  const used=new Set();
  const MT_ORDER=freshTake("match",STUDY_FACTS,STUDY_FACTS.length,s=>s[0],types.length*5);
  const rounds=types.map(ty=>{ let pool=MT_ORDER.filter(s=>!used.has(s[0])); if(pool.length<5) pool=shuffle(STUDY_FACTS); const pick=pool.slice(0,5); pick.forEach(s=>used.add(s[0])); return {ty, items:pick}; });
  Object.assign(mt,{mode, rounds, r:0, sel:null, done:new Set(), wrong:0, t0:Date.now(), pen:0, xp:0, missed:[]});
  mt.right=shuffle([0,1,2,3,4]); resetCombo();
  mt.timer=setInterval(mtTick,200); mtRender(); arcToTop();
}
function mtMenu(){
  arc.phase="match";
  const best=k=>(G.st.mtBest||{})[k];
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🔗 Study Matcher</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Match each study to its aim, procedure, finding or conclusion, against the clock. Wrong matches add 5 seconds.</p>
    <div class="modes">${Object.entries(MT_MODES).map(([k,m])=>`<button class="mode" style="--c:#9A6324" data-mt="${k}"><span class="mi">${m[0]}</span><h3>${m[1]}</h3><p>${m[2]}. ${k==="mixed"?"4 rounds":"3 rounds"} of 5.</p><span class="best">${best(k)?`Fastest: ${best(k)}s`:"No time yet"}</span></button>`).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>mtStart(b.dataset.mt));
}
const mtTime = () => (Date.now()-mt.t0)/1000 + mt.pen;
function mtTick(){ const el=$("#mtTime"); if(!el || arc.phase!=="match"){ clearInterval(mt.timer); return; } el.textContent=mtTime().toFixed(1)+"s"; }
function mtRender(){
  const R=mt.rounds[mt.r], ty=MT_TYPES[R.ty], col=MT_TYPES[R.ty][2], n=mt.rounds.length;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🔗 ${ty[0]} ${ty[1]}</span><span class="spacer"></span><span class="big">${mt.r+1}/${n}</span><span class="big" id="mtTime">${mtTime().toFixed(1)}s</span></div>
    <div class="progressline"><i style="width:${(mt.r*5+mt.done.size)/(n*5)*100}%"></i></div>
    <p class="muted" style="margin:6px 0 10px">Tap a study, then its <b>${ty[1].toLowerCase().replace(/s$/,"")}</b>. Wrong matches add 5 seconds.</p>
    <div class="mt-grid"><div class="mt-col">${R.items.map((x,i)=>`<button class="opt mt-l ${mt.done.has(i)?"right":""} ${mt.sel===i?"sel":""}" data-l="${i}" ${mt.done.has(i)?"disabled":""}><span>${esc(x[0])}</span></button>`).join("")}</div>
      <div class="mt-col">${mt.right.map(i=>`<button class="opt mt-r ${mt.done.has(i)?"right":""}" data-r="${i}" ${mt.done.has(i)?"disabled":""}><span>${esc(R.items[i][col])}</span></button>`).join("")}</div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ mt.sel=+b.dataset.l; sfx("tick"); document.querySelectorAll("[data-l]").forEach(z=>z.classList.toggle("sel", z===b)); });
  document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>mtPick(+b.dataset.r, b));
  $("#arcQuit").onclick=()=>mtFinish(true);
}
function mtPick(i, btn){
  if(mt.sel===null){ btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake"); return; }
  const R=mt.rounds[mt.r], ok=i===mt.sel;
  if(!ok){ const s=R.items[mt.sel]; if(!mt.missed.some(m=>m.s===s && m.ty===R.ty)) mt.missed.push({s, ty:R.ty}); }
  mt.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
  if(ok){ mt.done.add(i); mt.sel=null;
    if(mt.done.size===5){ mt.r++; mt.done=new Set(); mt.right=shuffle([0,1,2,3,4]); if(mt.r>=mt.rounds.length) return mtFinish(false); }
    mtRender();
  } else { mt.wrong++; mt.pen+=5; floater("+5s", btn, "meh"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong"); setTimeout(()=>btn.classList.remove("wrong"),500); }
}
function mtFinish(quit){
  if(arc.phase!=="match") return; clearInterval(mt.timer); arc.phase="mdone";
  const t=Math.round(mtTime()*10)/10; G.st.mtBest=G.st.mtBest||{}; track("game_finish", `match ${mt.mode}: ${quit?"ended early":t+"s"}`);
  const prev=G.st.mtBest[mt.mode], best=!quit && (!prev || t<prev);
  if(best) G.st.mtBest[mt.mode]=t;
  if(!quit && mt.mode!=="mixed" && (!G.st.matchBest || t<G.st.matchBest)) G.st.matchBest=t;
  const pairs=mt.rounds.length*5, bonus=quit?0:Math.max(10, Math.round(pairs*8-t))*2*gotdMult(); mt.xp+=bonus; addXP(bonus,false);
  if(best){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const m=MT_MODES[mt.mode];
  $("#arcArea").innerHTML=`<div class="empty">${best?'<div class="newbest">🏆 NEW FASTEST TIME</div>':""}<h3>🔗 Study Matcher: ${m[0]} ${m[1]} ${quit?"stopped":"complete"}</h3><p class="score">${quit?"—":t+"s"}</p>
    <p class="muted">${mt.wrong} wrong match${mt.wrong===1?"":"es"}${G.st.mtBest[mt.mode]?` · Fastest: ${G.st.mtBest[mt.mode]}s`:""}</p><p style="margin-top:10px">+${mt.xp} XP earned (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="mtOther">Other rounds</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${mt.missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${mt.missed.map(x=>`<li class="no"><b>${esc(x.s[0])}: ${esc(MT_TYPES[x.ty][1].replace(/s$/,"").toLowerCase())}</b><div class="ans">${esc(x.s[MT_TYPES[x.ty][2]])}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>mtStart(mt.mode); $("#mtOther").onclick=()=>mtStart(); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= SWIPE SORT ================= */
// each deck: [title, left label, right label, [[statement, 0=left|1=right, why], ...]]
const SWIPE = [
 ["Theory or study?","Theory","Study",[
  ["When an authority figure gives an order, we shift from an autonomous state to an agentic state.",0,"That's Milgram's agency theory: an explanation."],
  ["40 American men gave 'shocks' up to 450V and 65% went all the way.",1,"That's Milgram's study: who, what, results."],
  ["Information passes from STM to LTM if it is rehearsed.",0,"The multi-store model: a theory of how memory works."],
  ["Words at the start and end of a list were recalled best.",1,"Murdock's findings: a study."],
  ["We use schemas to fill in the gaps when we recall.",0,"Reconstructive memory: Bartlett's theory."],
  ["English students changed 'canoe' to 'boat' when retelling a story.",1,"Bartlett's War of the Ghosts study."],
  ["Perception is learned: we make inferences from past experience.",0,"Gregory's constructivist theory."],
  ["Hungry participants rated food pictures as brighter.",1,"Gilchrist and Nesberg's study."],
  ["Children pass through four stages in a fixed order.",0,"Piaget's stage theory."],
  ["90% of 3½–5-year-olds hid the boy doll from the policemen.",1,"Hughes' study."],
  ["Groups of neurons that fire together form cell assemblies.",0,"Hebb's theory."],
  ["Taxi drivers had a larger hippocampus than other people.",1,"Maguire's study."],
  ["Language determines or influences the way we think.",0,"The Sapir-Whorf hypothesis: a theory."],
  ["Bees did a waggle dance when food was over 100 m away.",1,"Von Frisch's study."],
  ["Depression is caused by low levels of serotonin.",0,"The biological explanation: a theory."],
  ["54% of MZ twins vs 28% of DZ twins were concordant for alcohol abuse.",1,"Kaij's twin study."],
  ["Ability can grow with effort: a growth mindset.",0,"Dweck's mindset theory."],
  ["Japanese students focused on the eyes of emoticons, Americans on the mouth.",1,"Yuki's study."]]],
 ["Strength or weakness?","Weakness","Strength",[
  ["The study used only American male students.",0,"Biased sample: low generalisability."],
  ["The study was carried out in a natural setting.",1,"High ecological validity."],
  ["Standardised instructions were used for every participant.",1,"Replicable, so reliability can be checked."],
  ["Participants were deceived and not debriefed.",0,"Ethical issue."],
  ["The theory has led to treatments used by the NHS.",1,"Practical applications (SPACER: P)."],
  ["The task was learning lists of random words.",0,"Low mundane realism."],
  ["Lots of later research supports the theory.",1,"Credibility (SPACER: C)."],
  ["The theory explains behaviour only through brain chemistry.",0,"Reductionist (SPACER: R)."],
  ["The sample was 469 randomly allocated participants.",1,"Large sample, random allocation: controls participant variables."],
  ["Participants could guess the aim of the study.",0,"Demand characteristics."],
  ["The theory's claims can be tested with brain scans.",1,"Scientific (SPACER: S)."],
  ["Only 6 participants, including the researcher.",0,"Tiny sample and researcher bias."],
  ["Extraneous variables were tightly controlled in a lab.",1,"High control: cause and effect."],
  ["The study was carried out in 1951.",0,"May lack temporal validity."],
  ["Self-report questionnaires were used.",0,"Social desirability bias."],
  ["Results were replicated in other countries.",1,"Reliable and generalisable."]]],
 ["Nature or nurture?","Nature","Nurture",[
  ["Babies avoided the deep side of the visual cliff.",0,"Suggests depth perception is innate."],
  ["Schooled participants saw depth in 2D pictures; others didn't.",1,"Culture and experience shape perception."],
  ["Depression runs in families because of inherited genes.",0,"Genetic: nature."],
  ["Teenagers start drinking because their friends do.",1,"Peer influence: nurture."],
  ["Facial expressions are recognised in every culture.",0,"Darwin: innate and universal."],
  ["Japanese and American students read emoticons differently.",1,"Learned cultural differences."],
  ["A strict, harsh upbringing creates an authoritarian personality.",1,"Upbringing: nurture."],
  ["MZ twins are more alike for alcohol abuse than DZ twins.",0,"Genes: nature."],
  ["Gibson's direct theory of perception.",0,"Perception without needing experience."],
  ["Gregory's constructivist theory of perception.",1,"Perception built from experience."],
  ["Negative schemas formed after childhood experiences.",1,"Experience: nurture."],
  ["The brain develops through genetically set stages in the womb.",0,"Biological maturation: nature."],
  ["Practice strengthens connections between neurons.",1,"Experience changes the brain: nurture."],
  ["Children pass through Piaget's stages at about the same ages.",0,"Maturation: mostly nature."]]],
 ["Describe (AO1) or evaluate (AO3)?","AO1 describe","AO3 evaluate",[
  ["Murdock found a primacy and a recency effect.",0,"States a finding: AO1."],
  ["However, word lists lack mundane realism.",1,"Judges the study: AO3."],
  ["Milgram used a rigged draw so the participant was always the teacher.",0,"Method detail: AO1."],
  ["This means the findings may not apply to women.",1,"Evaluates generalisability: AO3."],
  ["STM has a capacity of about 7 items.",0,"Knowledge of the theory: AO1."],
  ["One strength is that the theory has research support.",1,"Evaluation point: AO3."],
  ["Piaget said children are egocentric until about 7.",0,"Describes the theory: AO1."],
  ["Hughes challenges this, as 90% of young children could decentre.",1,"Challenging evidence: AO3."],
  ["CBT uses thought diaries and disputing.",0,"Describes the treatment: AO1."],
  ["This is a weakness because it relies on the patient's motivation.",1,"Explains a weakness: AO3."],
  ["Bees do a round dance for food under about 100 m away.",0,"Finding: AO1."],
  ["Von Frisch repeated his observations over 20 years, so the findings are reliable.",1,"Evaluates reliability: AO3."]]],
 ["S or C? (SPACER)","S: can we check it?","C: was it right?",[
  ["The theory makes predictions that can be tested with experiments.",0,"Testable = Scientific."],
  ["Studies have found evidence that supports the theory.",1,"Supporting research = Credibility."],
  ["Its claims can be measured objectively with brain scans.",0,"Objective measurement = Scientific."],
  ["Later research challenged the theory's predictions.",1,"Was it right? = Credibility."],
  ["Concepts like 'the unconscious' can't be observed or measured.",0,"Not testable = a weakness for S."],
  ["Hughes found children decentre earlier than Piaget claimed.",1,"Checked and it was wrong = Credibility."],
  ["The theory is falsifiable.",0,"Falsifiable = Scientific."],
  ["Murdock's results matched what the MSM predicted.",1,"Checked and it was right = Credibility."],
  ["Bartlett's evidence came from his own subjective interpretation.",0,"Not objective = a weakness for S."],
  ["Twin studies support the genetic explanation of addiction.",1,"Supporting evidence = Credibility."]]],
];
SWIPE.push(...[["Monocular or binocular?", "Monocular", "Binocular", [["Height in plane", 0, "Works with one eye, even in a painting."], ["Retinal disparity", 1, "Needs two slightly different images, one from each eye."], ["Occlusion", 0, "One object blocking another: one eye is enough."], ["Convergence", 1, "Both eyes turning inwards: needs two eyes."], ["Relative size", 0, "Smaller = further away, visible with one eye."], ["Linear perspective", 0, "Converging lines work in a flat picture."], ["Your eye muscles strain as a finger moves towards your nose", 1, "That's convergence."], ["The far road seems to narrow to a point", 0, "Linear perspective."], ["Each eye sees a slightly different view of a mug", 1, "Retinal disparity."], ["A tree hides part of a house", 0, "Occlusion."]]], ["IV or DV?", "IV (changed)", "DV (measured)", [["Whether participants revised with music or in silence", 0, "The researcher changes this."], ["The number of words recalled", 1, "This is measured."], ["Time of day of the test: morning or evening", 0, "Changed between conditions."], ["Reaction time in milliseconds", 1, "Measured."], ["Whether the victim carried a cane or a bottle", 0, "Piliavin changed this."], ["Whether passers-by helped", 1, "Piliavin measured this."], ["Hungry or not hungry", 0, "Gilchrist and Nesberg changed this."], ["Brightness rating of food pictures", 1, "Measured."], ["Shown letters or numbers first", 0, "Bruner and Minturn changed this."], ["Whether the figure was reported as B or 13", 1, "Measured."]]], ["Situational or dispositional?", "Situational", "Dispositional", [["Group size", 0, "About the situation."], ["Personality (locus of control)", 1, "About the person."], ["Anonymity", 0, "About the situation."], ["Expertise", 1, "About the person's skills."], ["Wearing a uniform", 0, "A feature of the situation."], ["Authoritarian personality", 1, "About the person."], ["Task difficulty", 0, "About the situation."], ["Morality", 1, "About the person's values."], ["Presence of other bystanders", 0, "About the situation."], ["Similarity to the victim", 1, "About the person's link to the victim."], ["Cost of helping", 0, "About the situation."], ["Social loafing", 0, "A feature of being in a group."]]], ["Reductionist or holistic?", "Reductionist", "Holistic", [["Explaining depression only by low serotonin", 0, "Reduces it to brain chemistry."], ["Self-management programmes like 12-step groups", 1, "Consider the whole person and their social life."], ["Aversion therapy", 0, "Only targets the link between behaviour and pleasure."], ["The diathesis-stress model", 1, "Combines genes and environment."], ["Hebb's theory: learning is just neurons connecting", 0, "Ignores motivation and environment."], ["CBT, which looks at thoughts, feelings and behaviour", 1, "More holistic than drugs alone."], ["The genetic explanation of addiction", 0, "Reduces it to genes."], ["Explaining obedience by both personality and situation", 1, "Considers several factors."]]], ["Positive or negative correlation?", "Positive", "Negative", [["More revision, higher test scores", 0, "Both go up together."], ["More screen time at night, less sleep", 1, "One goes up, the other down."], ["Older children, more correct conservation answers", 0, "Both increase."], ["More hours worked, less free time", 1, "One goes up, the other down."], ["More practice, faster typing speed", 0, "Both increase."], ["More stress, lower mood rating", 1, "Opposite directions."], ["Taller people, bigger shoe size", 0, "Both increase."], ["More absences, lower grades", 1, "Opposite directions."]]]]);
const sw = {deck:null, items:[], i:0, score:0, wrong:0, end:0, timer:null, xp:0, missed:[], drag:null, locked:false};
function swStart(di){ anPlay("swipe");
  clearInterval(arc.timer); clearInterval(sw.timer); arc.phase="swipe"; arc.mode="swipe";
  if(di===undefined){ swMenu(); return; }
  const d=SWIPE[di];
  Object.assign(sw,{deck:di, items:shuffle(d[3]), i:0, score:0, wrong:0, end:Date.now()+45000, xp:0, missed:[], locked:false});
  resetCombo(); sw.timer=setInterval(swTick,100); swRender(); arcToTop();
}
function swMenu(){
  arc.phase="swipe";
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">👉 Swipe Sort</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Sort each statement left or right as fast as you can: swipe, tap the buttons or use the ← → keys. 45 seconds. Wrong answers cost a point.</p>
    <div class="modes">${SWIPE.map((d,i)=>d[3].length<SWIPE_MIN?"":`<button class="mode" style="--c:#9A6324" data-sw="${i}"><span class="mi">${["🧠","⚖️","🧬","✍️","🔬","👁️","🧪","🌍","🧩","📈","💾","📔","🔭","🙋"][i]||"👉"}</span><h3>${esc(d[0])}</h3><p>${esc(d[1])} ← → ${esc(d[2])}</p><span class="best">${(G.st.swipe||{})[i]?`Best: ${G.st.swipe[i]}`:"No score yet"}</span></button>`).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>swStart(+b.dataset.sw));
}
function swTick(){ const left=sw.end-Date.now(), f=$("#swFill"), t=$("#swTime"); if(arc.phase!=="swipe"||!f){ clearInterval(sw.timer); return; }
  f.style.width=Math.max(0,left/45000*100)+"%"; t.textContent=Math.max(0,Math.ceil(left/1000))+"s"; $("#swTb").classList.toggle("low",left<8000);
  if(left<=0) swFinish(); }
function swRender(){
  if(sw.i>=sw.items.length){ sw.items=sw.items.concat(shuffle(SWIPE[sw.deck][3])); }
  const d=SWIPE[sw.deck], it=sw.items[sw.i];
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">👉 ${esc(d[0])}</span><span class="spacer"></span><span>Score</span><span class="big">${sw.score}</span><span class="big" id="swTime" style="min-width:2.2em;text-align:right"></span></div>
    <div class="timebar" id="swTb"><i id="swFill"></i></div>
    <div class="sw-stage"><div class="sw-card" id="swCard"><p>${esc(it[0])}</p></div><div id="swFb" class="sw-fb" aria-live="polite"></div></div>
    <div class="sw-btns"><button class="btn ghost sw-l" id="swL">← ${esc(d[1])}</button><button class="btn ghost sw-r" id="swR">${esc(d[2])} →</button></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  $("#swL").onclick=()=>swPick(0); $("#swR").onclick=()=>swPick(1); $("#arcQuit").onclick=()=>{ sw.quit=true; swFinish(); };
  const c=$("#swCard"); let x0=null, dx=0;
  c.onpointerdown=e=>{ x0=e.clientX; dx=0; c.setPointerCapture(e.pointerId); c.style.transition="none"; };
  c.onpointermove=e=>{ if(x0===null) return; dx=e.clientX-x0; c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`; c.classList.toggle("tl",dx<-40); c.classList.toggle("tr",dx>40); };
  c.onpointerup=()=>{ if(x0===null) return; x0=null; c.style.transition=""; if(Math.abs(dx)>70) swPick(dx<0?0:1); else { c.style.transform=""; c.classList.remove("tl","tr"); } };
  swTick();
}
function swPick(side){
  if(sw.locked || arc.phase!=="swipe") return; sw.locked=true;
  const it=sw.items[sw.i], ok=it[1]===side, c=$("#swCard");
  c.style.transform=`translateX(${side?400:-400}px) rotate(${side?20:-20}deg)`; c.style.opacity="0";
  if(ok) sw.score++; else { sw.score=Math.max(0,sw.score-1); sw.wrong++; sw.missed.push(it); }
  sw.xp+=answer({ok, el:$(side?"#swR":"#swL"), mode:"arcade", topic:"Exam skills"});
  $("#swFb").innerHTML = ok ? `<b style="color:var(--good)">✓</b>` : `<b style="color:var(--warn)">✗ ${esc(SWIPE[sw.deck][1+it[1]])}: ${esc(it[2])}</b>`;
  setTimeout(()=>{ sw.locked=false; if(arc.phase!=="swipe") return; sw.i++; swRender(); }, ok?260:1500);
}
document.addEventListener("keydown",e=>{ if(arc.phase!=="swipe" || !$("#swCard") || e.target.matches("input,textarea")) return; if(e.key==="ArrowLeft"){ e.preventDefault(); swPick(0); } if(e.key==="ArrowRight"){ e.preventDefault(); swPick(1); } });
function swFinish(){
  if(arc.phase!=="swipe") return; clearInterval(sw.timer); arc.phase="swdone"; track("game_finish", `swipe: ${sw.score}${sw.quit?" (ended early)":""}`);
  G.st.swipe=G.st.swipe||{}; const best=sw.score>(G.st.swipe[sw.deck]||0); if(best) G.st.swipe[sw.deck]=sw.score;
  const fin=!sw.quit && sw.score>0; sw.quit=false; const bonus=((fin?5:0)+sw.score*2)*2*gotdMult(); sw.xp+=bonus; addXP(bonus,false); if(best&&sw.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const d=SWIPE[sw.deck];
  $("#arcArea").innerHTML=`<div class="empty">${best&&sw.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>👉 ${esc(d[0])}</h3><p class="score">${sw.score}</p><p class="muted">${sw.wrong} wrong · +${sw.xp} XP (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="swOther">Other decks</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${sw.missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${sw.missed.map(x=>`<li class="no"><b>${esc(x[0])}</b><div class="ans">${esc(d[1+x[1]])}: ${esc(x[2])}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>swStart(sw.deck); $("#swOther").onclick=()=>swStart(); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= WHICH STUDY? ================= */
const CLUESETS = [
 ["Milgram",["The participants were all men, recruited by a newspaper advert.","It took place at a famous American university.","A rigged draw decided who was 'teacher'.","The learner was called Mr Wallace.","65% went all the way to 450V."]],
 ["Asch",["The participants were American male students.","Everyone else in the room was a confederate.","Participants answered out loud.","There were 18 trials, 12 of them critical.","They had to judge which line matched a standard line."]],
 ["Piliavin",["Over 4,000 people took part without knowing it.","It happened in 1969 on public transport.","A man collapsed about 70 seconds after the train pulled out.","He carried either a cane or a bottle.","The cane victim was helped 95% of the time."]],
 ["Murdock",["The participants were psychology students.","They heard lists of between 10 and 40 items.","They could recall in any order.","It supports separate STM and LTM stores.","It produced a famous U-shaped curve."]],
 ["Bartlett",["The participants were 20 students at Cambridge.","They read a Native American folk tale.","They retold it several times over weeks and months.","Unfamiliar details were changed or left out.","A canoe became a boat."]],
 ["Bruner and Minturn",["The participants were 24 university students.","They were split into two groups.","One group saw letters, the other saw numbers.","The key image was shown for less than a second.","Was it a B or a 13?"]],
 ["Gilchrist and Nesberg",["The sample was 26 student volunteers.","One group went without food for up to 20 hours.","Participants saw pictures of meals.","They adjusted a lighting knob.","Hungry people saw food as brighter."]],
 ["Hughes",["The participants were 30 children from Edinburgh.","They were aged 3½ to 5.","The equipment included two walls crossing each other.","Children had to hide a boy doll.","Toy policemen were 'looking' for him."]],
 ["McGarrigle and Donaldson",["The sample was 80 children aged 4–6.","It tested conservation of number.","Children saw two rows of four counters.","Sometimes the adult changed the row; sometimes a toy did.","Naughty teddy messed up the counters."]],
 ["Von Frisch",["The study went on for about 20 years.","It used a glass hive.","The 'participants' were marked with paint dots.","Sugar water was placed at different distances.","Round dance or waggle dance?"]],
 ["Yuki",["95 Japanese and 118 American students took part.","They rated faces on a scale from 1 to 9.","The faces were very simple drawings.","It looked at cultural differences in reading emotion.","Eyes or mouth: emoticons."]],
 ["Penfield",["Over 1,000 patients took part.","They all had epilepsy.","They were awake during brain surgery.","A mild electric current was used.","About 8% relived vivid memories: the interpretive cortex."]],
 ["Tulving",["There were only 6 participants.","The researcher and his wife took part.","They were injected with a radioactive substance.","It used PET scans.","Episodic and semantic memories: the 'gold' study."]],
 ["Kaij",["The participants were all male.","The study took place in Sweden.","It used a temperance board register.","It compared MZ and DZ twins.","Alcohol abuse: 54% vs 28%."]],
 ["Wiles",["469 adults took part.","They were recruited from UK GP practices.","Their depression hadn't improved on medication.","It was called the CoBalT trial.","CBT was added to antidepressants."]],
 ["Gibson and Walk",["The participants were babies aged 6–14 months.","Their mothers called them from across a table.","The table was glass.","It tested depth perception.","The visual cliff."]],
];
CLUESETS.push(...[["Godden and Baddeley", ["The participants were members of a club.", "There were four conditions.", "They learned 36 unrelated words.", "Some learned on a beach, some underwater.", "Scuba divers: context and recall."]], ["Loftus and Pickrell", ["24 participants took part.", "Relatives helped by supplying stories.", "Three stories were true, one was invented.", "25% remembered the invented event.", "Lost in a shopping mall."]], ["McGinnies", ["16 students took part.", "Words were shown one at a time.", "Some words were neutral, some were taboo.", "Arousal was measured with GSR.", "Emotion and perceptual defence."]], ["Latané and Darley", ["Participants were filling in a survey.", "Some were alone; some were with others.", "Confederates ignored what was happening.", "People alone were most likely to report it.", "A room slowly filled with smoke."]], ["Levine", ["It was a field study about helping.", "A stranger appeared to be injured.", "The stranger wore different shirts.", "Participants were football fans.", "Man U shirt vs Liverpool shirt."]], ["Zimbardo (deindividuation)", ["The participants were female students.", "They gave 'shocks' to a confederate.", "Some wore name badges.", "Others wore hoods and identical coats.", "Hooded participants gave twice as many shocks."]], ["Latané (social loafing)", ["84 male students took part.", "They made noise alone, in pairs or in groups.", "Groups of six were compared with individuals.", "Each person made less noise in bigger groups.", "Clapping and shouting: social loafing."]], ["Dweck", ["48 students aged 12–13 took part.", "They were underachieving at school.", "Everyone did a study skills course.", "Half learned the brain is like a muscle.", "Growth mindset."]], ["Clive Wearing", ["It is a case study of one man.", "He was a professional musician.", "A virus damaged his brain.", "He can't form new long-term memories.", "He can still play the piano."]], ["Piaget (three mountains)", ["Children of different ages took part.", "They looked at a 3D model.", "A doll was placed in different positions.", "Children chose a picture of the doll's view.", "Three mountains: egocentrism."]]]);
const ws = {items:[], i:0, clue:0, score:0, xp:0, locked:false, opts:[], log:[]};
function wsStart(){ anPlay("which-study");
  clearInterval(arc.timer); arc.phase="which"; arc.mode="which";
  Object.assign(ws,{items:freshTake("which",CLUESETS,8,s=>s[0]), i:0, clue:0, score:0, xp:0, locked:false, log:[]}); resetCombo(); wsNew(); arcToTop();
}
const WS_TILT=[-2.5,1.8,-1.2,2.4,-1.8];
function wsNew(){ const s=ws.items[ws.i]; ws.clue=0; ws.locked=false; ws.cleared=[]; ws.fresh=0; ws.opts=shuffle([s[0],...shuffle(CLUESETS.filter(x=>x!==s)).slice(0,5).map(x=>x[0])]); wsRender(); }
function wsRender(){
  const s=ws.items[ws.i], pts=5-ws.clue;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🕵️ Which Study?</span><span class="spacer"></span><span>Points</span><span class="big">${ws.score}</span><span class="big">${ws.i+1}/8</span></div>
    <div class="progressline"><i style="width:${ws.i/8*100}%"></i></div>
    <div class="quiz-q" style="--c:#9A6324"><div class="tag">Clue ${ws.clue+1} of 5 <span class="muted">· worth ${pts} point${pts===1?"":"s"}</span></div>
      <div class="ws-board" id="wsBoard"><span class="ws-file">CASE FILE #${String(ws.i+1).padStart(3,"0")}</span><ol class="ws-clues">${s[1].slice(0,ws.clue+1).map((c,k)=>`<li class="${k===ws.clue&&ws.fresh!==ws.clue+1?"pin-in":""}" style="--r:${WS_TILT[k]}deg"><i class="ws-pin" aria-hidden="true"></i><small>Clue ${k+1}</small>${esc(c)}</li>`).join("")}</ol></div>
      <p class="ws-sus">Suspects</p><div class="opts ws-opts">${ws.opts.map((o,i)=>{ const cl=ws.cleared.includes(i); return `<button class="opt ${cl?"cleared":""}" data-ws="${i}" ${cl?"disabled":""}><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`; }).join("")}</div>
      <div class="card-actions"><button class="btn ghost" id="wsMore" ${ws.clue>=4?"disabled":""}>Another clue (−1 point)</button></div><div id="wsFb" class="gapfb" aria-live="polite"></div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  ws.fresh=ws.clue+1;
  $("#wsMore").onclick=()=>{ if(ws.clue<4){ ws.clue++; sfx("tick"); wsRender(); } };
  document.querySelectorAll("[data-ws]").forEach(b=>b.onclick=()=>wsPick(+b.dataset.ws, b));
  $("#arcQuit").onclick=()=>{ ws.quit=true; wsFinish(); };
}
function wsPick(i, btn){
  if(ws.locked) return;
  const s=ws.items[ws.i], ok=ws.opts[i]===s[0];
  if(!ok && ws.clue<4){ btn.disabled=true; btn.classList.add("wrong","cleared"); ws.cleared.push(i); ws.clue++; sfx("no"); $("#wsFb").innerHTML=`<span style="color:var(--warn)">Not ${esc(ws.opts[i])}. Here's another clue…</span>`;
    setTimeout(()=>{ if(!ws.locked) wsRender(); },900); return; }
  ws.locked=true; const pts=ok?5-ws.clue:0; ws.score+=pts; ws.log.push({s, ok, pts});
  document.querySelectorAll("[data-ws]").forEach((b,j)=>{ b.disabled=true; if(ws.opts[j]===s[0]) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); });
  ws.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
  $("#wsFb").innerHTML = ok ? `<b style="color:var(--good)">✓ ${esc(s[0])} · +${pts}</b>` : `<b style="color:var(--warn)">It was ${esc(s[0])}</b>`;
  const bd=$("#wsBoard"); if(bd) bd.insertAdjacentHTML("beforeend", `<b class="ws-stamp ${ok?"":"cold"}">${ok?"CASE CLOSED":"UNSOLVED"}</b>`);
  setTimeout(()=>{ ws.i++; if(ws.i>=8) wsFinish(); else wsNew(); }, ok?1700:2300);
}
function wsFinish(){
  if(arc.phase!=="which") return; arc.phase="wdone"; track("game_finish", `which-study: ${ws.score}${ws.quit?" (ended early)":""}`);
  const best=ws.score>(G.st.whichBest||0); if(best) G.st.whichBest=ws.score;
  const fin=!ws.quit && ws.score>0; ws.quit=false; const bonus=((fin?10:0)+ws.score*2)*2*gotdMult(); ws.xp+=bonus; addXP(bonus,false); if(best&&ws.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const missed=ws.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&ws.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>🕵️ Which Study? over</h3><p class="score">${ws.score}/40</p><p class="muted">+${ws.xp} XP (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.s[0])}</b><div class="ans">${esc(x.s[1].join(" "))}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=wsStart; $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= LABEL THE DIAGRAM: drag (or tap) labels onto original drawings ================= */
// every drawing here is original to this site. viewBox is 420 × 260; pts are [x, y, label] for the numbered markers
const dgB=(x,y,w,h,t,f)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="9" fill="${f||"#fff"}" stroke="#1d2330" stroke-width="2"/>`+(t?`<text x="${x}" y="${y+5}" text-anchor="middle" class="dg-t">${t}</text>`:"");
const dgA=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1d2330" stroke-width="2.5" marker-end="url(#dgArr)"/>`;
const dgL=(x1,y1,x2,y2,c,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||"#1d2330"}" stroke-width="${w||2}" stroke-linecap="round"/>`;
const dgTxt=(x,y,t,cls)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls||"dg-s"}">${t}</text>`;
const dgTree=(x,y,s,c)=>`<rect x="${x-3*s}" y="${y-4*s}" width="${6*s}" height="${18*s}" fill="#8B5A2B"/><circle cx="${x}" cy="${y-12*s}" r="${14*s}" fill="${c||"#3F9A2E"}"/>`;
const dgPerson=(x,y,c,s=1)=>`<g stroke="#1d2330" stroke-width="${2.5*s}" stroke-linecap="round" fill="none"><circle cx="${x}" cy="${y}" r="${9*s}" fill="${c||"#F6C7A8"}"/><line x1="${x}" y1="${y+9*s}" x2="${x}" y2="${y+40*s}"/><line x1="${x}" y1="${y+18*s}" x2="${x-14*s}" y2="${y+32*s}"/><line x1="${x}" y1="${y+18*s}" x2="${x+14*s}" y2="${y+32*s}"/><line x1="${x}" y1="${y+40*s}" x2="${x-11*s}" y2="${y+60*s}"/><line x1="${x}" y1="${y+40*s}" x2="${x+11*s}" y2="${y+60*s}"/></g>`;
const dgAxes=(x0,y0,x1,y1)=>dgL(x0,y1,x1,y1,"#1d2330",2.5)+dgL(x0,y0,x0,y1,"#1d2330",2.5);
const dgPanel=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#F7F8FB" stroke="#C9CED8"/>`;
const DG_BRAIN = `<clipPath id="dgBrainClip"><path d="M70 150 C55 90 110 35 200 32 C290 28 355 70 360 130 C364 170 345 190 320 195 L250 198 C235 215 205 222 175 210 C140 205 95 200 70 150 Z"/></clipPath>`;
const DG_BRAIN_OUT = `<path d="M232 196 L236 250 L258 250 L256 196 Z" fill="#E8D5C4" stroke="#1d2330" stroke-width="2"/><ellipse cx="305" cy="212" rx="40" ry="24" fill="#E9C9B3" stroke="#1d2330" stroke-width="2"/><path d="M272 205 Q305 198 340 207 M270 216 Q305 210 343 218 M276 227 Q305 222 336 229" stroke="#B5845F" fill="none" stroke-width="1.5"/>`;
const DG_BRAIN_LINE = `<path d="M70 150 C55 90 110 35 200 32 C290 28 355 70 360 130 C364 170 345 190 320 195 L250 198 C235 215 205 222 175 210 C140 205 95 200 70 150 Z" fill="none" stroke="#1d2330" stroke-width="2.5"/><path d="M215 31 Q205 95 185 150 M110 165 Q170 140 255 165 M300 42 Q290 100 305 150" fill="none" stroke="#7a6a5a" stroke-width="2"/>`;

const DIAGRAMS = [
 {k:"msm", t:"Memory", n:"The multi-store model", d:["Episodic memory"],
  svg:dgA(4,130,20,130)+dgB(70,130,96,56)+dgB(210,130,96,56)+dgB(350,130,96,56)+dgA(120,130,160,130)+dgA(260,118,300,118)+dgA(300,145,260,145)
   +`<path d="M188 102 C176 58 244 58 232 102" fill="none" stroke="#1d2330" stroke-width="2.5" marker-end="url(#dgArr)"/>`+dgTxt(20,118,"input")
   +dgL(70,158,70,190,"#999")+dgTxt(70,205,"forgotten")+dgL(210,158,210,190,"#999")+dgTxt(210,205,"forgotten"),
  pts:[[70,130,"Sensory register"],[210,130,"Short-term memory"],[350,130,"Long-term memory"],[140,114,"Attention"],[210,52,"Maintenance rehearsal"],[280,164,"Retrieval"]]},
 {k:"spc", t:"Memory", n:"The serial position curve", d:["Displacement"],
  svg:dgAxes(50,30,395,220)+`<path d="M70 60 C110 150 140 175 200 178 C260 180 300 170 330 120 C345 90 360 60 375 50" fill="none" stroke="#3B7DD8" stroke-width="4"/>`
   +dgTxt(62,236,"first")+dgTxt(380,236,"last"),
  pts:[[92,100,"Primacy effect"],[352,72,"Recency effect"],[220,244,"Position of the word in the list"],[28,125,"Percentage recalled"]]},
 {k:"ltm", t:"Memory", n:"Types of long-term memory", d:["Sensory register"],
  svg:dgB(210,32,150,38,"Long-term memory","#EAF1FB")+dgL(210,51,80,111)+dgL(210,51,210,111)+dgL(210,51,340,111)+dgB(80,130,112,38)+dgB(210,130,112,38)+dgB(340,130,112,38)
   +`<rect x="58" y="178" width="44" height="26" rx="4" fill="#F7B6C8" stroke="#1d2330" stroke-width="2"/><rect x="54" y="200" width="52" height="8" rx="3" fill="#E9C9B3" stroke="#1d2330" stroke-width="2"/>${[66,80,94].map(x=>`<line x1="${x}" y1="178" x2="${x}" y2="166" stroke="#3B7DD8" stroke-width="3"/><circle cx="${x}" cy="162" r="3" fill="#F2A51B"/>`).join("")}`
   +`<path d="M182 172 L208 178 L234 172 L234 206 L208 212 L182 206 Z" fill="#fff" stroke="#1d2330" stroke-width="2"/><line x1="208" y1="178" x2="208" y2="212" stroke="#1d2330" stroke-width="2"/>`
   +`<g fill="none" stroke="#1d2330" stroke-width="2.5"><circle cx="318" cy="198" r="14"/><circle cx="362" cy="198" r="14"/><path d="M318 198 L334 176 L352 176 L362 198 M334 176 L340 198 L318 198 M340 198 L352 176 M332 170 L340 170"/></g>`
   +dgTxt(80,236,"your 10th birthday")+dgTxt(210,236,"Paris is in France")+dgTxt(340,236,"riding a bike"),
  pts:[[80,130,"Episodic memory"],[210,130,"Semantic memory"],[340,130,"Procedural memory"]]},
 {k:"cliff", t:"Perception", n:"The visual cliff", d:["Shock generator"],
  svg:`<line x1="0" y1="242" x2="420" y2="242" stroke="#1d2330" stroke-width="2"/><rect x="40" y="110" width="160" height="12" fill="url(#dgChk)"/><rect x="40" y="122" width="160" height="120" fill="#EDE7DD"/>`
   +`<rect x="210" y="230" width="164" height="12" fill="url(#dgChk)"/><rect x="34" y="104" width="346" height="6" fill="#BDE3F5" stroke="#5FA8CF" stroke-width="1.5" opacity=".9"/>`
   +`<rect x="374" y="110" width="6" height="132" fill="#8B5A2B"/><rect x="194" y="90" width="26" height="14" fill="#8B5A2B"/>`
   +`<ellipse cx="212" cy="80" rx="13" ry="8" fill="#F6C7A8" stroke="#1d2330" stroke-width="2"/><circle cx="198" cy="72" r="8" fill="#F6C7A8" stroke="#1d2330" stroke-width="2"/>`
   +dgPerson(400,150,"#F6C7A8")+`<path d="M210 126 L210 222" stroke="#999" stroke-dasharray="4 4"/>`,
  pts:[[110,134,"Shallow side"],[292,212,"Deep side"],[300,90,"Glass sheet"],[207,118,"Centre board"],[400,126,"Mother calling the baby"]]},
 {k:"illus", t:"Perception", n:"Name the illusion", d:["Ames room"],
  svg:dgPanel(8,6,124,118)+dgPanel(148,6,124,118)+dgPanel(288,6,124,118)+dgPanel(78,136,124,118)+dgPanel(218,136,124,118)
   +`<g stroke="#1d2330" stroke-width="3" stroke-linecap="round" fill="none"><path d="M40 40 L100 40 M40 40 L28 28 M40 40 L28 52 M100 40 L112 28 M100 40 L112 52"/><path d="M40 86 L100 86 M40 86 L52 74 M40 86 L52 98 M100 86 L88 74 M100 86 L88 98"/>`
   +`<path d="M178 112 L203 16 M242 112 L217 16" stroke-width="2"/><path d="M196 38 L224 38 M196 92 L224 92" stroke="#E0533D" stroke-width="5"/>`
   +`<path d="M245 165 L285 165 L285 205 L245 205 Z M263 147 L303 147 L303 187 L263 187 Z M245 165 L263 147 M285 165 L303 147 M285 205 L303 187 M245 205 L263 187" stroke-width="2.5"/></g>`
   +`<rect x="306" y="14" width="88" height="96" fill="#1d2330"/><path d="M328 18 L372 18 C370 32 360 38 360 48 C360 58 374 64 374 78 C374 92 362 102 356 108 L344 108 C338 102 326 92 326 78 C326 64 340 58 340 48 C340 38 330 32 328 18 Z" fill="#fff"/>`
   +`<circle cx="112" cy="222" r="15" fill="#1d2330"/><circle cx="168" cy="222" r="15" fill="#1d2330"/><circle cx="140" cy="174" r="15" fill="#1d2330"/><polygon points="112,222 168,222 140,174" fill="#F7F8FB"/>`,
  pts:[[20,116,"Müller-Lyer illusion"],[160,116,"Ponzo illusion"],[300,116,"Rubin's vase"],[90,246,"Kanizsa triangle"],[230,246,"Necker cube"]]},
 {k:"mono", t:"Perception", n:"Depth cues in a picture", d:["Retinal disparity"],
  svg:`<rect width="420" height="110" fill="#DDEFFC"/><rect y="110" width="420" height="150" fill="#BFE3A6"/><polygon points="140,260 280,260 214,110 206,110" fill="#9AA0A8"/><path d="M210 250 L210 230 M210 210 L210 192 M210 175 L210 162 M210 150 L210 141 M210 132 L210 126" stroke="#fff" stroke-width="3"/>`
   +dgTree(110,222,1.5)+dgTree(160,168,.8)+dgTree(186,136,.4)+dgTree(310,222,1.5)+dgTree(262,168,.8)+dgTree(236,136,.4)
   +`<rect x="320" y="112" width="58" height="40" fill="#F2D39B" stroke="#1d2330" stroke-width="2"/><polygon points="314,112 384,112 349,88" fill="#C2573A" stroke="#1d2330" stroke-width="2"/>`+dgTree(338,150,.9,"#2F7A22")
   +[[250,22],[226,13],[204,7],[188,4]].map(([y,g])=>Array.from({length:Math.floor(140/g)},(_,i)=>`<circle cx="${292+i*g}" cy="${y}" r="${g/7+.6}" fill="#6FA552"/>`).join("")).join("")
   +`<g fill="#fff" stroke="#1d2330" stroke-width="1.5"><ellipse cx="50" cy="236" rx="16" ry="10"/><circle cx="36" cy="230" r="6"/><ellipse cx="62" cy="128" rx="7" ry="4.5"/><circle cx="56" cy="125" r="3"/></g>`,
  pts:[[214,200,"Linear perspective"],[150,140,"Relative size"],[372,132,"Occlusion (overlap)"],[396,204,"Texture gradient"],[62,108,"Height in plane"]]},
 {k:"hudson", t:"Perception", n:"Hudson's picture", d:["Lion"],
  svg:`<rect width="420" height="260" fill="#FBF6EA"/><path d="M0 150 Q120 110 240 120 Q320 90 420 115" fill="none" stroke="#1d2330" stroke-width="2"/><path d="M190 125 Q230 70 280 108" fill="#EADFC6" stroke="#1d2330" stroke-width="2"/>`
   +dgPerson(70,150,"#C9915E")+dgL(52,170,150,150,"#5a3b1f",3)+`<path d="M150 150 L140 147 L143 156 Z" fill="#5a3b1f"/>`
   +`<g fill="#D9A866" stroke="#1d2330" stroke-width="2"><ellipse cx="225" cy="200" rx="26" ry="12"/><path d="M206 205 L204 226 M214 207 L213 226 M236 207 L237 226 M244 205 L246 226" fill="none"/><circle cx="252" cy="190" r="8"/><path d="M252 183 L248 166 M256 183 L262 167" fill="none"/></g>`
   +`<g fill="#9AA0A8" stroke="#1d2330" stroke-width="1.5"><ellipse cx="236" cy="92" rx="13" ry="8"/><circle cx="248" cy="88" r="6"/><path d="M253 91 Q258 98 254 102" fill="none"/><path d="M228 98 L228 104 M244 98 L244 104" fill="none"/></g>`,
  pts:[[70,128,"Hunter"],[225,176,"Antelope"],[236,70,"Elephant"],[110,150,"Spear"]]},
 {k:"piaget", t:"Development", n:"Piaget's stages", d:["Egocentrism"],
  svg:dgA(20,160,412,160)+[[40,"0"],[120,"2"],[220,"7"],[310,"11"]].map(([x,a])=>dgL(x,152,x,168)+dgTxt(x,188,a+" yrs")).join("")+dgTxt(380,188,"adult")
   +dgB(80,108,78,52,"","#FDE9C8")+dgB(170,108,92,52,"","#E3F2D3")+dgB(265,108,86,52,"","#DCEBFA")+dgB(360,108,86,52,"","#EFE3FA")
   +dgTxt(80,226,"🧸")+dgTxt(170,226,"🔍")+dgTxt(265,226,"🧮")+dgTxt(360,226,"💭"),
  pts:[[80,108,"Sensorimotor"],[170,108,"Pre-operational"],[265,108,"Concrete operational"],[360,108,"Formal operational"]]},
 {k:"mount", t:"Development", n:"The three mountains task", d:["Policeman doll"],
  svg:`<polygon points="40,170 380,170 410,240 10,240" fill="#E9DCC3" stroke="#1d2330" stroke-width="2"/>`
   +`<polygon points="70,190 150,60 230,190" fill="#9CC97A" stroke="#1d2330" stroke-width="2"/><polygon points="126,98 150,60 174,98 162,92 150,100 138,92" fill="#fff" stroke="#1d2330" stroke-width="1.5"/>`
   +`<polygon points="180,195 240,100 300,195" fill="#7DB35A" stroke="#1d2330" stroke-width="2"/><rect x="232" y="132" width="18" height="14" fill="#C2573A" stroke="#1d2330"/><polygon points="229,132 241,122 253,132" fill="#8B3A22"/>`
   +`<polygon points="270,195 320,120 370,195" fill="#A9D18A" stroke="#1d2330" stroke-width="2"/><path d="M320 132 L320 150 M313 140 L327 140" stroke="#E0533D" stroke-width="4"/>`
   +dgPerson(210,206,"#F6C7A8",.7)+`<g transform="translate(392 120)"><circle r="7" fill="#F7B6C8" stroke="#1d2330" stroke-width="2"/><rect x="-6" y="7" width="12" height="20" rx="4" fill="#F7B6C8" stroke="#1d2330" stroke-width="2"/></g>`,
  pts:[[150,40,"Mountain with snow on top"],[241,110,"Mountain with a hut"],[340,104,"Mountain with a red cross"],[392,92,"The doll"],[180,236,"The child"]]},
 {k:"hughes", t:"Development", n:"Hughes' policeman doll study", d:["Three mountains"],
  svg:`<rect x="20" y="10" width="380" height="240" rx="14" fill="#F2EDE2" stroke="#C9CED8"/><rect x="200" y="20" width="20" height="220" fill="#B9A48A" stroke="#1d2330" stroke-width="2"/><rect x="40" y="120" width="340" height="20" fill="#B9A48A" stroke="#1d2330" stroke-width="2"/>`
   +[[90,60],[330,200]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="12" fill="#3B5BA8" stroke="#1d2330" stroke-width="2"/><rect x="-10" y="-18" width="20" height="8" rx="2" fill="#1d2330"/></g>`).join("")
   +`<circle cx="300" cy="64" r="10" fill="#F2C94C" stroke="#1d2330" stroke-width="2"/><path d="M90 60 L180 60 M90 60 L90 108 M330 200 L240 200 M330 200 L330 152" stroke="#3B5BA8" stroke-dasharray="5 5" stroke-width="2"/>`,
  pts:[[90,92,"Policeman doll"],[300,40,"Boy doll hiding"],[124,130,"Walls"],[262,100,"Out of sight of both policemen"]]},
 {k:"normal", t:"RM", n:"The normal distribution", d:["Skewed distribution"],
  svg:dgAxes(40,25,400,220)+`<path d="M44 218 C130 218 150 40 210 40 C270 40 290 218 396 218" fill="#DCEBFA" stroke="#2596B0" stroke-width="4"/><line x1="210" y1="40" x2="210" y2="220" stroke="#1d2330" stroke-width="2" stroke-dasharray="6 5"/>`,
  pts:[[210,20,"Mean, median and mode"],[355,200,"Few extreme scores"],[20,125,"Frequency"],[300,244,"Score"]]},
 {k:"corr", t:"RM", n:"Types of correlation", d:["Normal distribution"],
  svg:[20,150,280].map(x=>dgPanel(x,20,120,180)+dgAxes(x+14,34,x+110,186)).join("")
   +[[40,170],[52,160],[60,150],[72,140],[80,128],[92,120],[100,104],[110,96],[120,80],[126,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#2596B0"/>`).join("")
   +[[170,66],[182,80],[190,92],[202,104],[210,118],[222,128],[230,140],[240,152],[250,160],[256,172]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#E0533D"/>`).join("")
   +[[300,90],[312,160],[320,60],[332,130],[340,100],[352,170],[360,74],[372,140],[380,110],[386,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#7B5BE0"/>`).join(""),
  pts:[[80,226,"Positive correlation"],[210,226,"Negative correlation"],[340,226,"No correlation"]]},
 {k:"graphs", t:"RM", n:"Types of graph", d:["Pie chart"],
  svg:[20,150,280].map(x=>dgPanel(x,20,120,180)+dgAxes(x+14,34,x+110,186)).join("")
   +[[40,90],[66,60],[92,120]].map(([x,y])=>`<rect x="${x}" y="${y}" width="18" height="${186-y}" fill="#3B7DD8"/>`).join("")
   +[[166,140],[184,100],[202,60],[220,84],[238,130]].map(([x,y])=>`<rect x="${x}" y="${y}" width="18" height="${186-y}" fill="#2596B0" stroke="#fff"/>`).join("")
   +[[300,150],[312,120],[322,132],[336,96],[346,110],[360,72],[372,84],[382,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#1d2330"/>`).join("")
   +dgTxt(80,250,"categories, gaps")+dgTxt(210,250,"continuous, no gaps")+dgTxt(340,250,"two co-variables"),
  pts:[[80,226,"Bar chart"],[210,226,"Histogram"],[340,226,"Scatter diagram"]]},
 {k:"milgram", t:"Social influence", n:"Milgram's set-up", d:["Observer"],
  svg:`<rect x="10" y="20" width="400" height="220" fill="#F7F8FB" stroke="#C9CED8"/><rect x="262" y="20" width="12" height="220" fill="#B9A48A" stroke="#1d2330" stroke-width="2"/>`
   +dgPerson(70,110,"#F6C7A8")+`<path d="M58 128 L54 175 L86 175 L82 128 Z" fill="#fff" stroke="#1d2330" stroke-width="2"/>`
   +dgPerson(190,120,"#F6C7A8")+`<rect x="120" y="150" width="56" height="34" rx="4" fill="#5C6577" stroke="#1d2330" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<rect x="${125+i*8}" y="158" width="5" height="10" fill="${i>3?"#E0533D":"#F2C94C"}"/>`).join("")}`
   +`<rect x="320" y="150" width="50" height="60" rx="6" fill="#8B5A2B" stroke="#1d2330" stroke-width="2"/>`+dgPerson(345,118,"#F6C7A8")+`<path d="M335 150 L330 162 M355 150 L360 162" stroke="#F2A51B" stroke-width="3"/>`,
  pts:[[70,88,"Experimenter"],[214,112,"Teacher (the real participant)"],[148,206,"Shock generator"],[374,100,"Learner (a confederate)"],[268,44,"Wall between the rooms"]]},
 {k:"asch", t:"Social influence", n:"Asch's line study", d:["Learner"],
  svg:dgPanel(60,10,300,110)+dgL(120,30,120,100,"#1d2330",5)+[[230,30,94,"A"],[270,30,100,"B"],[310,30,78,"C"]].map(([x,y1,y2,l])=>dgL(x,y1,x,y2,"#1d2330",5)+dgTxt(x,114,l,"dg-t")).join("")
   +`<rect x="40" y="180" width="340" height="26" rx="12" fill="#C2A27A" stroke="#1d2330" stroke-width="2"/>`
   +[60,105,150,195,240,285,330].map((x,i)=>`<circle cx="${x}" cy="166" r="13" fill="${i===5?"#F2C94C":"#B9C3D3"}" stroke="#1d2330" stroke-width="2"/>`).join(""),
  pts:[[96,64,"The standard line"],[270,138,"Comparison lines"],[285,232,"The real participant"],[105,232,"Confederates"]]},
 {k:"bees", t:"Language, thought & communication", n:"The waggle dance", d:["Round dance"],
  svg:`<rect x="0" y="0" width="230" height="260" fill="#EAF5FD"/><circle cx="60" cy="40" r="20" fill="#F2C94C" stroke="#E0A800" stroke-width="3"/>`
   +`<rect x="44" y="200" width="32" height="40" rx="6" fill="#E3B04B" stroke="#1d2330" stroke-width="2"/><path d="M60 200 L60 60" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/><path d="M60 200 L190 110" stroke="#1d2330" stroke-width="2.5"/>`
   +`<path d="M60 150 Q82 145 101 172" fill="none" stroke="#E0533D" stroke-width="3"/><circle cx="196" cy="104" r="8" fill="#D6478F"/>${[0,72,144,216,288].map(a=>`<ellipse cx="${196+11*Math.cos(a*Math.PI/180)}" cy="${104+11*Math.sin(a*Math.PI/180)}" rx="6" ry="4" fill="#F7B6C8" transform="rotate(${a} ${196+11*Math.cos(a*Math.PI/180)} ${104+11*Math.sin(a*Math.PI/180)})"/>`).join("")}`
   +`<rect x="245" y="20" width="165" height="225" rx="10" fill="#F6D98B" stroke="#1d2330" stroke-width="2"/>`
   +`<g transform="rotate(55 327 132)"><path d="M327 92 C292 92 292 172 327 172 C362 172 362 92 327 92" fill="none" stroke="#1d2330" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M327 172 L321 164 L333 156 L321 148 L333 140 L321 132 L333 124 L321 116 L333 108 L327 92" fill="none" stroke="#E0533D" stroke-width="3"/></g>`,
  pts:[[60,226,"The hive"],[96,40,"The sun"],[210,130,"Food source"],[92,146,"Angle to the sun"],[352,166,"Waggle run"]]},
 {k:"neuron", t:"Brain & neuropsychology", n:"A neuron", d:["Synaptic gap"],
  svg:`<g stroke="#B5653E" stroke-width="3" fill="none" stroke-linecap="round"><path d="M70 105 L45 75 L30 70 M45 75 L42 55 M62 120 L30 112 L15 100 M30 112 L14 124 M66 152 L38 174 L24 170 M38 174 L36 194 M90 98 L92 60 L80 45 M92 60 L106 48"/></g>`
   +`<line x1="120" y1="130" x2="342" y2="130" stroke="#B5653E" stroke-width="6"/>${[150,200,250,300].map(x=>`<rect x="${x}" y="120" width="38" height="20" rx="10" fill="#FFF3C4" stroke="#C9A23A" stroke-width="2"/>`).join("")}`
   +`<g stroke="#B5653E" stroke-width="3" fill="none"><path d="M340 130 L378 98 M340 130 L388 130 M340 130 L378 162"/></g>${[[380,96],[390,130],[380,164]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#F6C7A8" stroke="#B5653E" stroke-width="2"/>`).join("")}`
   +`<ellipse cx="90" cy="130" rx="34" ry="30" fill="#F6C7A8" stroke="#B5653E" stroke-width="3"/><circle cx="90" cy="130" r="11" fill="#8E4A2B"/>`,
  pts:[[40,44,"Dendrites"],[74,168,"Cell body"],[112,112,"Nucleus"],[243,150,"Axon"],[269,104,"Myelin sheath"],[396,184,"Axon terminal"]]},
 {k:"synapse", t:"Brain & neuropsychology", n:"The synapse", d:["Myelin sheath"],
  svg:`<path d="M120 0 L120 40 Q120 120 210 120 Q300 120 300 40 L300 0 Z" fill="#DCD3FA" stroke="#7B5BE0" stroke-width="3"/>`
   +[[170,68,14],[215,52,14],[256,76,14],[208,94,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#7B5BE0" stroke-width="2"/>${[[-4,-3],[4,-2],[0,4]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="2.5" fill="#E0533D"/>`).join("")}`).join("")
   +[[190,134],[205,145],[222,131],[236,147],[251,137],[176,146]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#E0533D"/>`).join("")
   +`<path d="M80 260 L80 166 Q210 150 340 166 L340 260 Z" fill="#CDEBF0" stroke="#2596B0" stroke-width="3"/>`
   +[160,200,240,280].map(x=>`<path d="M${x-8} 151 L${x-8} 158 Q${x} 166 ${x+8} 158 L${x+8} 151" fill="none" stroke="#1C8A5E" stroke-width="3.5"/>`).join(""),
  pts:[[150,30,"Presynaptic neuron"],[256,76,"Vesicle"],[252,118,"Neurotransmitter"],[140,140,"Synapse (the gap)"],[280,174,"Receptor"],[150,226,"Postsynaptic neuron"]]},
 {k:"ns", t:"Brain & neuropsychology", n:"The nervous system", d:["Endocrine system"],
  svg:dgB(210,22,150,32,"Nervous system","#EFE3FA")+dgL(210,38,80,64)+dgL(210,38,290,64)+dgB(80,80,96,32)+dgB(290,80,96,32)
   +dgL(80,96,40,134)+dgL(80,96,120,134)+dgB(40,150,70,30,"Brain","#F7F8FB")+dgB(120,150,78,30,"Spinal cord","#F7F8FB")
   +dgL(290,96,220,134)+dgL(290,96,350,134)+dgB(220,150,96,32)+dgB(350,150,96,32)+dgL(350,166,286,204)+dgL(350,166,376,204)+dgB(286,222,80,32)+dgB(376,222,80,32,"","#fff"),
  pts:[[80,80,"Central nervous system"],[290,80,"Peripheral nervous system"],[220,150,"Somatic nervous system"],[350,150,"Autonomic nervous system"],[286,222,"Sympathetic"],[376,222,"Parasympathetic"]]},
 {k:"reflex", t:"Brain & neuropsychology", n:"Sensory, relay and motor neurons", d:["Hormone"],
  svg:`<rect x="170" y="24" width="84" height="212" rx="30" fill="#EFE3FA" stroke="#7B5BE0" stroke-width="2.5"/>`+dgTxt(212,18,"spinal cord")
   +`<path d="M40 200 C60 150 120 84 178 84" fill="none" stroke="#3B7DD8" stroke-width="4"/><circle cx="104" cy="118" r="8" fill="#3B7DD8"/><path d="M104 118 L96 108" stroke="#3B7DD8" stroke-width="3"/>`
   +`<path d="M182 88 L232 150" stroke="#1C8A5E" stroke-width="4"/><circle cx="206" cy="118" r="7" fill="#1C8A5E"/>`
   +`<circle cx="238" cy="160" r="9" fill="#E0533D"/><path d="M247 162 C300 172 330 190 356 198" fill="none" stroke="#E0533D" stroke-width="4"/>`
   +`<g fill="#F2C94C" stroke="#1d2330" stroke-width="2"><circle cx="38" cy="206" r="12"/></g><path d="M38 186 L38 176 M22 194 L14 186 M54 194 L62 186" stroke="#F2A51B" stroke-width="3"/>`
   +`<ellipse cx="384" cy="202" rx="30" ry="17" fill="#F2B6B6" stroke="#1d2330" stroke-width="2"/><path d="M362 196 Q384 188 406 196 M362 208 Q384 216 406 208" stroke="#C96D6D" fill="none"/>`,
  pts:[[38,232,"Receptor"],[84,148,"Sensory neuron"],[232,108,"Relay neuron"],[304,198,"Motor neuron"],[384,232,"Effector"]]},
 {k:"lobes", t:"Brain & neuropsychology", n:"The lobes of the brain", d:["Hippocampus"],
  svg:DG_BRAIN+DG_BRAIN_OUT+`<g clip-path="url(#dgBrainClip)"><polygon points="0,0 215,0 205,95 185,150 110,165 0,200" fill="#F7D9A8"/><polygon points="215,0 300,0 300,42 290,100 305,150 255,165 185,150 205,95" fill="#CFE6B5"/><polygon points="300,0 420,0 420,260 305,260 305,150 290,100 300,42" fill="#BFD8F2"/><polygon points="110,165 185,150 255,165 305,150 305,260 0,260 0,200" fill="#F2C2D6"/></g>`+DG_BRAIN_LINE,
  pts:[[120,100,"Frontal lobe"],[250,72,"Parietal lobe"],[334,122,"Occipital lobe"],[200,186,"Temporal lobe"],[318,214,"Cerebellum"],[247,236,"Brain stem"]]},
 {k:"areas", t:"Brain & neuropsychology", n:"Areas of the brain", d:["Hypothalamus"],
  svg:DG_BRAIN+DG_BRAIN_OUT+`<g clip-path="url(#dgBrainClip)"><rect width="420" height="260" fill="#F4EBE1"/><polygon points="201,31 213,31 203,95 183,151 171,151 191,95" fill="#E0533D" opacity=".8"/><polygon points="216,31 229,32 219,95 199,153 187,151 207,95" fill="#3B7DD8" opacity=".8"/><ellipse cx="345" cy="135" rx="16" ry="24" fill="#D98E0F" opacity=".85"/><ellipse cx="216" cy="176" rx="26" ry="9" fill="#1C8A5E" opacity=".85"/><ellipse cx="132" cy="152" rx="18" ry="12" fill="#7B5BE0" opacity=".85"/><ellipse cx="270" cy="172" rx="18" ry="11" fill="#D6478F" opacity=".85"/></g>`+DG_BRAIN_LINE,
  pts:[[180,56,"Motor area"],[240,56,"Somatosensory area"],[345,108,"Visual area"],[214,196,"Auditory area"],[120,176,"Broca's area"],[284,150,"Wernicke's area"]]},
 {k:"jl", t:"Brain & neuropsychology", n:"The James-Lange theory", d:["Rehearsal"],
  svg:dgB(50,130,86,70,"","#FBF6EA")+dgTxt(50,122,"Event","dg-t")+dgTxt(50,144,"e.g. a growl")+dgA(94,130,111,130)+dgB(155,130,86,70)+dgA(199,130,217,130)+dgB(262,130,86,70)+dgA(306,130,324,130)+dgB(368,130,86,70,"","#FDE2E2"),
  pts:[[155,130,"Physiological arousal"],[262,130,"Interpretation of the arousal"],[368,130,"Emotion"]]},
 {k:"fof", t:"Brain & neuropsychology", n:"Fight or flight", d:["More saliva"],
  svg:`<g fill="#F6E1D2" stroke="#1d2330" stroke-width="2.5"><circle cx="210" cy="40" r="28"/><path d="M168 76 Q210 64 252 76 L262 170 Q210 186 158 170 Z"/><path d="M168 80 L132 150 M252 80 L288 150" fill="none" stroke-width="14" stroke="#F6E1D2"/><path d="M180 175 L172 250 M240 175 L248 250" fill="none" stroke-width="16" stroke="#F6E1D2"/></g>`
   +`<circle cx="199" cy="38" r="5" fill="#1d2330"/><circle cx="221" cy="38" r="5" fill="#1d2330"/><path d="M196 100 C188 90 176 100 196 116 C216 100 204 90 196 100" fill="#E0533D"/>`
   +`<ellipse cx="228" cy="100" rx="10" ry="16" fill="#F7B6C8"/><ellipse cx="244" cy="100" rx="7" ry="14" fill="#F7B6C8"/><ellipse cx="208" cy="140" rx="16" ry="10" fill="#F2C94C"/><path d="M182 152 l8 -6 l8 6 Z M222 152 l8 -6 l8 6 Z" fill="#7B5BE0"/>`,
  pts:[[150,30,"Pupils dilate"],[176,104,"Heart rate increases"],[272,96,"Breathing rate increases"],[238,150,"Digestion slows down"],[150,160,"Adrenaline released"]]},
 {k:"triad", t:"Psychological problems", n:"Beck's negative triad", d:["Positive view of others"],
  svg:`<polygon points="210,48 70,210 350,210" fill="#EAF1FB" stroke="#4A58B8" stroke-width="3"/>`+dgTxt(210,160,"depression","dg-t")+dgB(210,48,150,40)+dgB(80,212,140,40)+dgB(340,212,140,40),
  pts:[[210,48,"Negative view of the self"],[80,212,"Negative view of the world"],[340,212,"Negative view of the future"]]},
];
const DG_DEFS = `<defs><marker id="dgArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#1d2330"/></marker><pattern id="dgChk" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="6" height="6" fill="#333"/><rect x="6" y="6" width="6" height="6" fill="#333"/></pattern></defs>`;
const dg = {list:[], i:0, sel:null, slot:null, done:{}, tries:{}, score:0, max:0, xp:0, log:[], one:false};
const dgEligible = () => DIAGRAMS.filter(x=>taught(x.t));
function dgMenu(){ anPlay("diagram");
  clearInterval(arc.timer); arc.phase="diagmenu"; arc.mode="diag";
  const el=dgEligible(), by={}; el.forEach(x=>(by[x.t]=by[x.t]||[]).push(x));
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🏷️ Label the Diagram</span></div>
    <p class="muted" style="margin:8px 0 14px">Pick a label, then tap the numbered gap it belongs in. Or tap a gap first. 1 point for each label you get right first time.</p>
    <div class="card-actions" style="justify-content:flex-start"><button class="btn" id="dgGo">▶ Play 5 random diagrams</button><button class="btn ghost" id="arcMenu">Arcade menu</button></div>
    ${Object.entries(by).map(([t,xs])=>`<h4 class="dg-h" style="--c:${TMAP[t].c}">${esc(TMAP[t].name)}</h4><div class="dg-pick">${xs.map(x=>`<button class="btn ghost" data-dg="${x.k}">${esc(x.n)}${G.st.dgSeen&&G.st.dgSeen[x.k]?' <span title="Done before">✓</span>':""}</button>`).join("")}</div>`).join("")}
    ${el.length<DIAGRAMS.length?`<p class="muted" style="margin-top:14px">More diagrams join as you're taught more topics.</p>`:""}`;
  $("#dgGo").onclick=()=>dgStart(shuffle(el.slice()).slice(0,5), false);
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-dg]").forEach(b=>b.onclick=()=>dgStart([DIAGRAMS.find(x=>x.k===b.dataset.dg)], true));
  arcToTop();
}
function dgStart(list, one){
  arc.phase="diag"; Object.assign(dg,{list, i:0, score:0, xp:0, log:[], one, max:list.reduce((s,x)=>s+x.pts.length,0)}); resetCombo(); dgNew(); arcToTop();
}
function dgNew(){ const x=dg.list[dg.i]; dg.sel=null; dg.slot=null; dg.done={}; dg.tries={}; dg.right=0;
  dg.chips=shuffle(x.pts.map(p=>p[2]).concat(x.d||[])); dgRender(); }
function dgRender(){
  const x=dg.list[dg.i], t=TMAP[x.t], n=x.pts.length;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🏷️ Label the Diagram</span><span class="spacer"></span><span>Points</span><span class="big" id="dgScore">${dg.score}</span><span class="big">${dg.i+1}/${dg.list.length}</span></div>
    <div class="progressline"><i style="width:${dg.i/dg.list.length*100}%"></i></div>
    <div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">${esc(x.n)}</span></div>
      <div class="dg-wrap"><svg class="dg-svg" viewBox="0 0 420 260" role="img" aria-label="Diagram: ${esc(x.n)}, with ${n} numbered gaps">${DG_DEFS}${x.svg}
        ${x.pts.map((p,i)=>{ const ok=dg.done[i]; return `<g class="dg-mk ${ok?"ok":""} ${dg.slot===i?"on":""}" data-mk="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="12"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle">${ok?"✓":i+1}</text></g>`; }).join("")}</svg></div>
      <div class="dg-slots">${x.pts.map((p,i)=>{ const ok=dg.done[i]; return `<button class="dg-slot ${ok?"ok":""} ${dg.slot===i?"on":""}" data-slot="${i}" ${ok?"disabled":""} aria-label="Gap ${i+1}${ok?": "+esc(p[2]):dg.slot===i?", selected":", empty"}"><b>${i+1}</b><span>${ok?esc(p[2]):"…"}</span></button>`; }).join("")}</div>
      <p class="muted dg-tip">${dg.right>=n?"":dg.sel!==null?`Now tap the gap for <b>${esc(dg.chips[dg.sel])}</b>.`:dg.slot!==null?`Now pick the label for gap ${dg.slot+1}.`:"Pick a label, then a gap."}</p>
      <div class="dg-chips">${dg.chips.map((c,j)=>c===null?"":`<button class="dg-chip ${dg.sel===j?"on":""}" data-chip="${j}" aria-pressed="${dg.sel===j}">${esc(c)}</button>`).join("")}</div>
      <div id="dgFb" class="gapfb" aria-live="polite"></div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  document.querySelectorAll("[data-chip]").forEach(b=>b.onclick=()=>{ const j=+b.dataset.chip; if(dg.slot!==null) return dgTry(dg.slot, j); dg.sel=dg.sel===j?null:j; sfx("tick"); dgRender(); const nb=document.querySelector(`[data-chip="${j}"]`); if(nb) nb.focus({preventScroll:true}); });
  const pickSlot=i=>{ if(dg.done[i]) return; if(dg.sel!==null) return dgTry(i, dg.sel); dg.slot=dg.slot===i?null:i; sfx("tick"); dgRender(); const nb=document.querySelector(`[data-slot="${i}"]`); if(nb) nb.focus({preventScroll:true}); };
  document.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>pickSlot(+b.dataset.slot));
  document.querySelectorAll("[data-mk]").forEach(g=>g.onclick=()=>pickSlot(+g.dataset.mk));
  $("#arcQuit").onclick=()=>{ dg.quit=true; dgFinish(); };
  if(dg.right>=n) dgDoneOne();
}
function dgTry(i, j){
  const x=dg.list[dg.i], want=x.pts[i][2], got=dg.chips[j], ok=got===want, first=!dg.tries[i];
  dg.tries[i]=(dg.tries[i]||0)+1;
  const slotEl=document.querySelector(`[data-slot="${i}"]`);
  dg.xp+=answer({ok, el:slotEl, mode:"arcade", topic:x.t});
  if(ok){ dg.done[i]=1; dg.right++; dg.chips[j]=null; if(first){ dg.score++; } dg.sel=null; dg.slot=null; dgRender();
    const s=document.querySelector(`[data-slot="${i}"]`); if(s){ s.classList.add("pop"); } const nxt=document.querySelector("[data-chip]"); if(nxt) nxt.focus({preventScroll:true}); }
  else { dg.log.push({x, want, got}); dg.sel=null; dg.slot=null; dgRender();
    const s=document.querySelector(`[data-slot="${i}"]`); if(s){ s.classList.add("bad"); }
    $("#dgFb").innerHTML=`<span style="color:var(--warn)">${esc(got)} isn't gap ${i+1}. Try another.</span>`; }
}
function dgDoneOne(){
  const x=dg.list[dg.i], firsts=x.pts.filter((p,i)=>dg.tries[i]===1).length;
  G.st.dgSeen=G.st.dgSeen||{}; G.st.dgSeen[x.k]=1; save();
  $("#dgFb").innerHTML=`<b style="color:var(--good)">✓ Diagram done: ${firsts}/${x.pts.length} first time.</b> <button class="btn" id="dgNext" style="margin-left:8px">${dg.i+1>=dg.list.length?"See results":"Next diagram →"}</button>`;
  const b=$("#dgNext"); b.focus({preventScroll:true}); b.onclick=()=>{ dg.i++; if(dg.i>=dg.list.length) dgFinish(); else { dgNew(); arcToTop(); } };
}
function dgFinish(){
  if(arc.phase!=="diag") return; arc.phase="dgdone"; track("game_finish", `diagram: ${dg.score}/${dg.max}${dg.quit?" (ended early)":""}`);
  const pct=dg.max?Math.round(dg.score/dg.max*100):0, best=!dg.one && pct>(G.st.dgBest||0); if(best) G.st.dgBest=pct;
  const fin=!dg.quit && dg.score>0; if(fin && dg.score===dg.max && typeof bonusFound==="function") bonusFound("bmuller"); dg.quit=false; const bonus=((fin?10:0)+dg.score*2)*gotdMult(); dg.xp+=bonus; addXP(bonus,false); if(best&&dg.score>0) sfx("lvl");
  checkBadges(); save();
  const seen=new Set(), miss=dg.log.filter(l=>{ const k=l.x.k+l.want; if(seen.has(k)) return false; seen.add(k); return true; });
  $("#arcArea").innerHTML=`<div class="empty">${best&&dg.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>🏷️ Label the Diagram over</h3><p class="score">${dg.score}/${dg.max}</p><p class="muted">+${dg.xp} XP</p>
    <button class="btn" id="arcAgain">Choose diagrams</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${miss.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Labels that tripped you up:</b></li>${miss.map(l=>`<li class="no"><b>${esc(l.x.n)}: ${esc(l.want)}</b><div class="ans">You tried “${esc(l.got)}” there first.</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=dgMenu; $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= NEW GAMES: Two Truths and a Lie, Odd One Out, Be the Examiner, TDEE Builder, Synoptic Links ================= */
// content written for this site (not taken from exam board materials)
const EXAMINER = [["Memory","Describe the multi-store model of memory.",4,["Sensory memory receives information from the senses (1)","Attention moves information into STM (1)","STM has limited capacity (about 7 items) and duration (about 18–30 seconds) (1)","Rehearsal moves information into LTM, which has unlimited capacity (1)","Retrieval brings information back from LTM to STM (credit)"],"Information comes in through our senses into sensory memory. If we pay attention to it, it goes into short-term memory, which can only hold a few things. If we rehearse it, it goes into long-term memory.",3,"Three accurate points: sensory memory to STM via attention, STM is limited, rehearsal moves it to LTM. For 4 it needed more detail, e.g. STM capacity/duration or retrieval."],["Memory","Explain one difference between episodic and semantic memory.",2,["Episodic: memories of personal events with a time and place (1)","Semantic: facts and knowledge shared by everyone, with no 'when' or 'where' (1)","Must be a clear contrast for 2"],"Episodic memory is about things that have happened to you.",1,"Only describes episodic memory. There's no contrast with semantic memory, so it can't get the second mark."],["Memory","Outline one weakness of the method used in Murdock's study.",2,["Identifies a weakness, e.g. lab experiment / artificial task (1)","Explains it in the context of the study (1)"],"It was a lab experiment, so it lacks ecological validity, because learning lists of words isn't like how we use memory in everyday life.",2,"Clear weakness (lab experiment, low ecological validity) explained with the word-list task. Full marks."],["Perception","Explain how Gregory's theory explains the Ponzo illusion.",3,["We use past experience to interpret what we see (1)","The converging lines look like railway tracks going into the distance, so the top line seems further away (1)","Size constancy makes us see the 'further' line as bigger, even though the lines are equal (1)"],"Gregory says we use past experience. The converging lines look like railway tracks going into the distance, so we think the top line is further away. Because of size constancy our brain makes it look bigger, even though both lines are the same length.",3,"All three steps: past experience, the depth cue from converging lines, and misapplied size constancy."],["Perception","Describe one monocular depth cue.",2,["Names a monocular cue (1)","Describes how it signals depth (1)"],"Occlusion.",1,"Names a correct cue but doesn't describe it (e.g. 'when one object blocks part of another, the blocked one looks further away')."],["Development","Describe what Piaget meant by conservation.",2,["Understanding that quantity stays the same when appearance changes (1)","Example or link to stages, e.g. pre-operational children can't conserve (1)"],"Conservation is when a child understands that the amount of something stays the same even if it looks different, for example water poured into a taller glass. Pre-operational children can't do this.",2,"Accurate definition plus an example and a link to Piaget's stages."],["Development","Outline Dweck's mindset theory.",4,["Fixed mindset: belief that ability can't change (1)","Growth mindset: belief that ability grows with effort (1)","Fixed: performance goals / avoid challenge; growth: learning goals / embrace challenge (1)","Role of praise: praising effort encourages a growth mindset (1)"],"Dweck said some people have a fixed mindset and some have a growth mindset. A growth mindset is better.",1,"Naming the two mindsets earns a mark, but neither is described, and 'better' is a judgement, not description."],["RM","Explain one strength of using a repeated measures design.",2,["Identifies a strength, e.g. controls participant variables (1)","Explains why, e.g. the same people do both conditions so differences are due to the IV (1)"],"Participant variables are controlled because the same people do both conditions, so any difference is more likely to be due to the IV and not individual differences.",2,"Strength identified and fully explained."],["RM","A researcher found a mean of 12.6 words recalled in silence and 9.1 words with music. What do these results suggest?",2,["Uses the data / identifies the direction of the difference (1)","Draws a conclusion, e.g. music may reduce recall (1)"],"The silence group did better.",1,"Describes the result but doesn't draw a conclusion about the effect of music, or use the figures."],["Social influence","Explain how deindividuation might lead to antisocial behaviour in a crowd.",3,["Being in a crowd makes people feel anonymous (1)","They lose their sense of personal identity / responsibility (1)","So they are less worried about being judged and may behave in ways they normally wouldn't (1)"],"In a crowd people feel anonymous, so they lose their sense of personal identity and responsibility. This means they're less worried about being judged, so they might do things they normally wouldn't, like vandalism.",3,"Anonymity, loss of identity and the effect on behaviour, with an example."],["Social influence","Describe Milgram's agency theory.",4,["Agentic state: acting as an agent of an authority figure (1)","Not feeling responsible for your actions (1)","Agentic shift: moving from autonomous to agentic state (1)","Legitimate authority / moral strain (1)"],"People obey because they're in an agentic state. This means they act as an agent for an authority figure and don't feel responsible for what they do. Moving from being autonomous to agentic is called the agentic shift. They may feel moral strain.",4,"Four accurate, distinct points."],["Brain & neuropsychology","Describe the role of the sympathetic nervous system in the fight or flight response.",3,["Activated when a threat is detected (1)","Triggers adrenaline release from the adrenal glands (1)","Body changes, e.g. faster heart rate and breathing, prepare for action (1)"],"The sympathetic nervous system makes your heart beat faster.",1,"One accurate effect. Nothing on the threat triggering it, adrenaline, or how it prepares the body for action."],["Psychological problems","Explain how CBT is used to treat depression.",4,["Identifies negative or irrational thoughts (1)","Therapist challenges / disputes them, e.g. 'Where's the evidence?' (1)","Replaces them with more rational thoughts (1)","Behavioural element, e.g. homework or thought diaries (1)"],"CBT stands for cognitive behavioural therapy. It's a talking therapy where the patient talks to a therapist about their problems once a week.",1,"Only general information about therapy. Nothing about challenging and replacing negative thoughts."],["Psychological problems","Outline the genetic explanation of addiction.",3,["Some people inherit genes that make them more vulnerable (1)","Evidence, e.g. Kaij: 54% concordance in MZ vs 28% in DZ twins (1)","Not 100% concordance, so environment also matters (1)"],"Some people inherit genes that make them more vulnerable to addiction. Kaij found higher concordance for alcohol abuse in identical twins (54%) than non-identical twins (28%). This suggests genes play a role, but not 100%, so environment matters too.",3,"Vulnerability, supporting evidence with figures, and the limit of genes."],["Language, thought & communication","Describe the Sapir-Whorf hypothesis.",3,["Language affects how we think (1)","Strong version: language determines thought (1)","Weak version: language influences thought (1)"],"Language affects how we think. The strong version says language determines thought, and the weak version says it influences it.",3,"Core idea plus both versions, accurately described."],["Exam skills","Evaluate the use of questionnaires in psychological research.",4,["Strength identified (1) and explained (1)","Weakness identified (1) and explained (1)"],"Questionnaires are good because you can get lots of data quickly. But people might lie.",2,"A strength and a weakness are identified, but neither is explained (e.g. why people might lie: social desirability bias)."]], TDEE = [["Memory","Evaluate Murdock's study",["One weakness of Murdock's study is that it lacks mundane realism.","This means the task does not reflect how we use memory in everyday life.","For example, participants learned lists of unrelated words, which we rarely do outside a lab.","This is a weakness because the findings may not tell us how memory works in real situations."],["Murdock found that words at the start and end of the list were remembered best.","This study has some good points and some bad points."]],["Memory","Evaluate the multi-store model",["One strength of the multi-store model is research support.","This means studies have found evidence that matches what the model predicts.","For example, Murdock found primacy and recency effects, suggesting separate STM and LTM stores.","This is a strength because it increases our confidence that STM and LTM really are separate."],["The multi-store model has three stores: sensory memory, STM and LTM.","Everyone agrees with this model."]],["Perception","Evaluate Gregory's constructivist theory",["One weakness of Gregory's theory is that it may underestimate the information our senses provide.","This means we may not always need past experience to make sense of what we see.","For example, Gibson and Walk found most babies avoided the 'deep' side of the visual cliff before they could have learned about depth.","This is a weakness because it suggests some perception is innate, which Gregory's theory can't explain."],["Gregory said perception is an active process of making inferences.","Gregory was a psychologist who studied illusions."]],["Development","Evaluate Piaget's stage theory",["One weakness of Piaget's theory is that it underestimates children's abilities.","This means children may be able to do things at younger ages than Piaget claimed.","For example, Hughes found that 90% of children aged 3½–5 could hide a boy doll from two policemen.","This is a weakness because it suggests the three mountains task was too confusing, so Piaget's ages may be wrong."],["Piaget said children pass through four stages in a fixed order.","Piaget's theory is quite old."]],["Social influence","Evaluate Milgram's study",["One weakness of Milgram's study is that it raises ethical issues.","This means participants were not fully protected from psychological harm.","For example, some participants sweated, trembled and had nervous laughing fits while giving 'shocks'.","This is a weakness because causing distress is unacceptable, even though participants were debriefed."],["65% of participants went all the way to 450V.","Milgram's study is very famous."]],["Social influence","Evaluate Piliavin's subway study",["One strength of Piliavin's study is high ecological validity.","This means the findings are likely to reflect how people behave in real life.","For example, it took place on a real New York subway train and passengers didn't know they were being studied.","This is a strength because their helping was natural, so the results are likely to apply to real emergencies."],["The victim with a cane was helped 95% of the time.","It was a good study."]],["RM","Evaluate laboratory experiments",["One strength of lab experiments is high control over extraneous variables.","This means the researcher can be more confident that the IV caused the change in the DV.","For example, everyone can be tested in the same room, at the same time of day, with standardised instructions.","This is a strength because it gives high internal validity and makes the study easier to replicate."],["A lab experiment is carried out in a controlled, artificial setting.","Lab experiments are used a lot in psychology."]],["Brain & neuropsychology","Evaluate Penfield's study",["One strength of Penfield's study is that it supports localisation of function.","This means it gives evidence that different brain areas have different jobs.","For example, stimulating the temporal lobe caused some patients to relive vivid memories.","This is a strength because it helps us understand the role of specific areas, such as the temporal lobe in memory."],["Penfield operated on patients with epilepsy.","The brain is very complicated."]],["Psychological problems","Evaluate CBT as a treatment for depression",["One strength of CBT is research support for its effectiveness.","This means studies show CBT really does help people with depression.","For example, Wiles found that adding CBT to antidepressants roughly doubled the improvement rate (46% vs 22%).","This is a strength because it suggests CBT is a worthwhile treatment for the NHS to offer."],["CBT uses thought diaries and homework tasks.","Lots of people have depression."]],["Psychological problems","Evaluate the biological explanation of depression",["One weakness of the biological explanation is that it is reductionist.","This means it reduces depression to one simple cause: low serotonin.","For example, it ignores the negative thinking patterns that Beck's cognitive explanation focuses on.","This is a weakness because depression probably has several causes, so serotonin-based treatments may not work for everyone."],["Serotonin is a neurotransmitter.","Depression is a common mental health problem."]],["Language, thought & communication","Evaluate von Frisch's bee research",["One strength of von Frisch's research is its reliability.","This means his findings were consistent and could be repeated.","For example, he made over 1,000 observations of paint-marked bees over about 20 years.","This is a strength because consistent findings make us more confident that bees communicate distance and direction through dance."],["Bees do a round dance when food is close to the hive.","Bees are interesting animals."]]], SYNOPTIC = [["Memory","Bartlett: memory is reconstructed using schemas","Development","Piaget: schemas grow through assimilation and accommodation","Both use schemas: mental frameworks built from experience that shape how we process new information."],["Memory","Bartlett: 'canoe' became 'boat' in War of the Ghosts","Language, thought & communication","The Sapir-Whorf hypothesis","Participants changed details to fit their own language and culture, suggesting language and culture shape how we think and remember."],["Perception","Perceptual set: expectation shapes what we see","Memory","Reconstructive memory","Both are top-down: past experience and expectations change what we perceive or remember."],["Perception","Hudson: culture affects depth perception in pictures","Language, thought & communication","Yuki: Japanese and American students read emoticons differently","Both show culture shaping how we interpret visual information."],["Development","Piaget: thought comes before language","Language, thought & communication","Piaget's theory of language and thought","The same theory: children need the concept (e.g. 'more') before they can use the word properly."],["Development","Dweck: praising effort builds a growth mindset","Psychological problems","CBT: challenging negative beliefs about yourself","Both show that the beliefs we hold about ourselves affect how we feel and behave, and that they can change."],["Development","McGarrigle and Donaldson: children answer differently when asked twice","RM","Demand characteristics","Being asked the same question twice may suggest the first answer was wrong, so children change it."],["Social influence","Milgram's participants were distressed and deceived","RM","Ethics: protection from harm, deception and debriefing","A key example of why ethical guidelines protect participants."],["Social influence","Piliavin's study on a real subway train","RM","Field experiments","A field experiment: natural setting and high ecological validity, but less control over variables."],["Brain & neuropsychology","Hebb: practice strengthens connections between neurons","Memory","Rehearsal moves information into LTM","Both suggest repetition strengthens memory: rehearsal in the MSM, cell assemblies in Hebb's theory."],["Brain & neuropsychology","Tulving: episodic and semantic memories activate different brain areas","Memory","Types of long-term memory","Brain-scan evidence that episodic and semantic memory really are different types of LTM."],["Brain & neuropsychology","Serotonin is a neurotransmitter passed across the synapse","Psychological problems","SSRIs and the biological explanation of depression","SSRIs stop serotonin being reabsorbed, so more stays in the synapse, linking synaptic transmission to treatment."],["Psychological problems","Kaij: concordance for alcohol abuse in twins","RM","Correlation does not show cause and effect","Concordance shows a relationship between genes and addiction, but twins also share environments."],["Language, thought & communication","Darwin: facial expressions are innate and universal","Perception","Gibson: perception is innate (direct theory)","Both argue for nature: abilities we are born with because they helped our ancestors survive."],["Memory","Godden and Baddeley tested divers underwater and on land","RM","Ecological validity","Testing in real settings (underwater) makes the findings more like real life than a lab task."],["Social influence","Authoritarian personality comes from a strict upbringing","Development","Nature vs nurture","An example of nurture: early experiences shape personality and obedience."]];
const nxPick1 = a => a[Math.floor(Math.random()*a.length)];
const NX_ROUNDS = {truths:6, odd:8, examiner:5, tdee:5, synoptic:6, evald:8};
const nx = {kind:null, items:[], i:0, score:0, max:0, xp:0, log:[], locked:false, picked:[], wrongs:0, pool:[]};
// a key term only counts as 'belonging' to its topic if no other topic's cards use it (so 'cognitive psychology' isn't the odd one out among Perception terms)
const NX_OWN={}; function nxOwnTerm(x){ if(x.id in NX_OWN) return NX_OWN[x.id]; const t=x.term.toLowerCase(); return NX_OWN[x.id]=!DATA.some(d=>d.t!==x.t && d.t!=="Exam skills" && (d.q+" "+d.a).toLowerCase().includes(t)); }
/* ---- ⚖️ Evaluation Drill: which option really is a strength (or weakness) of THIS study or theory?
   Built from the site's own 9-mark model answers (EXT). Traps: description dressed up as evaluation,
   the opposite kind (a weakness when asked for a strength), and a real point about a different study. */
const EV_NAME={m1:"the multi-store model of memory",m2:"the theory of reconstructive memory",m3:"Murdock's serial position study",p1:"Gregory's constructivist theory",p2:"Gibson's direct theory of perception",p3:"Bruner and Minturn's perceptual set study",
  d1:"Piaget's stage theory",d2:"Dweck's mindset theory",d3:"Willingham's learning theory",r2:"laboratory experiments",r3:"using deception in research",s1:"Milgram's obedience study",s2:"Piliavin's subway study",s3:"Asch's conformity study",
  l1:"the Sapir-Whorf hypothesis",l2:"von Frisch's bee study",l3:"research into non-verbal communication",l4:"laboratory experiments",b1:"Penfield's study of the interpretive cortex",b2:"the James-Lange theory of emotion",b3:"Hebb's theory of learning",
  x1:"the biological approach to depression (including SSRIs)",x2:"CBT for depression",x3:"the genetic explanation of addiction"};
const EV_RE=/^(?:However, )?(?:One|Another|A further|A final)\s+(strength|weakness)(?: of (.+?))? is (?:that )?(.+)$/i;
function evPoints(){ if(evPoints.c) return evPoints.c; const out=[];
  EXT.filter(x=>x.tdee && EV_NAME[x.id]).forEach(x=>x.tdee.forEach(p=>{ const m=p[0].match(EV_RE); if(!m) return; const cl=m[3].trim();
    out.push({x, kind:m[1].toLowerCase(), clause:cl, key:cl.toLowerCase().replace(/^(it|they|the study|the theory|this theory)\s+/,"").replace(/[^a-z ]/g,""),
      text:cl[0].toUpperCase()+cl.slice(1)+" "+p[2].replace(/^For example,\s*/i,"").replace(/^./,c=>c.toUpperCase())}); }));
  return evPoints.c=out; }
const evNouns = t => new Set((t.match(/(?<![.!?]\s)(?<!^)\b[A-Z][a-z]{3,}\b/g)||[]).filter(w=>!["However","This","These","There","They","STM","LTM"].includes(w)));
function evBuild(){ const P=evPoints(), items=[], used=new Set(), pool=shuffle(P.filter(pt=>taught(pt.x.t)));
  for(const pt of pool){ if(items.length>=NX_ROUNDS.evald) break; if(used.has(pt.x.id)) continue;
    const x=pt.x, name=EV_NAME[x.id], other=pt.kind==="strength"?"weakness":"strength", own=x.desc+" "+x.tdee.map(q=>q.join(" ")).join(" "), ownN=evNouns(own);
    const ownKeys=new Set(P.filter(q=>q.x===x).map(q=>q.key));
    const traps=[];
    const a1=((x.ao||{}).AO1||[]); if(a1.length){ const d=a1[Math.floor(Math.random()*a1.length)]; traps.push({type:"desc", text:/[.!?]$/.test(d)?d:d+"."}); }
    const opp=P.filter(q=>q.x===x && q.kind===other); if(opp.length) traps.push({type:"opp", text:opp[Math.floor(Math.random()*opp.length)].text});
    const wrong=P.filter(q=>q.x!==x && q.kind===pt.kind && EV_NAME[q.x.id]!==name && !ownKeys.has(q.key) && ![...evNouns(q.text)].some(w=>ownN.has(w)));
    const near=wrong.filter(q=>q.x.t===x.t), wp=near.length?near:wrong;
    if(wp.length){ const w=wp[Math.floor(Math.random()*wp.length)]; traps.push({type:"other", text:w.text, from:EV_NAME[w.x.id]}); }
    if(traps.length<2) continue;
    const opts=shuffle([{type:"right", text:pt.text}, ...shuffle(traps).slice(0,2)]);
    used.add(x.id); items.push({x, name, kind:pt.kind, opts, correct:opts.findIndex(o=>o.type==="right"), topic:x.t}); }
  return items; }
const NX_BUILD = {
  evald(){ return evBuild(); },
  truths(){
    const F=["Aim","Method","Finding","Conclusion"];
    return freshTake("truths",STUDY_FACTS,NX_ROUNDS.truths,s=>s[0]).map(s=>{
      const others=STUDY_FACTS.filter(x=>x!==s); if(!others.length) return null;
      const lf=nxPick1([3,3,2,1]), o=nxPick1(others), keep=shuffle([1,2,3,4].filter(f=>f!==lf)).slice(0,2);
      const st=shuffle([...keep.map(f=>({label:F[f-1], text:s[f], lie:false})), {label:F[lf-1], text:o[lf], lie:true}]);
      return {s:s[0], st, why:`The lie was from ${o[0]}. ${s[0]}'s real ${F[lf-1].toLowerCase()}: ${s[lf]}.`, topic:nameTopic(s[0])||"Exam skills"};
    }).filter(Boolean);
  },
  odd(){
    const out=[];
    const decks=SWIPE.filter(d=>{ const a=d[3].filter(x=>x[1]===0).length, b=d[3].filter(x=>x[1]===1).length; return (a>=3&&b>=1)||(b>=3&&a>=1); });
    const tops=[...new Set(TERMS.filter(x=>taught(x.t) && x.t!=="Exam skills" && !heldItem(x.t, x.term+" "+x.def)).map(x=>x.t))];
    for(let n=0; n<NX_ROUNDS.odd*3 && out.length<NX_ROUNDS.odd; n++){
      if(decks.length && (n%2===0 || tops.length<2)){
        const d=nxPick1(decks), side=[0,1].filter(s=>d[3].filter(x=>x[1]===s).length>=3 && d[3].some(x=>x[1]!==s)); if(!side.length) continue;
        const s=nxPick1(side), same=shuffle(d[3].filter(x=>x[1]===s)).slice(0,3), odd=nxPick1(d[3].filter(x=>x[1]!==s));
        const opts=shuffle([...same.map(x=>x[0]), odd[0]]);
        if(out.some(o=>o.opts.includes(odd[0]))) continue;
        out.push({prompt:`${d[0].replace(/\?$/,"")}: which is the odd one out?`, opts, correct:opts.indexOf(odd[0]), why:`"${odd[0]}" is ${(s?d[1]:d[2]).toLowerCase()}: ${odd[2]} The others are all ${(s?d[2]:d[1]).toLowerCase()}.`, topic:"Exam skills"});
      } else if(tops.length>=2){
        const [a,b]=shuffle(tops), A=shuffle(TERMS.filter(x=>x.t===a && nxOwnTerm(x))).slice(0,3), Bt=nxPick1(TERMS.filter(x=>x.t===b && nxOwnTerm(x)));
        if(A.length<3 || !Bt) continue;
        const names=[...A.map(x=>x.term), Bt.term]; if(new Set(names.map(x=>x.toLowerCase())).size<4) continue;
        const opts=shuffle(names);
        out.push({prompt:"Key terms: which one belongs to a different topic?", opts, correct:opts.indexOf(Bt.term), why:`${Bt.term} is from ${TMAP[b].name}. ${A.map(x=>x.term).join(", ")} are all ${TMAP[a].name} terms.`, topic:a});
      }
    }
    return out;
  },
  examiner(){ return freshTake("examiner",EXAMINER.filter(e=>taught(e[0])),NX_ROUNDS.examiner,e=>e[1]); },
  tdee(){ return freshTake("tdee",TDEE.filter(e=>taught(e[0])),NX_ROUNDS.tdee,e=>e[1]).map(e=>({e, pool:shuffle([...e[2].map((s,i)=>({s,i})), ...e[3].map((s,j)=>({s,i:-1-j}))])})); },
  synoptic(){
    // each link can be asked either way round, so there are twice as many questions
    const ok=SYNOPTIC.filter(l=>taught(l[0]) && taught(l[2])).flatMap(l=>[l, [l[2],l[3],l[0],l[1],l[4]]]);
    const picked=[]; for(const l of freshTake("synoptic",ok,ok.length,l=>l[1]+">"+l[3],0)){ if(picked.length>=NX_ROUNDS.synoptic) break; if(!picked.some(x=>x[1]===l[3]&&x[3]===l[1])) picked.push(l); }
    freshTake("synoptic",picked,picked.length,l=>l[1]+">"+l[3],undefined,Math.floor(ok.length*.75));
    return picked.map(l=>{ const dist=ok.filter(x=>x[3]!==l[3] && x[2]!==l[0] && x[2]!==l[2]); const opts=shuffle([l[3], ...shuffle(dist.length>=3?dist:ok.filter(x=>x[3]!==l[3] && x[2]!==l[0])).slice(0,3).map(x=>x[3])]); return {l, opts, correct:opts.indexOf(l[3])}; });
  },
};
const NX_PTS = {truths:1, odd:1, examiner:3, tdee:3, synoptic:2, evald:2};
const NX_BEST = {truths:"truthsBest", odd:"oddBest", examiner:"examinerBest", tdee:"tdeeBest", synoptic:"synopticBest", evald:"evaldBest"};
const NX_EXAM = {examiner:1, tdee:1, synoptic:1, evald:1};   // exam-technique games: 2× XP
function nxStart(kind){ anPlay(kind);
  clearInterval(arc.timer); arc.phase="nx"; arc.mode=kind;
  Object.assign(nx,{kind, i:0, score:0, xp:0, log:[], locked:false, picked:[], wrongs:0});
  nx.items=NX_BUILD[kind](); nx.max=nx.items.length*NX_PTS[kind];
  if(!nx.items.length){ arc.phase="menu"; renderArcade(); return; }
  resetCombo(); nxRender(); arcToTop();
}
function nxTop(){ const m=MODES[nx.kind], n=nx.items.length; return `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span><span>Points</span><span class="big">${nx.score}</span><span class="big">${nx.i+1}/${n}</span></div><div class="progressline"><i style="width:${nx.i/n*100}%"></i></div>`; }
const nxQuit = `<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
function nxOpts(opts){ return `<div class="opts">${opts.map((o,i)=>`<button class="opt" data-nx="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`; }
function nxRender(){
  if(nx.i>=nx.items.length) return nxFinish();
  const it=nx.items[nx.i], a=$("#arcArea"), k=nx.kind;
  if(k==="truths"){
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🤥 Two truths and a lie</div><div class="q">Which statement about <b>${esc(it.s)}</b> is the lie?</div>
      <div class="opts">${it.st.map((s,i)=>`<button class="opt" data-nx="${i}"><span class="k">${"ABC"[i]}</span><span><b>${esc(s.label)}:</b> ${esc(s.text)}</span></button>`).join("")}</div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="odd"){
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🧩 Odd one out</div><div class="q">${esc(it.prompt)}</div>${nxOpts(it.opts)}<div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="examiner"){
    const [t,q,max,ms,ans]=it;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[t].c}"><div class="tag">📝 Be the examiner <span class="muted">${esc(TMAP[t].name)} · ${max} mark${max===1?"":"s"}</span></div>
      <div class="q">${esc(q)} <span class="muted">[${max}]</span></div>
      <div class="ex-answer"><span class="muted">A student wrote:</span><p>${esc(ans)}</p></div>
      <details class="ex-ms"><summary>Mark scheme</summary><ul>${ms.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
      <p class="muted" style="margin:10px 0 6px">How many marks would you give it?</p>
      <div class="ex-marks">${Array.from({length:max+1},(_,m)=>`<button class="btn ghost" data-nx="${m}">${m}</button>`).join("")}</div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="tdee"){
    const e=it.e;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[e[0]].c}"><div class="tag">🧱 TDEE builder <span class="muted">${3-Math.min(3,nx.wrongs)} point${3-nx.wrongs===1?"":"s"} left</span></div>
      <div class="q">${esc(e[1])}: build one TDEE paragraph</div>
      <ol class="ord-done tdee-done">${nx.picked.map(i=>`<li><b>${"TDEE"[i]}</b> ${esc(e[2][i])}</li>`).join("")}${Array.from({length:4-nx.picked.length},(_,j)=>`<li class="ord-empty"><b>${"TDEE"[nx.picked.length+j]}</b></li>`).join("")}</ol>
      <div class="ord-pool">${it.pool.filter(p=>!nx.picked.includes(p.i) && !(it.gone||[]).includes(p.i)).map(p=>`<button class="opt ord-step" data-tdee="${p.i}"><span>${esc(p.s)}</span></button>`).join("")}</div>
      <p class="muted ord-tip">Tap Term, Define, Evidence, Explain in order. Two of the sentences don't belong in an evaluation paragraph.</p><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
    a.querySelectorAll("[data-tdee]").forEach(b=>b.onclick=()=>nxTdee(+b.dataset.tdee, b));
  } else if(k==="hilo"){ a.innerHTML=nxTop()+hiloRender(it)+nxQuit;
  } else if(k==="gap"){ a.innerHTML=nxTop()+gapRender(it)+nxQuit; gapWire(it);
  } else if(k==="evald"){
    const T=TMAP[it.topic]||{c:"#9A6324",name:""};
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${T.c}"><div class="tag">⚖️ Evaluation drill <span class="muted">${esc(T.name)}</span></div>
      <div class="q">Which of these is a <b>${it.kind}</b> of <b>${esc(it.name)}</b>?</div><div class="opts">${it.opts.map((o,i)=>`<button class="opt ev-opt" data-nx="${i}"><span class="k">${"ABC"[i]}</span><span>${esc(o.text)}</span></button>`).join("")}</div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="synoptic"){
    const l=it.l;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[l[0]].c}"><div class="tag">🔗 Synoptic links <span class="muted">${esc(TMAP[l[0]].name)}</span></div>
      <div class="q">Which idea from another topic links best to: <b>${esc(l[1])}</b>?</div>${nxOpts(it.opts)}<div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  }
  a.querySelectorAll("[data-nx]").forEach(b=>b.onclick=()=>nxPick(+b.dataset.nx, b));
  $("#arcQuit").onclick=()=>{ nx.quit=true; nxFinish(); };
}
function nxNext(ms){ setTimeout(()=>{ nx.locked=false; nx.i++; nx.picked=[]; nx.wrongs=0; nxRender(); }, ms); }
function nxPick(i, btn){
  if(nx.locked) return; nx.locked=true;
  const it=nx.items[nx.i], k=nx.kind, fb=$("#nxFb"), btns=[...document.querySelectorAll("[data-nx]")];
  let ok=false, pts=0, why="", topic="Exam skills";
  if(k==="evald"){ const c=it.correct, o=it.opts[i], other=it.kind==="strength"?"weakness":"strength"; ok=i===c; pts=ok?NX_PTS.evald:0; topic=it.topic;
    btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===c?"right":j===i?"wrong":"dim"); });
    const WHY={right:`That's evaluation: it judges ${it.name} and backs it up with evidence.`,
      desc:`That's description (AO1): it says what ${it.name} claims or found, not how good it is. Evaluation (AO3) judges it.`,
      opp:`That's a ${other}, not a ${it.kind}. Always check which one the question asks for!`,
      other:`That's a real ${it.kind}, but of ${o.from||"a different study"}, not ${it.name}. Check the evidence is about the right study.`};
    why=ok ? WHY.right : WHY[o.type]+" ";
    if(!ok) why+=`The right answer was ${"ABC"[c]}.`;
    nx.log.push({t:`A ${it.kind} of ${it.name}`, ok, ans:it.opts[c].text}); }
  else if(k==="truths"){ const c=it.st.findIndex(s=>s.lie); ok=i===c; pts=ok?1:0; why=it.why; topic=it.topic; btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===c?"right":j===i?"wrong":"dim"); }); nx.log.push({t:`${it.s}`, ok, ans:it.why}); }
  else if(k==="odd"||k==="synoptic"){ ok=i===it.correct; pts=ok?NX_PTS[k]:0; why=k==="odd"?it.why:it.l[4]; topic=k==="odd"?it.topic:"Exam skills";
    btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===it.correct?"right":j===i?"wrong":"dim"); });
    nx.log.push({t:k==="odd"?it.prompt:it.l[1], ok, ans:k==="odd"?it.why:`${it.l[3]}: ${it.l[4]}`}); }
  else if(k==="hilo"){ ok=i===it.correct; pts=ok?1:0; topic=it.f[0]; why=it.f[5];
    btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===it.correct?"right":j===i?"wrong":"dim"); });
    nx.log.push({t:it.f[1], ok, ans:it.f[5]}); try{ hiloRoll(it, ok); }catch(e){} }
  else if(k==="examiner"){ const real=it[5], d=Math.abs(i-real); pts=d===0?3:d===1?1:0; ok=d===0;
    btns.forEach((b,m)=>{ b.disabled=true; if(m===real) b.classList.add("good"); else if(m===i) b.classList.add("warn-b"); });
    why=`<b>The examiner gave ${real}/${it[2]}.</b> ${esc(it[6])}`; nx.log.push({t:it[1], ok, ans:`${real}/${it[2]}: ${it[6]}`}); }
  nx.score+=pts; nx.xp+=answer({ok, el:btn, mode:"arcade", topic: NX_EXAM[k] ? "Exam skills" : topic});
  fb.innerHTML = (ok?`<b style="color:var(--good)">✓ ${k==="examiner"?"Spot on! +3":"Correct"}</b> `:k==="examiner"&&pts?`<b style="color:var(--good)">Close: +1</b> `:`<b style="color:var(--warn)">Not quite.</b> `) + `<span class="muted">${k==="examiner"?why:esc(why)}</span>`;
  fb.insertAdjacentHTML("beforeend",`<div class="card-actions" style="margin-top:8px"><button class="btn" id="nxGo">${nx.i+1>=nx.items.length?"See results":"Next →"}</button></div>`);
  $("#nxGo").onclick=()=>nxNext(0); $("#nxGo").focus({preventScroll:true});
}
function nxTdee(s, btn){
  if(nx.locked) return;
  const it=nx.items[nx.i], e=it.e, next=nx.picked.length, fb=$("#nxFb");
  if(s===next){ nx.picked.push(s); sfx("tick");
    if(nx.picked.length===4){ nx.locked=true; const pts=Math.max(0,3-nx.wrongs); nx.score+=pts;
      nx.xp+=answer({ok:pts>0, el:btn, mode:"arcade", topic:"Exam skills"}); nx.log.push({t:e[1], ok:pts===3, ans:e[2].join(" ")});
      nxRender(); $("#nxFb").innerHTML=`<b style="color:var(--good)">✓ ${pts}/3 points</b><ul class="tdee-why"><li><b>Not evaluation:</b> "${esc(e[3][0])}" just describes, so it's AO1.</li><li><b>Too vague:</b> "${esc(e[3][1])}" doesn't say what or why.</li></ul><div class="card-actions" style="margin-top:8px"><button class="btn" id="nxGo">${nx.i+1>=nx.items.length?"See results":"Next →"}</button></div>`;
      $("#nxGo").onclick=()=>nxNext(0); return; }
    nxRender(); return; }
  nx.wrongs++; sfx("no"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong");
  if(s<0){ it.gone=(it.gone||[]).concat(s); fb.innerHTML=`<span style="color:var(--warn)">${s===-1?"That one just describes, it doesn't evaluate.":"Too vague to earn marks."}</span>`; setTimeout(()=>{ if(!nx.locked) nxRender(); },900); }
  else { fb.innerHTML=`<span style="color:var(--warn)">Right paragraph, wrong order. What comes ${["first (Term)","second (Define)","third (Evidence)","last (Explain)"][next]}?</span>`; setTimeout(()=>btn.classList.remove("wrong"),500); }
  const tg=document.querySelector(".quiz-q .tag .muted"); if(tg) tg.textContent=`${Math.max(0,3-nx.wrongs)} point${3-nx.wrongs===1?"":"s"} left`;
}
function nxFinish(){
  if(arc.phase!=="nx") return; arc.phase="nxdone"; track("game_finish", `${nx.kind}: ${nx.score}/${nx.max}${nx.quit?" (ended early)":""}`);
  const k=nx.kind, m=MODES[k], key=NX_BEST[k], best=nx.score>(G.st[key]||0); if(best) G.st[key]=nx.score;
  const fin=!nx.quit && nx.score>0; if(k==="hilo" && fin && nx.score===nx.max && typeof bonusFound==="function") bonusFound("bames"); nx.quit=false; const bonus=((fin?10:0)+nx.score*2)*(NX_EXAM[k]?2:1)*gotdMult(); nx.xp+=bonus; addXP(bonus,false);
  if(best&&nx.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const missed=nx.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&nx.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>${m.icon} ${m.name} over</h3><p class="score">${nx.score}/${nx.max}</p><p class="muted">+${nx.xp} XP${NX_EXAM[k]?" (2× exam skills XP)":""}</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.t)}</b><div class="ans">${esc(x.ans)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>nxStart(k); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}
document.addEventListener("keydown",e=>{
  if(tab!=="arcade" || arc.phase!=="nx" || e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  if(nx.kind==="examiner" && /^[0-9]$/.test(e.key)){ const b=document.querySelector(`[data-nx="${e.key}"]:not(:disabled)`); if(b){ e.preventDefault(); b.click(); } return; }
  const oi=optKey(e.key); if(oi<0) return; const b=document.querySelector(`[data-nx="${oi}"]:not(:disabled)`); if(b && nx.kind!=="examiner"){ e.preventDefault(); b.click(); }
});

/* ================= HIGHER OR LOWER: the key numbers from the studies ================= */
// [topic, question, lowest true value, highest true value, how to show a number (# = the number), explanation]
const HILO = [
  ["Memory","Miller: how many items can short-term memory hold, on average?",7,7,"# items","Miller found STM holds about 7 ± 2 items (5–9)."],
  ["Memory","Without rehearsal, short-term memory lasts up to about how many seconds?",18,30,"# seconds","STM lasts about 18–30 seconds unless the information is rehearsed."],
  ["Memory","Bahrick et al. (1975): about how many people took part?",400,400,"# people","About 400 people aged 17–74 were tested on faces and names from their school yearbooks."],
  ["Memory","Bahrick et al.: how accurate was face recognition within 15 years of leaving school?",90,90,"#%","90% accurate within 15 years, and still 70–80% after 48 years."],
  ["Memory","How many students were in Bartlett's War of the Ghosts sample?",20,20,"# students","20 Cambridge University students: a small, biased sample."],
  ["Memory","Godden and Baddeley: how many divers took part?",18,18,"# divers","18 divers learned words on the beach or 10 feet underwater."],
  ["Memory","Godden and Baddeley: how many words did the divers learn?",36,36,"# words","36 unrelated words, learned and recalled on land or underwater."],
  ["Memory","Loftus and Pickrell: what % recalled the false 'lost in the mall' story?",25,25,"#%","25% (6 of 24) recalled the false memory fully or partly."],
  ["Memory","How many participants were in Loftus and Pickrell's study?",24,24,"# participants","24 participants read four childhood stories: three true and one false."],
  ["Memory","McGeoch and McDonald: how many participants were there?",12,12,"# participants","12 participants learned a list of 10 words to 100% accuracy."],
  ["Perception","Bruner and Minturn: what % of people who saw letters first then saw a B?",92,92,"#%","92% saw a B after letters, and 83% saw 13 after numbers."],
  ["Perception","Bruner and Minturn: what % of people who saw numbers first then saw 13?",83,83,"#%","83% saw 13 after numbers: what they expected shaped what they saw."],
  ["Perception","How many participants were in Bruner and Minturn's study?",24,24,"# participants","24 university student volunteers, split into two groups (independent measures)."],
  ["Perception","McGinnies' taboo words study: how many students took part?",16,16,"# students","Only 16 students, so the sample may not represent everyone."],
  ["Perception","Gilchrist and Nesberg: how many seconds was each food slide shown for?",15,15,"# seconds","Each of the four meal slides was shown for 15 seconds."],
  ["Perception","Gilchrist and Nesberg: how many hours did participants go without food?",20,20,"# hours","Up to 20 hours, which people rarely do in real life (low mundane realism)."],
  ["Perception","How old were the babies in Gibson and Walk's visual cliff study?",6,6,"# months","About 6 months old, so they may already have learned depth perception."],
  ["Social influence","Asch: how many confederates were in each group?",7,8,"# confederates","7–8 confederates, with just one real participant."],
  ["Social influence","Asch: how many of the 18 trials were critical trials?",12,12,"# trials","12 of the 18 trials were critical: the confederates all gave the same wrong answer."],
  ["Social influence","Asch: what was the average conformity rate on the critical trials?",36.8,36.8,"#%","36.8% on average."],
  ["Social influence","Asch: what % of participants conformed at least once?",75,75,"#%","75% conformed at least once, and 25% never did."],
  ["Social influence","Asch: what % of participants never conformed?",25,25,"#%","25% never conformed, and only 5% conformed every time."],
  ["Social influence","Asch: with only 2 confederates, what was the conformity rate?",13.6,13.6,"#%","13.6% with 2 confederates, rising to 31.8% with 3."],
  ["Social influence","Milgram: how many participants were there?",40,40,"# men","40 American men aged 20–50, recruited by newspaper adverts."],
  ["Social influence","Milgram: what % went all the way to 450 volts?",65,65,"#%","65% gave the full 450V shock."],
  ["Social influence","Milgram: what % went up to at least 300 volts?",100,100,"#%","100%: every participant went to at least 300V."],
  ["Social influence","Piliavin: how often was the victim with a cane helped?",95,95,"#%","95% of the time, compared with 50% for the 'drunk' victim."],
  ["Social influence","Piliavin: how often was the 'drunk' victim helped?",50,50,"#%","50% of the time, compared with 95% for the victim with a cane."],
  ["Social influence","Latané's social loafing study: how many students took part?",84,84,"# students","84 male students shouted alone, in pairs or in groups of six."],
  ["Development","At what age does Piaget's concrete operational stage begin?",7,7,"age #","Concrete operational: 7–11 years."],
  ["Development","At what age does Piaget's formal operational stage begin?",11,11,"age #","Formal operational: 11 years and over."],
  ["Development","From about how many months old does object permanence develop?",8,8,"# months","From about 8 months, in the sensorimotor stage."],
  ["Development","Hughes' policeman doll study: what % of children could hide the doll?",90,90,"#%","90% of children aged 3½–5, so young children may be less egocentric than Piaget thought."],
  ["Development","How many children took part in Hughes' study?",30,30,"# children","30 children aged 3½–5 from Edinburgh."],
  ["Development","McGarrigle and Donaldson: what % conserved when naughty teddy changed the row?",62,62,"#%","62% with naughty teddy, compared with 16% when the adult changed it."],
  ["Development","McGarrigle and Donaldson: what % conserved when the adult changed the row?",16,16,"#%","Only 16%, compared with 62% with naughty teddy."],
  ["Development","McGarrigle and Donaldson: how many children took part?",80,80,"# children","80 children aged 4–6 from Edinburgh."],
  ["Development","How many learning styles did Coffield (2004) find?",71,71,"#","71: a strong criticism of the idea that we each have one learning style."],
  ["Development","How many students were in Dweck's growth mindset study?",48,48,"# students","48 underachieving 12–13-year-olds."],
  ["Development","By which week of pregnancy has the cerebellum formed?",15,15,"week #","By the 15th week of pregnancy."],
  ["Language, thought & communication","Bees do the round dance when food is closer than about how many metres?",100,100,"# m","Under about 100 m: round dance. Further away (about 100–350 m): waggle dance."],
  ["Language, thought & communication","Over about how many years did von Frisch study bees?",20,20,"# years","About 20 years, with over 1,000 observations."],
  ["Brain & neuropsychology","How many patients did Penfield study?",1000,1000,"# patients","Over 1,000 patients, all with epilepsy."],
  ["Brain & neuropsychology","Penfield: in about what % of patients did the interpretive cortex respond?",8,8,"#%","About 8%."],
  ["Brain & neuropsychology","How many participants were in Tulving's 'gold' memory study?",6,6,"# participants","Just 6, including Tulving himself and his wife."],
  ["Brain & neuropsychology","How many trials did each participant do in Tulving's study?",8,8,"# trials","8 trials: 4 episodic and 4 semantic."],
  ["Psychological problems","About 1 in how many adults in England has a common mental health problem?",6,6,"1 in #","About 1 in 6."],
  ["Psychological problems","For a depression diagnosis (ICD), symptoms must last at least how many weeks?",2,2,"# weeks","At least 2 weeks continuously."],
  ["Psychological problems","How many participants were in Wiles et al.'s CoBalT trial?",469,469,"# participants","469 participants."],
  ["Psychological problems","Wiles: what % of those given CBT and drugs had their symptoms more than halved?",46.1,46.1,"#%","46.1%, compared with 21.6% on drugs alone."],
  ["Psychological problems","Wiles: what % of those given drugs alone had their symptoms more than halved?",21.6,21.6,"#%","21.6%, compared with 46.1% when CBT was added."],
  ["Psychological problems","How many items are on the Beck Depression Inventory?",21,21,"# items","21 items."],
  ["Psychological problems","Kaij: what % concordance for alcohol abuse did MZ twins have?",54.2,54.2,"#%","54.2% for MZ twins, compared with 28.3% for DZ twins."],
  ["Psychological problems","Kaij: what % concordance for alcohol abuse did DZ twins have?",28.3,28.3,"#%","28.3%, compared with 54.2% for MZ twins."],
  ["Psychological problems","How many pairs of twins did Kaij study?",174,174,"# pairs","174 pairs of male twins."],
  ["Psychological problems","About how much does the UK spend on mental health each year (McCrone report)?",22,22,"£# billion","About £22 billion a year."],
  ["Psychological problems","Walsh et al.: how many times more likely to be violent were people with serious mental illness?",4,4,"# times","About 4 times, but other factors such as substance abuse may explain the link."],
];
const hiloRound = x => x<10 ? Math.max(1, Math.round(x)) : x<100 ? Math.round(x/5)*5 : x<1000 ? Math.round(x/10)*10 : Math.round(x/100)*100;
/** A number to compare with, comfortably above or below the real one (so there's only one right answer). */
function hiloCut(f){ const [ , , lo, hi, fmt]=f, pct=/%/.test(fmt);
  const tryDir=up=>{ const x=hiloRound(up ? lo*(.35+Math.random()*.25) : hi*(1.7+Math.random()*1.1)); if(up ? !(x<lo) : !(x>hi) || (pct && x>99)) return null; return x; };
  const first=Math.random()<.5; let up=first, x=tryDir(up); if(x===null){ up=!first; x=tryDir(up); } return x===null ? null : {x, up}; }
const hiloFmt = (fmt, n) => fmt.replace("#", n>=1000 ? n.toLocaleString("en-GB") : String(n));

/* ================= FILL THE GAP: type the missing words ================= */
// {answer|other accepted answers} marks each gap
const CLOZE = [
  ["Memory","The {multi-store|multistore} model was proposed by Atkinson and {Shiffrin}. Information moves from the sensory register to {short-term|short term|stm} memory, and stays there through {rehearsal|rehearsing}."],
  ["Memory","Short-term memory holds about {7|seven} items and lasts up to about {30|thirty} seconds without rehearsal. It mainly encodes information {acoustically|acoustic|by sound}."],
  ["Memory","Long-term memory mainly uses {semantic} encoding: storing information by its {meaning}."],
  ["Memory","In a free recall task, words at the start of a list are remembered well (the {primacy} effect) and so are the last few words (the {recency} effect). Together this is the {serial position} effect."],
  ["Memory","Bartlett's War of the {Ghosts} study suggests memory is {reconstructive}: people changed the story to fit their own {schemas|schema}."],
  ["Memory","When old learning gets in the way of new learning, it is {proactive} interference. When new learning gets in the way of old learning, it is {retroactive} interference."],
  ["Memory","Godden and Baddeley tested {divers} on land and underwater. Recall was best when the {context} at learning and recall was the same."],
  ["Perception","Gregory's {constructivist} theory says perception is top-down: we use past {experience} to make a best guess about what we see."],
  ["Perception","Gibson's direct theory says perception is {bottom-up|bottom up}. {Motion} parallax and optic {flow} give us information about depth and movement."],
  ["Perception","Monocular depth cues need just one eye, for example height in {plane}, relative {size}, occlusion and linear {perspective}."],
  ["Perception","Bruner and Minturn's ambiguous figure could be seen as the letter {B} or the number {13}. What people saw depended on what they {expected|expect|expectation}."],
  ["Perception","Perceptual set is affected by culture, {motivation}, {emotion} and expectation."],
  ["Development","Piaget's four stages are sensorimotor, {pre-operational|preoperational}, {concrete} operational and {formal} operational."],
  ["Development","In the sensorimotor stage, babies develop object {permanence}. Pre-operational children are {egocentric}: they struggle to see things from someone else's point of view."],
  ["Development","Hughes' {policeman} doll study found that 90% of children aged 3½–5 could hide the doll, suggesting Piaget {underestimated} young children."],
  ["Development","In McGarrigle and Donaldson's 'naughty {teddy}' study, more children could {conserve} when the change looked like an accident."],
  ["Development","Dweck says people with a {growth} mindset believe ability improves with effort, while people with a {fixed} mindset believe it can't change."],
  ["Social influence","In Asch's line study, {75}% of participants conformed at least once. Conformity was lower when the task was {easier|easy} or when another person also {disagreed|dissented}."],
  ["Social influence","In Milgram's study, {65}% of participants gave the full {450} volt shock, and every participant went to at least 300 volts."],
  ["Social influence","Piliavin found that a victim with a {cane} was helped 95% of the time, but a {drunk} victim was helped only 50% of the time."],
  ["Social influence","Losing your sense of personal identity in a crowd is called {deindividuation}. Putting in less effort when working in a group is called social {loafing}."],
  ["Social influence","The more bystanders there are, the less likely anyone is to help, because of {diffusion} of {responsibility}."],
  ["Social influence","A {uniform} is a visual symbol of authority, so it increases obedience. {Proximity} to the authority figure also affects obedience."],
  ["Language, thought & communication","Von Frisch found that bees do a {round} dance when food is close to the hive and a {waggle} dance when it is further away."],
  ["Language, thought & communication","Piaget said that {thought} comes before language. Sapir and Whorf argued that {language} affects the way we think."],
  ["Brain & neuropsychology","A neuron receives signals through its {dendrites|dendrite} and sends them along its {axon}. Chemical messengers called {neurotransmitters|neurotransmitter} cross the synapse."],
  ["Brain & neuropsychology","The motor area is in the {frontal} lobe, the visual area is in the {occipital} lobe and the auditory area is in the {temporal} lobe."],
  ["Brain & neuropsychology","The autonomic nervous system has two divisions: the {sympathetic} division triggers fight or flight, and the {parasympathetic} division calms the body down."],
  ["Brain & neuropsychology","Penfield stimulated the brains of patients with {epilepsy}. Tulving used {PET} scans to compare episodic and semantic memories."],
  ["Psychological problems","Kaij found a concordance rate for alcohol abuse of {54|54.2}% in MZ twins, compared with {28|28.3}% in DZ twins."],
  ["Psychological problems","The biological explanation of depression links it to low levels of {serotonin}. Antidepressants called {SSRIs|ssri} increase it."],
  ["Psychological problems","Wiles et al.'s CoBalT trial found that CBT plus {antidepressants|drugs|medication|antidepressant} worked better than drugs alone. Depression was measured with the {Beck} Depression Inventory."],
];
function clozeParse(c){ const parts=[], blanks=[]; c[1].split(/(\{[^}]+\})/).forEach(x=>{ if(/^\{/.test(x)){ const alts=x.slice(1,-1).split("|"); parts.push({b:blanks.length}); blanks.push(alts); } else if(x) parts.push({txt:x}); }); return {t:c[0], src:c[1], parts, blanks}; }
/** Close enough? Spelling slips are fine for words (not for numbers). */
function gapOK(v, alts){ const x=normT(v||""); if(!x) return false;
  return alts.some(a=>{ const y=normT(a); if(x===y) return true; if(/\d/.test(y)) return false; const tol=y.length>=8?2:y.length>=5?1:0; return lev(x,y)<=tol; }); }

NX_ROUNDS.hilo=8; NX_ROUNDS.gap=6;
NX_PTS.hilo=1; NX_PTS.gap=3;
NX_BEST.hilo="hiloBest"; NX_BEST.gap="gapBest";
NX_BUILD.hilo = () => freshTake("hilo", HILO.filter(f=>taught(f[0]) && !heldItem(f[0], f[1])), NX_ROUNDS.hilo, f=>f[1]).map(f=>{ const c=hiloCut(f); return c && {f, x:c.x, up:c.up, correct:c.up?0:1}; }).filter(Boolean);
NX_BUILD.gap = () => freshTake("gap", CLOZE.filter(c=>taught(c[0]) && !heldItem(c[0], c[1])), NX_ROUNDS.gap, c=>c[1]).map(c=>Object.assign(clozeParse(c), {pts:3, hints:0}));
function hiloRender(it){
  const [t,q, , ,fmt]=it.f;
  return `<div class="quiz-q" style="--c:${TMAP[t].c}"><div class="tag">📊 Higher or lower <span class="muted">${esc(TMAP[t].name)}</span></div>
    <div class="q">${esc(q)}</div><p class="hilo-vs">Higher or lower than <b>${esc(hiloFmt(fmt, it.x))}</b>?</p>
    <div class="opts hilo-opts"><button class="opt" data-nx="0"><span class="k">A</span><span>⬆️ Higher</span></button><button class="opt" data-nx="1"><span class="k">B</span><span>⬇️ Lower</span></button></div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`; }
/** Slot-machine roll from the cut-off number up (or down) to the real answer. */
function hiloRoll(it, ok){
  const vs=document.querySelector(".hilo-vs"); if(!vs) return;
  const [ , , lo, hi, fmt]=it.f, real=lo===hi ? hiloFmt(fmt, lo) : fmt.replace("#", `${lo>=1000?lo.toLocaleString("en-GB"):lo}–${hi>=1000?hi.toLocaleString("en-GB"):hi}`);
  vs.insertAdjacentHTML("afterend", `<p class="hilo-roll ${ok?"ok":"no"}"><span class="muted">${it.up?"⬆️":"⬇️"} Real answer:</span> <b id="hrNum">${esc(hiloFmt(fmt, it.x))}</b></p>`);
  const el=$("#hrNum"), target=(lo+hi)/2, from=it.x, steps=reduced()?1:18; let n=0;
  const tick=()=>{ n++; if(!el.isConnected) return;
    if(n>=steps){ el.textContent=real; el.classList.add("land"); return; }
    const e=1-Math.pow(1-n/steps,3), v=from+(target-from)*e, r=Math.round(v);
    el.textContent=hiloFmt(fmt, r); el.classList.remove("spin"); void el.offsetWidth; el.classList.add("spin");
    if(n%3===0) sfx("tick"); setTimeout(tick, 25+n*n*.6); };
  tick(); }
function gapRender(it){
  return `<div class="quiz-q" style="--c:${TMAP[it.t].c}"><div class="tag">✍️ Fill the gap <span class="muted" id="gapPts">${esc(TMAP[it.t].name)} · ${it.pts} point${it.pts===1?"":"s"} left</span></div>
    <p class="gap-text">${it.parts.map(p=>p.txt!==undefined ? esc(p.txt) : `<input class="gap-in" data-b="${p.b}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="width:${Math.max(5, Math.min(18, it.blanks[p.b][0].length+2))}ch" aria-label="Gap ${p.b+1}">`).join("")}</p>
    <div class="card-actions"><button class="btn" id="gapCheck">Check <kbd>Enter</kbd></button><button class="btn ghost" id="gapHint">💡 Hint (−1)</button><button class="linkbtn" id="gapGive">Show me the answers</button></div>
    <div id="nxFb" class="gapfb" aria-live="polite"></div></div>`; }
function gapWire(it){
  const ins=[...document.querySelectorAll(".gap-in")], fb=$("#nxFb");
  const pts=()=>{ const e=$("#gapPts"); if(e) e.textContent=`${TMAP[it.t].name} · ${it.pts} point${it.pts===1?"":"s"} left`; };
  const done=gave=>{ if(nx.locked) return; nx.locked=true;
    ins.forEach(i=>{ const b=+i.dataset.b; if(!i.classList.contains("ok")){ i.value=it.blanks[b][0]; i.classList.add(gave?"shown":"ok"); } i.disabled=true; });
    const p=gave?0:it.pts, ok=p>=2; nx.score+=p;
    nx.xp+=answer({ok, el:$("#gapCheck"), mode:"arcade", topic:it.t});
    nx.log.push({t:it.src.replace(/\{([^|}]+)[^}]*\}/g,"___"), ok:p===3, ans:it.src.replace(/\{([^|}]+)[^}]*\}/g,"$1")});
    fb.innerHTML=(p===3?`<b style="color:var(--good)">✓ Perfect! +3</b>`:p?`<b style="color:var(--good)">✓ Done: +${p}</b>`:`<b style="color:var(--warn)">Here are the answers.</b> <span class="muted">Have another go at this one next time.</span>`)+`<div class="card-actions" style="margin-top:8px"><button class="btn" id="nxGo">${nx.i+1>=nx.items.length?"See results":"Next →"}</button></div>`;
    ["gapCheck","gapHint","gapGive"].forEach(id=>{ const b=$("#"+id); if(b) b.disabled=true; });
    $("#nxGo").onclick=()=>nxNext(0); $("#nxGo").focus({preventScroll:true}); };
  const check=()=>{ if(nx.locked) return; let wrong=0, empty=0;
    ins.forEach(i=>{ if(i.disabled) return; const b=+i.dataset.b; if(!i.value.trim()){ empty++; return; }
      if(gapOK(i.value, it.blanks[b])){ i.classList.remove("bad"); i.classList.add("ok"); i.value=it.blanks[b][0]; i.disabled=true; }
      else { wrong++; i.classList.remove("bad"); void i.offsetWidth; i.classList.add("bad"); } });
    if(!wrong && !empty){ sfx("ok"); done(false); return; }
    if(wrong){ it.pts=Math.max(0, it.pts-1); sfx("no"); pts(); fb.innerHTML=`<span style="color:var(--warn)">${wrong===1?"One gap isn't right yet":wrong+" gaps aren't right yet"}. Try again${it.pts?"":"… that's all the points used"}.</span>`; if(!it.pts){ setTimeout(()=>done(true), 900); return; } }
    else fb.innerHTML=`<span class="muted">Fill in every gap, then check.</span>`;
    const nxt=ins.find(i=>!i.disabled && (i.classList.contains("bad") || !i.value.trim())); if(nxt) nxt.focus(); };
  ins.forEach((i,j)=>i.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); const nxt=ins.slice(j+1).find(x=>!x.disabled && !x.value.trim()); if(nxt && i.value.trim()) nxt.focus(); else check(); } }));
  $("#gapCheck").onclick=check;
  $("#gapHint").onclick=()=>{ if(nx.locked) return; const i=ins.find(x=>!x.disabled && !gapOK(x.value, it.blanks[+x.dataset.b])); if(!i) return;
    const a=it.blanks[+i.dataset.b][0], have=(i.dataset.h|0)+Math.max(1, Math.ceil(a.length/4)); i.dataset.h=have; i.value=a.slice(0, Math.min(a.length-1, have)); i.focus();
    it.pts=Math.max(0, it.pts-1); it.hints++; pts(); if(!it.pts) setTimeout(()=>done(true), 900); };
  $("#gapGive").onclick=()=>done(true);
  setTimeout(()=>{ const f=ins.find(x=>!x.disabled); if(f) f.focus({preventScroll:true}); }, 50); }

/* ================= SQUEAKS' MAZE: right answers open the path to the cheese ================= */
const MZ_W=7, MZ_H=5, MZ_STEPS=10, MZ_PEN=5;
const mz = {maze:null, path:[], stops:[], at:0, cell:0, wrong:0, right:0, t0:0, timer:null, cur:null, d:null, pool:[], log:[], xp:0, locked:false, moving:false};
function mzGen(){ const W=MZ_W, H=MZ_H, key=(x,y)=>x+","+y, ek=(a,b)=>a<b?a+"|"+b:b+"|"+a, D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let tries=0; tries<40; tries++){
    const open=new Set(), seen=new Set([key(0,0)]), st=[[0,0]];
    while(st.length){ const [x,y]=st[st.length-1], nb=shuffle(D).map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H&&!seen.has(key(a,b)));
      if(!nb.length){ st.pop(); continue; } const [a,b]=nb[0]; seen.add(key(a,b)); open.add(ek(key(x,y),key(a,b))); st.push([a,b]); }
    const prev={[key(0,0)]:""}, q=[[0,0]];
    while(q.length){ const [x,y]=q.shift(); for(const [dx,dy] of D){ const a=x+dx, b=y+dy, k=key(a,b); if(a<0||b<0||a>=W||b>=H||k in prev||!open.has(ek(key(x,y),k))) continue; prev[k]=key(x,y); q.push([a,b]); } }
    const path=[]; for(let k=key(W-1,H-1); k; k=prev[k]) path.unshift(k.split(",").map(Number));
    if(path.length>=MZ_STEPS+5) return {open, path, ek, key}; }
  return null; }
function mzQ(){ if(!mz.pool.length){ const ok=unlockedNow(); mz.pool=shuffle(DATA.filter(d=>d.id<5000 && d.t!=="Exam skills" && taught(d.t) && ok(d) && !heldItem(d.t, d.q+" "+d.a) && d.q.length<=160)); }
  mz.d=mz.pool.shift(); mz.cur=mcFor(mz.d); }
function mzStart(){ anPlay("maze"); clearInterval(arc.timer); clearInterval(mz.timer); arc.phase="maze"; arc.mode="maze";
  const g=mzGen(); if(!g){ arc.phase="menu"; renderArcade(); return; }
  Object.assign(mz, {maze:g, path:g.path, at:0, cell:0, wrong:0, right:0, t0:Date.now(), log:[], xp:0, locked:false, moving:false, pool:[]});
  mz.stops=Array.from({length:MZ_STEPS}, (_,j)=>Math.round((j+1)*(g.path.length-1)/MZ_STEPS));
  resetCombo(); mzQ(); mzRender(); mz.timer=setInterval(mzTick, 250); arcToTop(); }
const mzPos = (x,y) => [((4+(x+.5)*40)/(MZ_W*40+8)*100).toFixed(2)+"%", ((4+(y+.5)*40)/(MZ_H*40+8)*100).toFixed(2)+"%"];
const mzSecs = () => Math.floor((Date.now()-mz.t0)/1000) + mz.wrong*MZ_PEN;
const mzClock = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
function mzTick(){ const e=$("#mzTime"); if(!e || arc.phase!=="maze"){ clearInterval(mz.timer); return; } e.textContent=mzClock(mzSecs()); }
function mzBoard(){ const {open, ek, key}=mz.maze, W=MZ_W, H=MZ_H, C=40, P=4;
  let walls=""; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const k=key(x,y), X=P+x*C, Y=P+y*C;
    if(x<W-1 && !open.has(ek(k,key(x+1,y)))) walls+=`M${X+C} ${Y}v${C}`; if(y<H-1 && !open.has(ek(k,key(x,y+1)))) walls+=`M${X} ${Y+C}h${C}`; }
  const trail=mz.path.slice(0, mz.cell+1).map(([x,y])=>`${P+x*C+C/2} ${P+y*C+C/2}`).join(" L");
  const dots=mz.stops.slice(mz.at).map(i=>{ const [x,y]=mz.path[i]; return `<circle cx="${P+x*C+C/2}" cy="${P+y*C+C/2}" r="4" class="mz-stop"/>`; }).join("");
  const [cx,cy]=mz.path[mz.cell], [ex,ey]=mz.path[mz.path.length-1];
  return `<div class="mz-board"><svg viewBox="0 0 ${W*C+P*2} ${H*C+P*2}" aria-hidden="true"><rect x="${P}" y="${P}" width="${W*C}" height="${H*C}" rx="6" class="mz-floor"/>
      ${trail?`<path d="M${trail}" class="mz-trail"/>`:""}${dots}<path d="${walls}" class="mz-wall"/><rect x="${P}" y="${P}" width="${W*C}" height="${H*C}" rx="6" class="mz-edge"/></svg>
    <span class="mz-cheese" style="left:${mzPos(ex,ey)[0]};top:${mzPos(ex,ey)[1]}">🧀</span>
    <span class="mz-rat" id="mzRat" style="left:${mzPos(cx,cy)[0]};top:${mzPos(cx,cy)[1]}">${petSVG(petStage(),"happy",34,petKind())}</span></div>`; }
function mzRender(){ if(arc.phase!=="maze") return;
  const d=mz.d, t=TMAP[d.t]||TMAP.Memory;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">${sqArt("maze",30)} Squeaks' Maze</span><span class="spacer"></span><span>⏱️</span><span class="big" id="mzTime">${mzClock(mzSecs())}</span><span class="big">${mz.at}/${MZ_STEPS}</span></div><div class="progressline"><i style="width:${mz.at/MZ_STEPS*100}%"></i></div>
    ${mzBoard()}
    <div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">· a wrong answer is a dead end (+${MZ_PEN}s)</span></div><div class="q">${esc(d.q)}</div>
      <div class="opts">${mz.cur.opts.map((o,i)=>`<button class="opt" data-mz="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div><div id="mzFb"></div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  document.querySelectorAll("[data-mz]").forEach(b=>b.onclick=()=>mzPick(+b.dataset.mz, b));
  $("#arcQuit").onclick=()=>mzFinish(true); }
function mzPlace(cell){ const r=$("#mzRat"); if(!r) return; const [l,t]=mzPos(cell[0],cell[1]); r.style.left=l; r.style.top=t; }
function mzPick(i, btn){ if(mz.locked || arc.phase!=="maze") return; mz.locked=true;
  const d=mz.d, ok=i===mz.cur.correct, btns=[...document.querySelectorAll("[data-mz]")];
  btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===mz.cur.correct?"right":j===i?"wrong":"dim"); });
  trackMistake(d.id, ok, mz.cur.opts&&mz.cur.opts[i]); mz.xp+=answer({ok, el:btn, mode:"arcade", topic:d.t}); if(!ok && status(d.id)!=="k") mark(d.id,"l");
  mz.log.push({item:d, ok});
  const rat=$("#mzRat");
  if(ok){ mz.right++; const to=mz.stops[mz.at]; mz.at++; sfx("ok");
    const step=()=>{ if(arc.phase!=="maze") return; if(mz.cell>=to){ if(mz.at>=MZ_STEPS){ mzFinish(false); return; } setTimeout(()=>{ mz.locked=false; mzQ(); mzRender(); }, 250); return; }
      mz.cell++; mzPlace(mz.path[mz.cell]); setTimeout(step, reduced()?20:170); };
    setTimeout(step, 300); return; }
  // a dead end: Squeaks pops into a side passage (if there is one), bumps the wall and comes back
  mz.wrong++; sfx("no"); const tm=$("#mzTime"); if(tm){ tm.textContent=mzClock(mzSecs()); floater("+"+MZ_PEN+"s", tm, "meh"); }
  const {open, ek, key}=mz.maze, [x,y]=mz.path[mz.cell], onPath=new Set(mz.path.map(p=>key(...p)));
  const side=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).find(([a,b])=>open.has(ek(key(x,y),key(a,b))) && !onPath.has(key(a,b)));
  if(rat){ if(side && !reduced()){ mzPlace([x+(side[0]-x)*.6, y+(side[1]-y)*.6]); setTimeout(()=>{ rat.classList.add("bump"); setTimeout(()=>{ rat.classList.remove("bump"); mzPlace([x,y]); }, 450); }, 260); } else { rat.classList.add("bump"); setTimeout(()=>rat.classList.remove("bump"), 450); }
    rat.insertAdjacentHTML("beforeend", '<i class="mz-say">🚧 Dead end!</i>'); setTimeout(()=>{ const s=rat.querySelector(".mz-say"); if(s) s.remove(); }, 1400); }
  const full=BY_ID[d.id]; $("#mzFb").innerHTML = full ? mcExplainHTML(full, mz.cur.opts[i]) : `<div class="why"><b>✓ Answer:</b> ${esc(mz.cur.opts[mz.cur.correct])}</div>`;
  $("#mzFb").insertAdjacentHTML("beforeend", `<div class="card-actions" style="margin-top:8px"><button class="btn" id="mzNext">Try another path →</button></div>`);
  $("#mzNext").onclick=()=>{ mz.locked=false; mzQ(); mzRender(); }; $("#mzNext").focus({preventScroll:true}); }
function mzFinish(quit){ if(arc.phase!=="maze") return; clearInterval(mz.timer); arc.phase="mazedone";
  const secs=mzSecs(), won=!quit && mz.at>=MZ_STEPS, best=won && (!G.st.mazeBest || secs<G.st.mazeBest);
  track("game_finish", `maze: ${won?mzClock(secs):"ended early at "+mz.at+"/"+MZ_STEPS}, ${mz.wrong} dead ends`);
  if(best) G.st.mazeBest=secs;
  const bonus=won ? (20+(mz.wrong?0:10))*gotdMult() : 0; if(bonus){ mz.xp+=bonus; addXP(bonus,false); }
  if(won){ confetti(best?220:120); sfx(best?"lvl":"badge"); }
  checkBadges(); save();
  const missed=mz.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best?'<div class="newbest">🏆 NEW FASTEST TIME</div>':""}
    ${won?`<div class="mz-win">${petSVG(petStage(),"happy",90,petKind())}<span>🧀</span></div><h3>${esc(petShort())} reached the cheese!</h3>`:`<h3>🧀 Squeaks' Maze</h3>`}
    <p class="score">${won?mzClock(secs):`${mz.at}/${MZ_STEPS}`}</p><p class="muted">${won?`${mz.wrong} dead end${mz.wrong===1?"":"s"}${mz.wrong?` (+${mz.wrong*MZ_PEN}s)`:" · perfect run!"} · `:""}+${mz.xp} XP${won?` · reward: cheese, of course (operant conditioning! 🧀)`:""}</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">🐀 Squeaks Arcade</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.item.q)}</b><div class="ans">${esc(x.item.a)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>startArc("maze"); $("#arcMenu").onclick=sqMenu; }
document.addEventListener("keydown",e=>{
  if(typeof tab==="undefined" || tab!=="arcade" || arc.phase!=="maze" || e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  const oi=optKey(e.key); if(oi>=0){ const b=document.querySelector(`[data-mz="${oi}"]:not(:disabled)`); if(b){ e.preventDefault(); b.click(); } }
  else if(e.key==="Enter"){ const n=$("#mzNext"); if(n){ e.preventDefault(); n.click(); } } });

/* ================= SQUEAKS ARCADE: eight games starring Squeaks, behind one button ================= */
const SQ_GAMES = ["maze","post","cafe","askno","catch","dash","snack","launch","golf","heist","sleep","hide"];
const SQ_BEST = {golf:"golfBest", dash:"dashBest", gaunt:"gauntBest", launch:"launchBest", snack:"snackBest", post:"postBest", cafe:"cafeBest", askno:"askBest", catch:"catchBest", heist:"heistBest", hide:"hideBest"};
const sq = {kind:null, pool:[], d:null, cur:null, log:[], xp:0, score:0, locked:false, timer:null, raf:0};
// the arcade Squeaks is always drawn grown-up enough to see clearly, even for a brand-new pet
const sqPet = (mood, px) => petSVG(Math.min(petStagesFor().length-1, Math.max(petStage(), 4)), mood, px, petKind());
// drawn pictures of Squeaks doing each game (the same artwork as the A-level site). Each scene is 100 x 75 units
function sqCheese(x,y,sc,rot){ return `<g transform="translate(${x} ${y}) rotate(${rot||0}) scale(${sc||1})"><path d="M0 12L20 2L23 12Z" fill="#FFD54F" stroke="#E0A100" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 12H23V17H0Z" fill="#FFC107" stroke="#E0A100" stroke-width="1.2" stroke-linejoin="round"/><circle cx="9" cy="14.5" r="1.4" fill="#E0A100"/><circle cx="16" cy="9" r="1.6" fill="#F2B705"/><circle cx="18" cy="14.5" r="1.1" fill="#E0A100"/></g>`; }
const SQ_ART={
  golf:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#7CC655"/><path d="M8 50Q50 38 92 46" stroke="#9BDB72" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="46" rx="4.5" ry="2" fill="#2E3B1F"/><path d="M82 46V20" stroke="#5D4037" stroke-width="1.6"/><path d="M82 20l12 4-12 4z" fill="#E53935"/>`, pet:[14,14,-4,"happy"], front:`<circle cx="44" cy="52" r="3" fill="#fff" stroke="#B0BEC5" stroke-width=".8"/>`},
  maze:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#F3E5C8"/><g stroke="#8D6E63" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M5 5H95V70H5Z"/><path d="M30 5V36"/><path d="M52 70V32H72"/><path d="M72 5V18"/><path d="M95 48H80"/></g>`, pet:[50,0,-6], front:sqCheese(74,24,.8,0)},
  catch:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#DDEFF8"/>`, pet:[66,17,-6], front:`<g class="sq-fall">${sqCheese(36,4,.85,-16)}<path d="M40 0v-6M47 -1v-5M54 -2v-5" stroke="#90A4AE" stroke-width="1.6" stroke-linecap="round" transform="translate(0 5)"/></g>${sqCheese(70,14,.6,14)}`},
  snack:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#FFF3C4"/><path d="M3 60H97" stroke="#F2D27A" stroke-width="3"/>`, pet:[58,2,-6,"ecstatic"], front:`${sqCheese(66,44,.9,-12)}<g class="sq-fall">${sqCheese(70,14,.7,24)}</g><path d="M64 26l-6 3M66 32l-7 1" stroke="#E0A100" stroke-width="1.6" stroke-linecap="round"/>`},
  dash:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#D9F0FF"/><ellipse cx="22" cy="18" rx="10" ry="4" fill="#fff"/><ellipse cx="60" cy="10" rx="8" ry="3" fill="#fff"/>${[["#C62828",4],["#1565C0",14],["#2E7D32",24],["#F9A825",34],["#6A1B9A",52],["#EF6C00",62]].map(([c,y])=>`<rect x="76" y="${y}" width="16" height="9" rx="1.5" fill="${c}"/>`).join("")}<path d="M30 44V26M36 44V22M42 44V27" stroke="#78909C" stroke-width=".6"/><circle cx="30" cy="22" r="5.5" fill="#EF5350"/><circle cx="37" cy="18" r="6" fill="#42A5F5"/><circle cx="43" cy="23" r="5.5" fill="#FFCA28"/>`, pet:[40,16,18,"ecstatic"], front:``},
  launch:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#1C2258"/><circle cx="80" cy="18" r="11" fill="#FFF3C4"/><circle cx="76" cy="15" r="2.4" fill="#F2D27A"/><circle cx="84" cy="22" r="1.8" fill="#F2D27A"/><g fill="#fff"><circle cx="14" cy="12" r="1"/><circle cx="40" cy="8" r=".8"/><circle cx="58" cy="20" r="1"/><circle cx="24" cy="30" r=".7"/><circle cx="90" cy="44" r=".8"/></g><path d="M8 72L30 50" stroke="#FFD54F" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M14 72L34 54" stroke="#FF8A65" stroke-width="3" stroke-linecap="round" opacity=".7"/>`, pet:[50,22,26,"ecstatic"], front:`<g transform="rotate(-28 40 62)"><rect x="24" y="56" width="40" height="14" rx="6" fill="#FFD54F" stroke="#E0A100" stroke-width="1.6"/><circle cx="36" cy="62" r="2" fill="#F2B705"/><circle cx="50" cy="65" r="1.6" fill="#E0A100"/></g>`},
  heist:{back:`<circle cx="25" cy="38" r="22" fill="#90A4AE" stroke="#546E7A" stroke-width="4"/><circle cx="25" cy="38" r="11" fill="#CFD8DC" stroke="#607D8B" stroke-width="2"/><g stroke="#455A64" stroke-width="2.4" stroke-linecap="round"><path d="M25 27V20M25 49V56M14 38H7M36 38H43"/></g><circle cx="25" cy="38" r="3" fill="#455A64"/>`, pet:[60,42,-6], front:sqCheese(40,53,.7,-6)},
  post:{back:`<rect x="72" y="16" width="22" height="56" rx="9" fill="#E53935"/><rect x="70" y="12" width="26" height="9" rx="4" fill="#C62828"/><rect x="76" y="30" width="14" height="3" rx="1.5" fill="#4E1414"/><rect x="77" y="40" width="12" height="7" rx="1" fill="#FFCDD2"/>`, pet:[62,-2,-6], front:`<g transform="translate(46 46) rotate(-10)"><rect width="30" height="20" rx="2" fill="#FFFFFF" stroke="#90A4AE" stroke-width="1.4"/><path d="M1 1L15 12L29 1" fill="none" stroke="#90A4AE" stroke-width="1.4"/><circle cx="15" cy="12" r="3" fill="#E53935"/></g>`},
  cafe:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#FBE9E7"/><path d="M3 12H97" stroke="#FFCCBC" stroke-width="5"/>`, pet:[64,14,14], front:`<rect x="0" y="52" width="100" height="23" rx="3" fill="#8D6E63"/><rect x="0" y="50" width="100" height="5" rx="2" fill="#A1887F"/><ellipse cx="78" cy="50" rx="11" ry="2.4" fill="#ECEFF1" stroke="#B0BEC5"/><path d="M70 38H86L84 49H72Z" fill="#FFFFFF" stroke="#B0BEC5" stroke-width="1.2"/><path d="M86 41a4 4 0 0 1 0 6" fill="none" stroke="#B0BEC5" stroke-width="1.6"/><path d="M75 34c-2-3 2-4 0-7M81 34c-2-3 2-4 0-7" fill="none" stroke="#BCAAA4" stroke-width="1.4" stroke-linecap="round"/>`},
  askno:{back:`<rect x="3" y="5" width="52" height="40" rx="3" fill="#2E5E4E" stroke="#8D6E63" stroke-width="3"/><g stroke="#E8F5E9" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".9"><path d="M10 14H34M10 21H28M10 28H38"/><path d="M38 38l4 4 8-10"/></g><path d="M8 45H50" stroke="#8D6E63" stroke-width="3"/>`, pet:[58,44,-6], front:`<path d="M58 46L42 26" stroke="#795548" stroke-width="2.2" stroke-linecap="round"/>`},
  sleep:{back:`<rect x="3" y="3" width="94" height="69" rx="8" fill="#283593"/><rect x="72" y="8" width="20" height="16" rx="2" fill="#1A237E" stroke="#FFE082" stroke-width="1.5"/><path d="M84 11a4.5 4.5 0 1 0 3 7.5a3.5 3.5 0 1 1-3-7.5Z" fill="#FFF59D"/><circle cx="76" cy="12" r=".8" fill="#fff"/><rect x="6" y="20" width="62" height="44" rx="7" fill="#8D6E63"/><rect x="10" y="24" width="54" height="6" rx="3" fill="#A1887F"/><ellipse cx="36" cy="36" rx="20" ry="7" fill="#ECEFF1"/><rect x="74" y="50" width="20" height="22" rx="1" fill="#6D4C41"/><rect x="72" y="47" width="24" height="4" rx="1.5" fill="#8D6E63"/><rect x="78" y="37" width="11" height="10" rx="2" fill="#EF5350"/><path d="M89 39.5a3 3 0 0 1 0 5" fill="none" stroke="#EF5350" stroke-width="1.6"/><ellipse cx="83.5" cy="37.6" rx="5" ry="1.3" fill="#5D4037"/><circle cx="81.5" cy="37.2" r=".9" fill="#FFFFFF"/><circle cx="85" cy="37.4" r=".8" fill="#FFFFFF"/><path d="M81 34c-1.5-2.5 1.5-3.5 0-6M86 34c-1.5-2.5 1.5-3.5 0-6" fill="none" stroke="#C5CAE9" stroke-width="1.2" stroke-linecap="round" class="sq-steam"/>`, pet:[56,14,22], front:`<path d="M4 52Q36 45 70 52V69H4Z" fill="#7E57C2"/><path d="M4 52Q36 45 70 52" fill="none" stroke="#B39DDB" stroke-width="2.4"/><path d="M12 60Q36 56 62 60" fill="none" stroke="#9575CD" stroke-width="1.4"/><rect x="3" y="67" width="69" height="5" rx="2" fill="#5D4037"/><g transform="translate(22 40)"><path d="M-1 4L13 0L27 4L27 15L13 12L-1 15Z" fill="#C62828"/><path d="M0 4L13 1V12L0 14.5Z" fill="#FFFDF5" stroke="#CFD8DC" stroke-width=".6"/><path d="M26 4L13 1V12L26 14.5Z" fill="#FFFDF5" stroke="#CFD8DC" stroke-width=".6"/><path d="M3 6.5L10 4.8M3 9L10 7.3M16 4.8L23 6.5M16 7.3L23 9" stroke="#90A4AE" stroke-width=".7"/></g>`},
};
function hsPeek(px){ return `<span class="hs-peek" style="--s:${px}px" aria-hidden="true">${sqPet("happy",px)}<svg class="hs-box" viewBox="0 0 100 52"><path d="M4 10h92v40H4z" fill="#C8955B"/><path d="M4 10l-4-9h44l6 9z" fill="#B07C43"/><path d="M96 10l4-9H56l-6 9z" fill="#B07C43"/><path d="M4 10h92v6H4z" fill="#A06E38" opacity=".55"/><path d="M38 26h24v10H38z" fill="#E8C690" opacity=".8"/></svg></span>`; }
function sqArt(k, px){ if(k==="hide") return hsPeek(px); const a=SQ_ART[k==="arcade"?"maze":k]; if(!a) return esc((MODES[k]||{}).icon||"");
  const [w0,l0,b,mood]=a.pet, st=petStage(), k2=1/(.62+st*.076), w=w0*k2, l=l0+w0/2-w/2; /* same size whatever the growth stage */
  return `<span class="sq-art" style="--s:${px}px" aria-hidden="true"><svg viewBox="0 0 100 75">${a.back}</svg><span class="sq-artpet" style="width:${w.toFixed(1)}%;left:${l.toFixed(1)}%;bottom:${b}%">${petSVG(st,mood||"happy",px,petKind())}</span><svg viewBox="0 0 100 75" class="sq-artfront">${a.front}</svg></span>`; }
const sqHideArt = px => hsPeek(px);
SQ_GAMES.forEach(k=>{ MODES[k].art = px=>sqArt(k, px); });
function sqMenu(){ sqStop(); clearInterval(mz.timer); arc.phase="menu"; const o=arcOpen(); o.sq=true; try{ localStorage.setItem("fount-arc-open", JSON.stringify(o)); }catch(e){}
  renderArcade(); const g=document.querySelector('#arcArea [data-grp="sq"]'); if(g){ g.open=true; g.scrollIntoView({block:"start", behavior:"smooth"}); } else arcToTop(); }
function sqStop(){ clearInterval(sq.timer); cancelAnimationFrame(sq.raf); sq.timer=null; sq.raf=0; }
function sqBegin(kind){ anPlay(kind); clearInterval(arc.timer); sqStop(); arc.phase="sq"; arc.mode=kind;
  Object.assign(sq, {kind, pool:[], d:null, cur:null, log:[], xp:0, score:0, locked:false}); resetCombo(); }
function sqCards(){ const ok=unlockedNow(); return DATA.filter(d=>d.id<5000 && d.t!=="Exam skills" && taught(d.t) && ok(d) && !heldItem(d.t, d.q+" "+d.a) && d.q.length<=160); }
// calm games put the cards you're still learning first
function sqNextQ(calm, fit){ for(let n=0; n<30; n++){
    if(!sq.pool.length){ const c=shuffle(sqCards()); if(calm){ const o=d=>status(d.id)==="l"?0:status(d.id)===""?1:2; c.sort((a,b)=>o(a)-o(b)); } sq.pool=c; if(!c.length) break; }
    sq.d=sq.pool.shift(); sq.cur=mcFor(sq.d); if(!fit || fit(sq.d, sq.cur)) return sq.d; }
  return sq.d; }
function sqMark(d, ok, el){ trackMistake(d.id, ok); sq.xp+=answer({ok, el, mode:"arcade", topic:d.t}); if(!ok && status(d.id)!=="k") mark(d.id,"l"); sq.log.push({item:d, ok}); }
const sqOptsHTML = opts => `<div class="opts">${opts.map((o,i)=>`<button class="opt" data-sq="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
function sqQHTML(tag){ const d=sq.d, t=TMAP[d.t]||TMAP.Memory; return `<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)}${tag?` <span class="muted">${tag}</span>`:""}</div>${scHTML(d)}<div class="q ${d.sc?"has-sc":""}">${esc(d.q)}</div>${sqOptsHTML(sq.cur.opts)}<div id="sqFb" aria-live="polite"></div></div>`; }
function sqPaint(i){ document.querySelectorAll("[data-sq]").forEach((b,j)=>{ b.disabled=true; b.classList.add(j===sq.cur.correct?"right":j===i?"wrong":"dim"); }); }
function sqWire(fn){ document.querySelectorAll("[data-sq]").forEach(b=>b.onclick=()=>fn(+b.dataset.sq, b)); const q=$("#arcQuit"); if(q) q.onclick=()=>sqFinish(true); }
function sqNextBtn(label, go, html){ const fb=$("#sqFb"); if(!fb) return; fb.innerHTML=(html||"")+`<div class="card-actions" style="margin-top:8px"><button class="btn" id="sqNext">${label}</button></div>`; $("#sqNext").onclick=go; $("#sqNext").focus({preventScroll:true}); }
const sqWhy = i => { const full=BY_ID[sq.d.id]; return full ? mcExplainHTML(full, sq.cur.opts[i]) : ""; };
const sqQuit = `<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
function sqTop(right, prog){ const m=MODES[sq.kind]; return `<div class="arc-top"><span class="big">${m.art?m.art(30):m.icon} ${m.name}</span><span class="spacer"></span>${right}</div>${prog==null?"":`<div class="progressline"><i style="width:${prog*100}%"></i></div>`}`; }
function sqFinish(quit, o={}){ if(arc.phase!=="sq") return; sqStop(); arc.phase="sqdone";
  const k=sq.kind, m=MODES[k], key=SQ_BEST[k], val=o.best!=null ? o.best : sq.score;
  const best = !!key && val>0 && val>(G.st[key]||0); if(best) G.st[key]=val;
  if(k==="sleep" && !quit) G.st.sleepDone=(G.st.sleepDone||0)+1;
  track("game_finish", `${k}: ${o.score!=null?o.score:sq.score}${quit?" (ended early)":""}`);
  const bonus = !quit && sq.score>0 ? 10*gotdMult() : 0; if(bonus){ sq.xp+=bonus; addXP(bonus,false); }
  if(best){ confetti(150); sfx("lvl"); } else if(!quit && o.win){ confetti(90); sfx("badge"); }
  checkBadges(); save();
  const missed=sq.log.filter(x=>!x.ok && x.item);
  $("#arcArea").innerHTML=`<div class="empty">${best?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}${o.art||""}<h3>${o.title||`${m.art?m.art(34):m.icon} ${m.name} over`}</h3>
    <p class="score">${o.score!=null?o.score:sq.score}</p><p class="muted">${o.sub?o.sub+" · ":""}+${sq.xp} XP</p>${o.extra||""}
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">🐀 Squeaks Arcade</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.slice(0,20).map(x=>`<li class="no"><b>${esc(x.item.q)}</b><div class="ans">${esc(x.item.a)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>startArc(k); $("#arcMenu").onclick=m.sq?sqMenu:()=>{ arc.phase="menu"; renderArcade(); arcToTop(); };
  if(!m.sq) $("#arcMenu").textContent="Arcade menu"; }

/* ---------- 📮 Squeaks' Postbag: which idea explains each letter? ---------- */
// [topic, sender, name, letter, the idea that explains it, three wrong ideas, Squeaks' reply]
const POST = [
  ["Memory","🦉","Olive the Owl","I read a list of 15 worms to collect. I remembered the first few and the last few, but the ones in the middle vanished! Why?","The serial position effect (primacy and recency)",["Retroactive interference","Context-dependent forgetting","Reconstructive memory"],"The first worms were rehearsed into long-term memory (primacy) and the last ones were still in short-term memory (recency). The middle ones got neither, just like in Murdock's study."],
  ["Memory","🐿️","Hazel the Squirrel","I learned where I'd buried my nuts in the woods, but in the park I couldn't remember a thing. Back in the woods it all came flooding back!","Context-dependent forgetting",["Proactive interference","The primacy effect","Retroactive interference"],"The woods were where you learned it, so they acted as a cue for recall. Godden and Baddeley found the same thing with divers on land and underwater."],
  ["Memory","🦊","Fennel the Fox","I learned a new route to the farm last week. Now when I try to take my old route to the river, the new one keeps getting in the way!","Retroactive interference",["Proactive interference","Context-dependent forgetting","The recency effect"],"New learning is disrupting an older memory. That's retroactive interference: it works backwards in time."],
  ["Memory","🐢","Tilly the Tortoise","I moved to a new burrow this year, but I keep walking to my old one! The old way home pops into my head instead of the new one.","Proactive interference",["Retroactive interference","The recency effect","Context-dependent forgetting"],"Old learning is getting in the way of new learning. That's proactive interference: it works forwards in time."],
  ["Memory","🦡","Barney the Badger","My cousin told me a strange story about a canoe trip and some ghosts. When I retold it, the canoes had turned into boats and I'd left out the odd bits!","Reconstructive memory (schemas)",["The multi-store model","Proactive interference","The primacy effect"],"You rebuilt the story to fit your own schemas, just like Bartlett's students did with The War of the Ghosts."],
  ["Memory","🐝","Bea the Bee","I can remember about 7 flowers in a row, but if you show me 12 I get them all muddled. Help!","The limited capacity of short-term memory",["Context-dependent forgetting","The unlimited capacity of long-term memory","Reconstructive memory"],"Short-term memory holds about 7 ± 2 items (Miller). Try chunking the flowers into groups of three!"],
  ["Memory","🐇","Rosie the Rabbit","I remember my fifth birthday party: the carrot cake, the rain, and how happy I felt. What kind of memory is that?","Episodic memory",["Semantic memory","Procedural memory","Sensory memory"],"It's a personal event with a time, a place and feelings, so it's an episodic memory."],
  ["Memory","🦆","Duncan the Duck","I can swim without thinking about it, but I can't explain to anyone how I do it!","Procedural memory",["Episodic memory","Semantic memory","Short-term memory"],"Skills you do automatically, without putting them into words, are procedural memories."],
  ["Perception","🐘","Ellie the Elephant","My friend walked far across the plain and looked tiny, but I knew he hadn't shrunk. How did I know?","Size constancy",["Height in the visual field","Perceptual set","Occlusion"],"Your brain keeps his size the same even though his image on your eye got smaller. That's size constancy."],
  ["Perception","🦒","Gerry the Giraffe","A tree was blocking part of a zebra, so I knew the zebra was further away than the tree. Which cue did I use?","Occlusion",["Texture gradient","Linear perspective","Retinal disparity"],"When one object covers part of another, the covered one is further away. Occlusion is a monocular depth cue."],
  ["Perception","🐌","Sid the Snail","The edges of the garden path seem to meet in the distance, even though the path is the same width all the way. Why?","Linear perspective",["Occlusion","Convergence","Size constancy"],"Parallel lines seem to meet as they get further away. Linear perspective is a monocular depth cue."],
  ["Perception","🐻","Bruno the Bear","I was so hungry that a round brown rock looked just like a pot of honey! Why did I see food?","Perceptual set (motivation)",["Size constancy","Retinal disparity","Linear perspective"],"Hunger made you more ready to see food. Gilchrist and Nesberg found hungry people rated pictures of food as brighter."],
  ["Perception","🐸","Freddie the Frog","When a fly buzzes right up to my nose, my eyes turn inwards and I go cross-eyed! What's that called?","Convergence",["Linear perspective","Texture gradient","Occlusion"],"Your eyes turn in to look at something close, and your brain uses how far they turn to judge distance. Convergence is a binocular cue."],
  ["Perception","🦘","Kip the Kangaroo","A baby joey I know wouldn't hop onto a glass floor over a big drop, even though it had never fallen. What does this suggest?","Depth perception may be innate",["All perception is learned","Perceptual set","Size constancy"],"Like the babies on Gibson and Walk's visual cliff, it seems to perceive depth without having to learn it. That supports Gibson's direct theory."],
  ["Development","🐹","Hattie the Hamster","My little brother thinks he gets more water when I pour it into his tall, thin bottle. It's the same amount!","He can't conserve yet",["He hasn't got object permanence","He has a growth mindset","He is in the formal operational stage"],"In Piaget's preoperational stage, children focus on how things look (taller) rather than how much there is."],
  ["Development","🐶","Pip the Puppy","When I hide my ball under a blanket, my baby sister stops looking for it, as if it's gone forever!","She hasn't developed object permanence yet",["She can't conserve yet","She is egocentric","She has a fixed mindset"],"In Piaget's sensorimotor stage, babies don't yet understand that things still exist when they can't see them."],
  ["Development","🐱","Coco the Cat","My kitten nephew holds up his drawing facing himself and asks if I like it. I can only see the back!","Egocentrism",["Object permanence","Conservation","Self-efficacy"],"Young children in the preoperational stage find it hard to see things from someone else's point of view."],
  ["Development","🐼","Pan the Panda","I failed my bamboo-climbing test, so I said 'I'm just not a climber' and gave up. My friend says I should think about it differently.","A fixed mindset",["A growth mindset","Object permanence","Egocentrism"],"Dweck would call that a fixed mindset. Try 'I can't climb it… yet!' Effort and practice help you improve."],
  ["Development","🦔","Spike the Hedgehog","I read my notes five times, but in the test I couldn't remember any of it. What should I do instead?","Retrieval practice: test yourself",["Read the notes a sixth time","Find your learning style","Highlight more of the notes"],"Willingham says recalling from memory beats re-reading. Close your notes and see what you can write down, then check!"],
  ["Language, thought & communication","🐧","Percy the Penguin","In penguin language we have different words for light blue and dark blue sea, and I spot the difference faster than my seagull friend, who only has one word.","The Sapir-Whorf hypothesis (weak version)",["Piaget's theory: thought comes first","The waggle dance","Personal space"],"The words your language has may make you quicker to notice differences. That fits the weak version of Sapir-Whorf."],
  ["Language, thought & communication","🐒","Milo the Monkey","My baby cousin could sort bananas into big and small before she knew the words 'big' and 'small'.","Piaget's theory: thought comes before language",["The Sapir-Whorf hypothesis","A social releaser","Agency theory"],"She had the idea before she had the words, which is what Piaget said: language follows thought."],
  ["Language, thought & communication","🐝","Buzz the Bee","I found loads of flowers a long way from the hive. How do I tell my sisters where they are?","The waggle dance",["The round dance","Eye contact","Personal space"],"For food further away, bees do the waggle dance: the central run shows the direction and the speed shows the distance (von Frisch)."],
  ["Language, thought & communication","🐄","Daisy the Cow","A cow I'd only just met came and stood right next to me in the field and I felt really uncomfortable. Why?","Personal space",["Eye contact","Conservation","Social loafing"],"We keep a bigger personal space with strangers than with friends, so a stranger standing close feels uncomfortable."],
  ["Social influence","🐑","Wooly the Sheep","Everyone in my flock said the gate was open. I could see it was shut, but I said 'open' too. Why?","Conformity",["Obedience","Social loafing","Deindividuation"],"Like Asch's participants, you went along with the group even though you could see they were wrong."],
  ["Social influence","🐜","Annie the Ant","When 20 of us pull a leaf together, I don't pull as hard as when I'm on my own. Nobody would notice, would they?","Social loafing",["Conformity","Obedience","Deindividuation"],"Latané found people shouted less loudly per person in bigger groups. When your effort can't be seen, you put in less."],
  ["Social influence","🐦","Robin","A hedgehog fell over in the busy market and nobody helped, because everyone thought someone else would.","Diffusion of responsibility",["Social loafing","Conformity","Agency theory"],"The more people there are, the less responsible each one feels. That's why bystanders often don't help."],
  ["Social influence","🦝","Rocky the Raccoon","When I wear a mask and go out with my gang, I do naughty things I'd never do on my own!","Deindividuation",["Conformity","Social loafing","The autonomous state"],"Being anonymous in a group makes people lose their sense of who they are, so they do things they normally wouldn't."],
  ["Social influence","🐕","Rex the Dog","When the farmer tells me to round up the sheep, I do it, and if one gets scared I don't feel it's my fault. It was his decision!","The agentic state",["The autonomous state","Conformity","Social loafing"],"In Milgram's agency theory, you act for an authority figure, so you feel less responsible for what happens."],
  ["Brain & neuropsychology","🐭","Mabel the Mouse","When the cat appeared, my heart raced, I breathed faster and I ran like lightning! What happened?","The fight or flight response",["The James-Lange theory","Hebb's theory of learning","Localisation of function"],"Your sympathetic nervous system kicked in and adrenaline got your body ready to escape."],
  ["Brain & neuropsychology","🐬","Dot the Dolphin","The more I practise my flips, the easier they get. What's happening in my brain?","Hebb's theory: practice strengthens connections",["The fight or flight response","The James-Lange theory","Localisation of function"],"Practice strengthens the connections between neurons that fire together (an engram), so the skill gets easier."],
  ["Brain & neuropsychology","🦌","Dora the Deer","I noticed my legs were shaking, and that's when I realised I was scared. Which theory says the body reacts first?","The James-Lange theory of emotion",["The fight or flight response","Hebb's theory of learning","Agency theory"],"James-Lange says we feel the emotion after we notice the body's response: 'I'm shaking, so I must be afraid.'"],
  ["Brain & neuropsychology","🦜","Polly the Parrot","After bumping my head, I understand everything you say, but getting words out is slow and hard. Which area might be damaged?","Broca's area",["Wernicke's area","The visual area","The auditory area"],"Broca's area, in the left frontal lobe, is for producing speech. Understanding is fine, like Broca's patient Tan."],
  ["Psychological problems","🐨","Kiki the Koala","I keep thinking 'everything always goes wrong for me'. My therapist helps me challenge these thoughts and test them out. What therapy is it?","CBT",["SSRIs","Aversion therapy","A self-management programme"],"CBT helps you challenge and change negative thoughts, and then behave differently too."],
  ["Psychological problems","🐺","Wolfie","Everyone in my pack started nibbling sugar cubes, so I did too, and now I can't stop!","Peer influence",["Genetics","Low serotonin","Negative schemas"],"Seeing your friends do it, and wanting to fit in, made you start. That's peer influence."],
  ["Psychological problems","🐔","Henrietta the Hen","To stop my sugar habit, the vet gave me something that makes me feel sick when I eat sugar. Now I link sugar with feeling ill.","Aversion therapy",["CBT","SSRIs","A self-management programme"],"Pairing the habit with something unpleasant is aversion therapy, based on classical conditioning."],
  ["RM","🦉","Otto the Owl","For my study, I asked whichever animals walked past my tree that morning. What kind of sample is that?","An opportunity sample",["A random sample","A stratified sample","A systematic sample"],"You used whoever was there at the time. Quick and easy, but probably not representative!"],
  ["RM","🐞","Lottie the Ladybird","I tested the same 10 beetles with music and then without it. By the second test they were better, just from practice!","Order effects (repeated measures)",["Participant variables (independent groups)","Social desirability bias","Observer bias"],"Using the same participants in both conditions can cause order effects. Counterbalancing helps!"],
];
function postStart(){ sqBegin("post");
  const ok=POST.filter(p=>taught(p[0]) && !heldItem(p[0], p[3]+" "+p[4]));
  sq.items=freshTake("post", ok, 6, p=>p[2]).map(p=>{ const opts=shuffle([p[4], ...p[5]]); return {p, opts, correct:opts.indexOf(p[4])}; }); sq.i=0;
  if(!sq.items.length){ sqMenu(); return; } postRender(); arcToTop(); }
function postRender(){ const n=sq.items.length; if(sq.i>=n){ sqFinish(false, {score:`${sq.score}/${n}`, best:sq.score, sub:"letters answered"}); return; }
  const it=sq.items[sq.i], p=it.p, t=TMAP[p[0]]; sq.cur=it; sq.locked=false;
  $("#arcArea").innerHTML=sqTop(`<span>Points</span><span class="big">${sq.score}</span><span class="big">${sq.i+1}/${n}</span>`, sq.i/n)+
    `<div class="pb-letter" style="--c:${t.c}"><span class="pb-stamp" aria-hidden="true">${p[1]}</span><div class="pb-to">Dear Professor Squeaks,</div><p>${esc(p[3])}</p><div class="pb-from">From ${esc(p[2])}</div></div>
    <div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">· which idea explains the letter?</span></div>${sqOptsHTML(it.opts)}<div id="sqFb" aria-live="polite"></div></div>`+sqQuit;
  sqWire(postPick); }
function postPick(i, btn){ if(sq.locked) return; sq.locked=true; const it=sq.items[sq.i], p=it.p, ok=i===it.correct;
  sqPaint(i); if(ok) sq.score++; sq.xp+=answer({ok, el:btn, mode:"arcade", topic:p[0]}); sq.log.push({item:{q:p[3], a:p[4]}, ok});
  sqNextBtn(sq.i+1>=sq.items.length?"See results":"Next letter 📮", ()=>{ sq.i++; postRender(); },
    `<div class="pb-reply"><span class="pb-rat">${sqPet("happy",46)}</span><div><b>${ok?"✓ Squeaks writes back:":`Not quite. It's <i>${esc(p[4])}</i>. Squeaks writes back:`}</b> ${esc(p[6])}</div></div>`); }

/* ---------- ☕ Squeaks' Café: plate up an evaluation ---------- */
// [topic, dish, what it evaluates, [strength, a limitation, a description], [limitation, a strength, a point about something else], [study, [wrong study, why], [wrong study, why]]]
const CAFE = [
  ["Memory","Multi-Store Melt","the multi-store model",
    ["Research support: Murdock's serial position study suggests STM and LTM are separate stores.","It's too simple: Clive Wearing shows there is more than one type of long-term memory.","Information moves from sensory memory to STM if we pay attention to it."],
    ["It's too simple: it has one LTM store, but Clive Wearing shows there are different types of LTM.","Murdock's study suggests STM and LTM are separate stores.","It can be applied to eyewitness testimony, showing memories may not be accurate."],
    ["Murdock: the serial position curve",["Bartlett: The War of the Ghosts","That supports reconstructive memory instead."],["Hughes: the policeman doll study","That's a Development study."]]],
  ["Memory","Reconstructive Ragù","reconstructive memory",
    ["It can be applied to eyewitness testimony, showing memories may not be accurate.","Bartlett used only 20 students from one university, so it may not generalise.","We fill the gaps in our memories using our schemas."],
    ["Bartlett's sample was only 20 Cambridge students, so the findings may not generalise.","It can be applied to eyewitness testimony, showing memories may not be accurate.","It's too simple: it says there is only one long-term memory store."],
    ["Bartlett: The War of the Ghosts",["Murdock: the serial position curve","That supports the multi-store model instead."],["Gibson and Walk: the visual cliff","That's a Perception study."]]],
  ["Perception","Constructivist Crumble","Gregory's constructivist theory",
    ["It explains visual illusions and cultural differences in perception.","It's based on artificial 2D illusions, so it may not explain everyday perception.","We use past experience to make hypotheses about what we see."],
    ["It's based on artificial 2D illusions, so it may not explain everyday perception.","It explains visual illusions and cultural differences in perception.","It can't explain visual illusions, so it is incomplete."],
    ["Hudson: seeing depth in pictures across cultures",["Gibson and Walk: the visual cliff","That suggests depth perception is innate, which supports Gibson instead."],["Murdock: the serial position curve","That's a Memory study."]]],
  ["Perception","Direct Dumplings","Gibson's direct theory",
    ["It explains how we perceive so quickly in real life.","It can't explain visual illusions or why culture affects perception.","We get the information we need directly from the light reaching our eyes."],
    ["It can't explain visual illusions or why culture affects perception.","It explains how we perceive so quickly in real life.","It's based on artificial 2D illusions, so it may not explain everyday perception."],
    ["Gibson and Walk: the visual cliff",["Hudson: seeing depth in pictures across cultures","That suggests perception is learned, which supports Gregory instead."],["Asch: the line study","That's a Social influence study."]]],
  ["Development","Piaget Pie","Piaget's stage theory",
    ["It has been applied to education, for example discovery learning.","Hughes and McGarrigle and Donaldson show children can do things earlier than he said.","Children in the preoperational stage are egocentric and can't conserve."],
    ["Hughes and McGarrigle and Donaldson show children can do things earlier than he said.","It has been applied to education, for example discovery learning.","Mindsets are measured by questionnaires, which may be affected by social desirability bias."],
    ["Piaget: the three mountains task",["Hughes: the policeman doll study","That challenges Piaget: the children were less egocentric than he said."],["Milgram: the electric shock study","That's a Social influence study."]]],
  ["Development","Mindset Muffins","Dweck's mindset theory",
    ["It can easily be applied in schools to improve motivation and grades.","Mindsets are measured by questionnaires, which may be affected by social desirability bias.","People with a growth mindset believe ability can improve with effort."],
    ["Mindsets are measured by questionnaires, which may be affected by social desirability bias.","It can easily be applied in schools to improve motivation and grades.","Research shows children can do things earlier than the stages suggest."],
    ["Dweck: the study of 48 students and growth mindset lessons",["Kaij: the twin study of alcohol abuse","That's a Psychological problems study."],["Bruner and Minturn: B or 13?","That's a Perception study."]]],
  ["Language, thought & communication","Sapir-Whorf Soufflé","the Sapir-Whorf hypothesis",
    ["Research on the Zuni and the Berinmo supports it.","The strong version isn't supported: people can think about things they have no words for.","The language we speak affects the way we think."],
    ["The strong version isn't supported: people can think about things they have no words for.","Research on the Zuni and the Berinmo supports it.","It is hard to test because schemas can't be directly measured."],
    ["Brown and Lenneberg: the Zuni colour study",["Heider and Oliver: the Dani colour study","That supports Piaget instead: thought wasn't limited by language."],["Von Frisch: the bee dances","That's about animal communication."]]],
  ["Social influence","Agentic Apple Pie","agency theory",
    ["It helps explain real events such as the Holocaust.","It can't explain why some people disobey, like the 35% who stopped in Milgram's study.","In the agentic state, people act for an authority figure and feel less responsible."],
    ["It can't explain why some people disobey, like the 35% who stopped in Milgram's study.","It helps explain real events such as the Holocaust.","People may be internal in some situations and external in others."],
    ["Milgram: 65% went to the full 450 volts",["Asch: the line study","That's about conformity, not obedience."],["Bartlett: The War of the Ghosts","That's a Memory study."]]],
  ["Social influence","Locus of Control Lasagne","locus of control as an explanation of conformity",
    ["It is supported by Burger and Cooper's (1979) study.","People may be internal in some situations and external in others.","People with an external locus of control are more likely to conform."],
    ["People may be internal in some situations and external in others, so it isn't consistent.","It is supported by Burger and Cooper's (1979) study.","It can't explain why some people disobey orders."],
    ["Burger and Cooper: rating cartoons",["Milgram: the electric shock study","That's about obedience, not conformity."],["Tulving: PET scans of memory","That's a Brain and neuropsychology study."]]],
  ["Brain & neuropsychology","Localisation Linguine","localisation of function",
    ["It is supported by case studies such as Tan (Broca) and by brain scans.","Some functions involve many areas, and the brain can reorganise after damage.","Different areas of the brain do different jobs."],
    ["Some functions involve many areas working together, and the brain can reorganise after damage.","It is supported by case studies such as Tan (Broca) and by brain scans.","Low serotonin could be a result of depression rather than the cause."],
    ["Broca: the case of Tan",["Kaij: the twin study of alcohol abuse","That's a Psychological problems study."],["Piliavin: the subway study","That's a Social influence study."]]],
  ["Psychological problems","Cognitive Cobbler","Beck's cognitive explanation of depression",
    ["It led to an effective treatment: CBT.","Negative thinking may be a result of depression rather than the cause.","Negative schemas and the cognitive triad lead to depression."],
    ["Negative thinking may be a result of depression rather than the cause, and it may blame the person.","It led to an effective treatment: CBT.","Only male Swedish twins were studied."],
    ["Wiles: adding CBT to antidepressants helped more",["Kaij: the twin study of alcohol abuse","That's about addiction, not depression."],["Latané: the social loafing study","That's a Social influence study."]]],
];
const CAFE_STEP = [["🥖","a strength"],["🌶️","a limitation"],["🧀","a study to back it up"]];
const CAFE_WHY = [["That's a limitation, not a strength.","That just describes it (AO1). It doesn't evaluate."],["That's a strength, not a limitation.","That point is about something else."]];
const CAFE_GUESTS = ["🦊","🐻","🐼","🦉","🐸","🐨","🦔","🐰","🦝","🐷"];
const CAFE_TIPS = ["In the exam, link each ingredient: make the point, explain why it matters, then use the study as evidence.","Balance the plate: a top evaluation has strengths and limitations, not just one side.","Name the study and say what it found. 'Murdock found…' earns more than 'research shows…'.","Start a limitation with 'However…' so the examiner can see you're evaluating."];
function cafeStart(){ sqBegin("cafe");
  const ok=CAFE.filter(c=>taught(c[0]) && !heldItem(c[0], JSON.stringify(c)));
  sq.items=freshTake("cafe", ok, 4, c=>c[1]).map(c=>({c, guest:nxPick1(CAFE_GUESTS), step:0, got:[], tries:0, opts:[0,1,2].map(s=>shuffle([0,1,2]))})); sq.i=0;
  if(!sq.items.length){ sqMenu(); return; } cafeRender(); arcToTop(); }
function cafeOpt(c, s, j){ return s<2 ? c[3+s][j] : j===0 ? c[5][0] : c[5][j][0]; }
function cafeRender(){ const n=sq.items.length; if(sq.i>=n){ sqFinish(false, {score:`${sq.score}/${n*3}`, best:sq.score, sub:`${n} dishes served`}); return; }
  const it=sq.items[sq.i], c=it.c, t=TMAP[c[0]], s=it.step, done=s>=3; sq.locked=false;
  const plate=CAFE_STEP.map(([ic,l],k)=>`<li class="${k<s?"on":""}"><span class="cf-ic">${ic}</span>${k<s?esc(cafeOpt(c,k,0)):`<span class="muted">${l}</span>`}</li>`).join("");
  $("#arcArea").innerHTML=sqTop(`<span>Points</span><span class="big">${sq.score}</span><span class="big">${sq.i+1}/${n}</span>`, (sq.i+s/3)/n)+
    `<div class="cf-order" style="--c:${t.c}"><span class="cf-guest" aria-hidden="true">${it.guest}</span><div><b>“One ${esc(c[1])}, please!”</b><span class="muted">An evaluation of ${esc(c[2])}</span></div></div>
    <ul class="cf-plate">${plate}</ul>
    <div class="quiz-q" style="--c:${t.c}">${done?`<div class="tag">🍽️ Order up!</div><div id="sqFb"></div>`:
      `<div class="tag">${esc(t.name)} <span class="muted">· ${it.tries?"0 points for this one":"1 point"}</span></div><div class="q">${CAFE_STEP[s][0]} Add ${CAFE_STEP[s][1]} of ${esc(c[2])}</div>
      <div class="opts">${it.opts[s].map((j,m)=>`<button class="opt" data-sq="${m}" data-j="${j}" ${it.gone&&it.gone.includes(j)?"disabled":""}><span class="k">${"ABC"[m]}</span><span>${esc(cafeOpt(c,s,j))}</span></button>`).join("")}</div><div id="sqFb" aria-live="polite"></div>`}</div>`+sqQuit;
  if(done){ const pts=it.got.filter(Boolean).length;
    sqNextBtn(sq.i+1>=n?"See results":"Next customer ☕", ()=>{ sq.i++; cafeRender(); }, `<p><b style="color:var(--good)">${pts===3?"⭐ Chef's kiss! 3/3":`Served: ${pts}/3`}</b> <span class="muted">${it.guest} tucks in happily.</span></p><div class="why"><b>Squeaks' tip:</b> ${esc(nxPick1(CAFE_TIPS))}</div>`); }
  document.querySelectorAll("#arcArea [data-sq]").forEach(b=>b.onclick=()=>cafePick(+b.dataset.j, b)); const q=$("#arcQuit"); if(q) q.onclick=()=>sqFinish(true); }
function cafePick(j, btn){ if(sq.locked) return; const it=sq.items[sq.i], c=it.c, s=it.step;
  if(j===0){ sq.locked=true; const ok=!it.tries; if(ok) sq.score++; it.got[s]=ok; sq.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
    if(!ok) sq.log.push({item:{q:`${CAFE_STEP[s][1][0].toUpperCase()+CAFE_STEP[s][1].slice(1)} of ${c[2]}`, a:cafeOpt(c,s,0)}, ok:false});
    btn.classList.add("right"); setTimeout(()=>{ it.step++; it.tries=0; it.gone=[]; cafeRender(); }, 550); return; }
  it.tries++; it.gone=(it.gone||[]).concat(j); sfx("no"); btn.disabled=true; btn.classList.add("wrong","shake");
  const why = s<2 ? CAFE_WHY[s][j-1] : c[5][j][1];
  $("#sqFb").innerHTML=`<span style="color:var(--warn)">❌ ${esc(why)} Try another.</span>`;
  const tg=document.querySelector("#arcArea .quiz-q .tag .muted"); if(tg) tg.textContent="· 0 points for this one"; }

/* ---------- 🙅 Ask Professor Squeaks: is he right? ---------- */
function askStart(){ sqBegin("askno"); sq.n=8; sq.i=0; askNew(); if(!sq.d){ sqMenu(); return; } askRender(); arcToTop(); }
function askNew(){ sqNextQ(false, (d,c)=>c.opts.length>=3 && c.opts.every(o=>o.length<=120)); if(!sq.d) return;
  sq.truth=Math.random()<.5; const w=sq.cur.opts.map((_,k)=>k).filter(k=>k!==sq.cur.correct);
  sq.said = sq.truth ? sq.cur.correct : nxPick1(w); sq.stage="judge"; sq.locked=false; }
function askRender(){ if(sq.i>=sq.n){ sqFinish(false, {score:`${sq.score}/${sq.n*2}`, best:sq.score, sub:"claims checked"}); return; }
  const d=sq.d, t=TMAP[d.t]||TMAP.Memory, fix=sq.stage==="fix";
  const opts = fix ? sq.cur.opts.map((o,k)=>[o,k]).filter(([o,k])=>k!==sq.said) : null;
  $("#arcArea").innerHTML=sqTop(`<span>Points</span><span class="big">${sq.score}</span><span class="big">${sq.i+1}/${sq.n}</span>`, sq.i/sq.n)+
    `<div class="ask-row"><span class="ask-prof" aria-hidden="true">${sqPet("happy",70)}<i>🎓</i></span><div class="ask-say" style="--c:${t.c}"><span class="muted">${esc(t.name)}</span><b>${esc(d.q)}</b><span>Easy! ${fix?"I said":"It's"}: <i class="ask-claim ${fix?"nope":""}">${esc(sq.cur.opts[sq.said])}</i></span></div></div>
    <div class="quiz-q" style="--c:${t.c}">${fix?`<div class="q">You caught him out! 🎉 So what's the right answer?</div><div class="opts">${opts.map(([o,k],m)=>`<button class="opt" data-sq="${m}" data-k="${k}"><span class="k">${"ABC"[m]}</span><span>${esc(o)}</span></button>`).join("")}</div>`:
      `<div class="q">Is Professor Squeaks right?</div><div class="ask-btns"><button class="btn" data-sq="0">✅ Correct<kbd>Y</kbd></button><button class="btn warn-b" data-sq="1">❌ Squeaks, no!<kbd>N</kbd></button></div>`}<div id="sqFb" aria-live="polite"></div></div>`+sqQuit;
  sqWire(askPick); }
function askPick(i, btn){ if(sq.locked) return; sq.locked=true; const d=sq.d, next=()=>{ sq.i++; if(sq.i<sq.n) askNew(); askRender(); };
  const btns=[...document.querySelectorAll("[data-sq]")]; btns.forEach(b=>b.disabled=true);
  const done=(ok, msg, pick)=>{ sqMark(d, ok, btn); sqNextBtn(sq.i+1>=sq.n?"See results":"Next claim →", next, `<p>${msg}</p>`+(ok?"":sqWhy(pick))); };
  if(sq.stage==="judge"){ const said=i===0?"yes":"no";
    if(sq.truth && said==="yes"){ sq.score+=2; btn.classList.add("right"); done(true, `<b style="color:var(--good)">✓ +2 Right, I was right this time! 😎</b>`); return; }
    if(sq.truth){ btn.classList.add("wrong"); done(false, `<b style="color:var(--warn)">Actually, I was right this time!</b>`, sq.cur.correct); return; }
    if(said==="yes"){ btn.classList.add("wrong"); done(false, `<b style="color:var(--warn)">Oops, you trusted me! I was wrong.</b>`, sq.said); return; }
    sq.score++; sfx("ok"); floater("+1", btn); sq.stage="fix"; setTimeout(()=>{ sq.locked=false; askRender(); }, 450); return; }
  const k=+btn.dataset.k, ok=k===sq.cur.correct; if(ok) sq.score++;
  btns.forEach(b=>b.classList.add(+b.dataset.k===sq.cur.correct?"right":b===btn?"wrong":"dim"));
  done(ok, ok?`<b style="color:var(--good)">✓ +1 Squeak! Thanks for putting me right.</b>`:`<b style="color:var(--warn)">Not that one either!</b>`, k); }

/* ---------- 🧀 Cheese Catch: move Squeaks under the right cheese ---------- */
function catchTerms(){ const ok=unlockedNow(); return TERMS.filter(x=>x.t!=="Exam skills" && taught(x.t) && ok(x) && !heldItem(x.t, x.term+" "+x.def) && x.term.length<=24 && x.def.length<=170); }
function catchStart(){ sqBegin("catch"); sq.terms=shuffle(catchTerms()); sq.c={lane:1, wave:0, lives:3, busy:true};
  if(sq.terms.length<6){ sqMenu(); return; }
  $("#arcArea").innerHTML=sqTop(`<span class="hearts">❤️❤️❤️</span>`)+`<div class="cc-intro">${sqPet("happy",80)}<p><b>Cheese is falling!</b> Read the definition, then move Squeaks under the cheese with the right key term. Wrong cheese? 💥 It's a trap, and you lose a life.</p>
    <p class="muted">Click or tap a lane, use the arrow buttons, or press ← → (or A, B, C). It speeds up as you go!</p><button class="btn" id="sqNext">Start 🧀</button></div>`+sqQuit;
  $("#sqNext").onclick=catchWave; $("#sqNext").focus({preventScroll:true}); $("#arcQuit").onclick=()=>sqFinish(true); arcToTop(); }
function catchWave(){ if(arc.phase!=="sq") return; const c=sq.c;
  if(!sq.terms.length) sq.terms=shuffle(catchTerms());
  const x=sq.terms.shift(), lc=s=>s.toLowerCase(), all=catchTerms().filter(y=>lc(y.term)!==lc(x.term));
  const same=shuffle(all.filter(y=>y.t===x.t)), others=shuffle(all.filter(y=>y.t!==x.t)), wrong=same.concat(others).slice(0,2);
  const opts=shuffle([x, ...wrong]); Object.assign(c, {x, opts, correct:opts.indexOf(x), wave:c.wave+1, dur:Math.max(2600, 7400-c.wave*300), busy:false});
  const t=TMAP[x.t]||TMAP.Memory;
  $("#arcArea").innerHTML=sqTop(`<span class="hearts" aria-label="${c.lives} lives left">${"❤️".repeat(c.lives)}${"🖤".repeat(3-c.lives)}</span><span>🧀</span><span class="big">${sq.score}</span>`)+
    `<div class="quiz-q cc-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">· catch the key term</span></div><div class="q">${esc(x.def)}</div></div>
    <div class="cc-board" id="ccBoard"><div class="cc-row" id="ccRow">${opts.map((o,k)=>`<span class="cc-drop" data-lane="${k}"><b>🧀</b><i>${esc(o.term)}</i></span>`).join("")}</div>
      <span class="cc-rat" id="ccRat" style="left:${c.lane*33.33+16.67}%">${sqPet("happy",66)}</span></div>
    <div class="cc-lanes">${[0,1,2].map(k=>`<button class="btn ghost ${k===c.lane?"on":""}" data-lane="${k}" aria-label="Move Squeaks to the ${["left","middle","right"][k]} lane">${["⬅️","⬆️","➡️"][k]}<kbd>${"ABC"[k]}</kbd></button>`).join("")}</div>`+sqQuit;
  $("#ccBoard").onpointerdown=e=>{ e.preventDefault(); const r=e.currentTarget.getBoundingClientRect(); catchMove(Math.floor((e.clientX-r.left)/r.width*3)); };
  document.querySelectorAll(".cc-lanes [data-lane]").forEach(b=>b.onclick=()=>catchMove(+b.dataset.lane));
  $("#arcQuit").onclick=()=>sqFinish(true);
  if(c.wave===1){ // fit the question, the board and the lane buttons on screen (small phones scroll down to the buttons)
    const a=$("#arcArea").getBoundingClientRect().top, hud=$("#hud").getBoundingClientRect().bottom, l=document.querySelector(".cc-lanes").getBoundingClientRect().bottom;
    scrollTo({top:Math.max(scrollY+a-hud-12, scrollY+l+8-innerHeight), behavior:"auto"}); }
  const b=$("#ccBoard"); c.h=Math.max(60, b.clientHeight-112); c.t0=performance.now(); sq.raf=requestAnimationFrame(catchLoop); }
function catchMove(l){ const c=sq.c; if(!c || c.busy) return; c.lane=Math.max(0, Math.min(2, l)); const r=$("#ccRat"); if(r) r.style.left=(c.lane*33.33+16.67)+"%";
  document.querySelectorAll(".cc-lanes [data-lane]").forEach(b=>b.classList.toggle("on", +b.dataset.lane===c.lane)); }
function catchLoop(now){ if(arc.phase!=="sq" || sq.kind!=="catch") return;
  if(typeof tab!=="undefined" && tab!=="arcade"){ sqFinish(true); return; }
  const c=sq.c, p=Math.min(1, (now-c.t0)/c.dur), row=$("#ccRow"); if(!row) return;
  row.style.transform=`translateY(${(p*c.h).toFixed(1)}px)`;
  if(p>=1){ catchLand(); return; } sq.raf=requestAnimationFrame(catchLoop); }
function catchLand(){ const c=sq.c, ok=c.lane===c.correct, x=c.x; c.busy=true;
  const drops=[...document.querySelectorAll(".cc-drop")], rat=$("#ccRat");
  drops.forEach((d,k)=>d.classList.add(k===c.correct?"good":k===c.lane?"trap":"gone"));
  if(x.id!=null){ trackMistake(x.id, ok); if(!ok && status(x.id)!=="k") mark(x.id,"l"); }
  sq.xp+=answer({ok, el:rat||document.body, mode:"arcade", topic:x.t}); sq.log.push({item:{q:x.def, a:x.term}, ok});
  if(ok){ sq.score++; const g=drops[c.correct]; if(g) g.querySelector("b").textContent="😋"; }
  else { c.lives--; const tr=drops[c.lane]; if(tr) tr.querySelector("b").textContent="💥"; if(rat) rat.classList.add("bump"); }
  setTimeout(()=>{ if(arc.phase!=="sq" || sq.kind!=="catch") return;
    if(c.lives<=0) sqFinish(false, {score:sq.score, sub:`cheese${sq.score===1?"":"s"} caught`, title:"🧀 Cheese Catch over"}); else catchWave(); }, ok?500:1600); }

/* ---------- 🔦 Cheese Heist: crack the vault codes before time runs out ---------- */
const HEIST_SECS = 120;
function heistStart(){ sqBegin("heist"); sqNextQ(false); if(!sq.d){ sqMenu(); return; }
  sq.h={vaults:0, digits:0, torches:0, code:heistCode(), end:Date.now()+HEIST_SECS*1000};
  sq.timer=setInterval(heistTick, 250); heistRender(); arcToTop(); }
const heistCode = () => Array.from({length:4}, ()=>Math.floor(Math.random()*10)).join("");
function heistLeft(){ return Math.max(0, Math.ceil((sq.h.end-Date.now())/1000)); }
function heistTick(){ if(arc.phase!=="sq" || sq.kind!=="heist"){ clearInterval(sq.timer); return; }
  if(typeof tab!=="undefined" && tab!=="arcade"){ sqFinish(true); return; }
  const l=heistLeft(), e=$("#hsTime"); if(e){ e.textContent=mmss(l); e.classList.toggle("low", l<=15); } if(l<=0) heistEnd(); }
function heistEnd(){ const h=sq.h; sqFinish(false, {score:`${h.vaults} vault${h.vaults===1?"":"s"}`, best:h.vaults, win:h.vaults>0, sub:h.digits?`and ${h.digits}/4 digits of the next one`:"cracked", title:h.vaults?"🧀 The heist is done!":"🔦 Time's up!"}); }
function heistRender(){ const h=sq.h;
  $("#arcArea").innerHTML=sqTop(`<span>🧀×${h.vaults}</span><span class="big" id="hsTime">${mmss(heistLeft())}</span>`)+
    `<div class="hs-vault" id="hsVault"><span class="hs-door">🏦</span><div class="hs-code">${[...h.code].map((n,k)=>`<b class="${k<h.digits?"on":""}">${k<h.digits?n:"?"}</b>`).join("")}</div>
      <div class="hs-torch" aria-label="${h.torches} of 3 torches on you">${[0,1,2].map(k=>`<span class="${k<h.torches?"lit":""}">🔦</span>`).join("")}</div></div>
    ${sqQHTML("· a right answer cracks a digit")}`+sqQuit;
  sq.locked=false; sqWire(heistPick); }
function heistPick(i, btn){ if(sq.locked || arc.phase!=="sq") return; sq.locked=true; const h=sq.h, ok=i===sq.cur.correct;
  sqPaint(i); sqMark(sq.d, ok, btn); let wait=650;
  const v=$("#hsVault"), say=m=>{ const fb=$("#sqFb"); if(fb) fb.innerHTML=m; };
  if(ok){ h.digits++; sq.score++; const b=document.querySelectorAll(".hs-code b")[h.digits-1]; if(b){ b.textContent=h.code[h.digits-1]; b.classList.add("on"); }
    if(h.digits>=4){ h.vaults++; h.digits=0; h.torches=0; h.code=heistCode(); wait=1300; sfx("badge"); if(v) v.classList.add("open"); say(`<b style="color:var(--good)">🔓 Vault cracked! 🧀 That's ${h.vaults}.</b>`); } }
  else { h.torches++; wait=1500; if(v){ v.classList.remove("flash"); void v.offsetWidth; v.classList.add("flash"); }
    if(h.torches>=3){ h.digits=0; h.torches=0; h.code=heistCode(); wait=1900; say(`<b style="color:var(--warn)">🚨 Caught in the torchlight! The guards changed the code.</b>`); }
    else say(`<span style="color:var(--warn)">🔦 A guard's torch swings your way… (${h.torches}/3)</span>`); }
  setTimeout(()=>{ if(arc.phase!=="sq" || sq.kind!=="heist") return; if(heistLeft()<=0){ heistEnd(); return; } sqNextQ(false); heistRender(); }, wait); }

/* ---------- 💤 Squeaks' Sleepover: no timer, just tuck him in ---------- */
const SLEEP_JOBS = [["💡","Big light off"],["📺","TV off"],["🧸","Teddy tucked in"],["📚","Books put away"],["🎵","Music off"],["⏰","Alarm set"],["🌙","Curtains closed"],["🛌","Under the duvet"]];
const SLEEP_TIPS = [
  "Sleep helps memory. While you sleep, your brain replays and strengthens what you learned that day (consolidation). So revise, then sleep on it!",
  "Teenagers need about 8–10 hours of sleep a night. Staying up late to cram usually means you remember less, not more.",
  "A quick quiz before bed and another in the morning is a great combo. The sleep in between helps it stick.",
  "Tired brains find it harder to pay attention, and if you don't pay attention, information never makes it into memory in the first place.",
];
function sleepStart(){ sqBegin("sleep"); sq.done=0; sq.wrong=0; sqNextQ(true); if(!sq.d){ sqMenu(); return; } sleepRender(); arcToTop(); }
function sleepRender(){ const n=SLEEP_JOBS.length, dk=sq.done/n;
  $("#arcArea").innerHTML=sqTop(`<span>💤</span><span class="big">${sq.done}/${n}</span>`, dk)+
    `<div class="sl-room" style="--dk:${dk.toFixed(2)}"><div class="sl-jobs">${SLEEP_JOBS.map(([ic,l],k)=>`<span class="${k<sq.done?"done":""}"><b>${ic}</b>${esc(l)}</span>`).join("")}</div>
      <div class="sl-bed"><span class="sl-pet">${sqPet(sq.done>=n-2?"sleepy":"happy",64)}</span><i>${sq.done?["Mmm…","*yawn*","Getting sleepy…","Zz…"][Math.min(3,Math.floor(sq.done/2))]:"I can't sleep! Help me get ready for bed?"}</i></div></div>
    ${sqQHTML("· every right answer gets Squeaks closer to sleep")}`+sqQuit;
  sq.locked=false; sqWire(sleepPick); }
function sleepPick(i, btn){ if(sq.locked) return; sq.locked=true; const ok=i===sq.cur.correct; sqPaint(i); sqMark(sq.d, ok, btn);
  if(ok){ sq.done++; sq.score++; const j=document.querySelectorAll(".sl-jobs span")[sq.done-1]; if(j) j.classList.add("done");
    const r=document.querySelector(".sl-room"); if(r) r.style.setProperty("--dk", (sq.done/SLEEP_JOBS.length).toFixed(2));
    if(sq.done>=SLEEP_JOBS.length){ setTimeout(()=>sleepEnd(), 900); return; }
    setTimeout(()=>{ if(arc.phase!=="sq" || sq.kind!=="sleep") return; sqNextQ(true); sleepRender(); }, 800); return; }
  sq.wrong++;
  sqNextBtn("Keep going →", ()=>{ sqNextQ(true); sleepRender(); }, `<p class="muted">🐀 “Ooh, a tricky one. That'll keep me thinking… no rush!”</p>`+sqWhy(i)); }
function sleepEnd(){ sqFinish(false, {title:`💤 ${esc(petShort())} is fast asleep`, score:"Zzz…", win:true, sub:`${sq.done} right${sq.wrong?`, ${sq.wrong} to look at again`:""}`,
  art:`<div class="sl-end">${sqPet("asleep",96)}<span>💤</span></div>`, extra:`<div class="why" style="text-align:left;max-width:520px;margin:12px auto"><b>🌙 Sleep and memory:</b> ${esc(nxPick1(SLEEP_TIPS))}</div>`}); }

/* ---------- 🙈 Hide and Squeak: right answers earn a peek ---------- */
const HIDE_SPOTS = [["🛋️","the sofa"],["📦","the box"],["🧺","the basket"],["🎁","the present"],["🛏️","the bed"],["📚","the books"],["🎩","the top hat"],["🥾","the boot"],["🧦","the sock pile"],["🗑️","the bin"],["🎒","the backpack"],["🧳","the suitcase"]];
const HIDE_COLS = 4, HIDE_ROUNDS = 3;
function hideStart(){ sqBegin("hide"); sq.round=0; sqNextQ(false); if(!sq.d){ sqMenu(); return; } hideRound(); arcToTop(); }
function hideRound(){ sq.round++; sq.hd={at:Math.floor(Math.random()*HIDE_SPOTS.length), peeks:0, looked:{}, phase:"q"}; hideRender(); }
function hideClue(k){ const a=sq.hd.at, d=Math.max(Math.abs(k%HIDE_COLS-a%HIDE_COLS), Math.abs(Math.floor(k/HIDE_COLS)-Math.floor(a/HIDE_COLS)));
  return d===0 ? ["found","Found him!"] : d===1 ? ["hot","🔥 Hot! He's right next to here."] : d===2 ? ["warm","🌤️ Warm…"] : ["cold","❄️ Cold!"]; }
function hideRender(){ const h=sq.hd, peek=h.phase==="peek", found=h.phase==="found";
  $("#arcArea").innerHTML=sqTop(`<span>Points</span><span class="big">${sq.score}</span><span class="big">${sq.round}/${HIDE_ROUNDS}</span>`, (sq.round-1)/HIDE_ROUNDS)+
    `<p class="hd-msg" aria-live="polite">${found?`🎉 Found ${esc(petShort())} in ${esc(HIDE_SPOTS[h.at][1])}!`:peek?"✨ You earned a peek! Tap where you think he's hiding.":`${sqHideArt(30)} ${esc(petShort())} is hiding somewhere. Answer right to earn a peek.`}</p>
    <div class="hd-grid ${peek?"peek":""}">${HIDE_SPOTS.map(([ic,l],k)=>{ const c=h.looked[k];
      return `<button class="hd-spot ${c?c[0]:""}" data-hd="${k}" ${peek&&!c?"":"disabled"} aria-label="${esc(l)}${c&&c[0]!=="found"?": "+c[0]:""}"><b>${ic}</b>${c&&c[0]==="found"?`<span class="hd-pet">${sqPet("happy",46)}</span>`:c?`<i>${c[1].split(" ")[0]}</i>`:""}</button>`; }).join("")}</div>
    ${found||peek?`<div id="sqFb"></div>`:sqQHTML("· a right answer earns a peek")}`+sqQuit;
  document.querySelectorAll("[data-hd]").forEach(b=>b.onclick=()=>hidePeek(+b.dataset.hd));
  if(!found && !peek){ sq.locked=false; sqWire(hidePick); }
  else { const q=$("#arcQuit"); if(q) q.onclick=()=>sqFinish(true); }
  if(found){ const pts=Math.max(1, 6-h.peeks); sqNextBtn(sq.round>=HIDE_ROUNDS?"See results":"Hide again 📦", ()=>{ if(sq.round>=HIDE_ROUNDS) sqFinish(false, {score:`${sq.score}/${HIDE_ROUNDS*5}`, best:sq.score, win:true, sub:"hide and squeak"}); else { sqNextQ(false); hideRound(); } },
    `<p><b style="color:var(--good)">+${pts} point${pts===1?"":"s"}</b> <span class="muted">(${h.peeks} peek${h.peeks===1?"":"s"})</span></p>`); }
  if(peek && h.last!=null){ const fb=$("#sqFb"); if(fb) fb.innerHTML=`<p class="hd-clue">${esc(h.looked[h.last][1])} <span class="muted">Not in ${esc(HIDE_SPOTS[h.last][1])}.</span></p>`; } }
function hidePick(i, btn){ if(sq.locked) return; sq.locked=true; const ok=i===sq.cur.correct; sqPaint(i); sqMark(sq.d, ok, btn);
  if(ok){ sq.hd.phase="peek"; sfx("tick"); setTimeout(()=>{ if(arc.phase==="sq" && sq.kind==="hide") hideRender(); }, 500); return; }
  sqNextBtn("Next question →", ()=>{ sqNextQ(false); hideRender(); }, `<p class="muted">🐀 “Hee hee… *squeak*!” No peek this time.</p>`+sqWhy(i)); }
function hidePeek(k){ const h=sq.hd; if(h.phase!=="peek" || h.looked[k]) return; h.peeks++; const c=hideClue(k); h.looked[k]=c; h.last=k;
  if(c[0]==="found"){ h.phase="found"; sq.score+=Math.max(1, 6-h.peeks); sfx("badge"); confetti(60); hideRender(); return; }
  sfx("no"); h.phase="q"; sqNextQ(false); hideRender();
  const m=document.querySelector(".hd-msg"); if(m) m.innerHTML=`${esc(c[1])} <span class="muted">Not in ${esc(HIDE_SPOTS[k][1])}. Answer again for another peek.</span>`; }

/* ---------- 🧀 Squeaks' Snack Attack (from the A-level site): drag (or tap) the right answer into your pet's mouth as its own food. Its cheeks puff up with every one; wrong ones get spat out ---------- */
const SN_MAX=10, SN_LIVES=3;
// where each pet's mouth is, in its own drawing (x, y, and, if it's drawn side-on so only one cheek shows, how far back that cheek sits)
const SN_FACE={ghost:[80,66], kanizsa:[80,76], rat:[60,67], bee:[51,73], teddy:[80,66], goat:[51,70], finch:[57,60], owl:[80,74], alien:[80,72], rabbit:[70,70], goldfish:[52,80,6], sheep:[59,72], nim:[60,67], kanzi:[60,68], hans:[30,55,15], snake:[123,65]};
const SN_FUR={ghost:"#F7F8FD", kanizsa:"#FFFFFF", rat:"#C9CCD6", bee:"#FFD54F", teddy:"#C48A55", goat:"#EFE6D8", finch:"#C9A27A", owl:"#B08968", alien:"#9CCC65", rabbit:"#EEE6DC", goldfish:"#FFA726", sheep:"#FBFAF6", nim:"#D7B49E", kanzi:"#8D6E63", hans:"#A0673A", snake:"#8BC34A"};
const SN_YUM=["Mmmf!","*munch munch*","Mmm, tasty.","More please!","*chomp*","Mmf mmf!","Delicious.","*crunch*"], SN_FULL=["Mmmmph…","*very muffled munching*","Mmf… mmmf… (full-ish)"];
const SN_SPIT=["Pfft!","Ptooey!","Bleurgh!","Nope, that one's off!","*spits it across the room*"];
const snPick1 = a => a[Math.floor(Math.random()*a.length)];
const snStage = () => Math.min(petStagesFor().length-1, Math.max(petStage(), 4));   // the same size sqPet draws
/* the stuffed-face pouches, drawn on top of the pet in its own coordinates */
function snPuff(svg, n){ const k=petKind(), F=SN_FACE[k]; if(!F || !n) return svg; const sc=.62+snStage()*.076, X=x=>80+(x-80)*sc, Y=y=>118+(y-118)*sc;
  const [fx,fy,side]=F, col=SN_FUR[k]||"#C9CCD6", r=(4.5+8.5*Math.min(n,SN_MAX)/SN_MAX)*sc, L=v=>v.toFixed(1);
  const one=(x,y)=>{ const cx=X(x), cy=Y(y); return `<g class="sn-puff"><ellipse cx="${L(cx)}" cy="${L(cy)}" rx="${L(r*1.12)}" ry="${L(r*.92)}" fill="${col}"/><path d="M${L(cx-r*.95)} ${L(cy+r*.25)}Q${L(cx)} ${L(cy+r*1.05)} ${L(cx+r*.95)} ${L(cy+r*.25)}" fill="none" stroke="rgba(42,34,48,.18)" stroke-width="${L(1.3*sc)}" stroke-linecap="round"/><ellipse cx="${L(cx)}" cy="${L(cy+r*.1)}" rx="${L(r*.45)}" ry="${L(r*.26)}" fill="#F48FB1" opacity=".55"/></g>`; };
  const mx=X(fx), my=Y(fy+1), m=`<path d="M${L(mx-3.2*sc)} ${L(my)}q${L(1.6*sc)} ${L(1.8*sc)} ${L(3.2*sc)} 0q${L(1.6*sc)} ${L(1.8*sc)} ${L(3.2*sc)} 0" fill="none" stroke="#2A2230" stroke-width="${L(1.4*sc)}" stroke-linecap="round"/>`;
  const out=side ? one(fx+side,fy-3) : one(fx-10-r/sc*.35,fy)+one(fx+10+r/sc*.35,fy)+m;
  return svg.replace(/<\/svg>\s*$/, out+"</svg>"); }
function snMouth(){ const F=SN_FACE[petKind()]||[60,67], sc=.62+snStage()*.076; return [(80+(F[0]-80)*sc)/160*100, (118+(F[1]-118)*sc)/120*100]; }
const snFood = () => petKind()==="rat" ? `<svg viewBox="-2 0 27 19" aria-hidden="true">${sqCheese(0,0,1,0)}</svg>` : `<i class="sn-emo">${petOf().treat[0]}</i>`;
function snackStart(){ sqBegin("snack"); Object.assign(sq, {n:0, lives:SN_LIVES, sel:null, fx:"", say:"", fb:""}); snNext(true); }
function snNext(first){ if(!first && (sq.lives<=0 || sq.n>=SN_MAX)) return snEnd(); sq.sel=null; sq.fb=""; sq.say=""; sq.fx="";
  sqNextQ(false, (d,c)=>c.opts.every(o=>o.length<=110)); snRender(); }
function snStageHTML(){ const full=sq.n>=SN_MAX, [mx,my]=snMouth(), pet=snPuff(sqPet(full||sq.fx==="eat"?"ecstatic":"happy",170), sq.n);
  return `<div class="sn-stage${sq.fx==="spit"?" spit":""}"><div class="sn-pet" id="snPet" style="--mx:${mx.toFixed(1)}%;--my:${my.toFixed(1)}%">${pet}${sq.fx==="eat"?`<span class="sn-fly in">${snFood()}</span>`:sq.fx==="spit"?`<span class="sn-fly out">${snFood()}</span>`:""}${sq.say?`<span class="sn-say">${esc(sq.say)}</span>`:""}</div>
    <div class="sn-meter" aria-label="${sq.n} of ${SN_MAX} snacks eaten"><i style="width:${(sq.n/SN_MAX*100).toFixed(0)}%"></i></div></div>`; }
function snRender(){ const nm=esc(petShort()), d=sq.d, t=TMAP[d.t]||TMAP.Memory, sel=sq.sel, c=sq.cur;
  $("#arcArea").innerHTML=`${sqTop(`<span class="big">${petOf().treat[0]} ${sq.n}/${SN_MAX}</span><span class="big" style="margin-left:10px" aria-label="${sq.lives} lives">${"❤️".repeat(sq.lives)}${"🖤".repeat(SN_LIVES-sq.lives)}</span>`)}
    ${sq.n||sel!=null?"":`<p class="arc-note" style="margin:0 0 8px">${nm} is starving! Drag the right answer into ${nm}'s mouth (or tap it, or press A–D).</p>`}${snStageHTML()}
    <div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)}</div>${scHTML(d)}<div class="q ${d.sc?"has-sc":""}" style="font-size:clamp(17px,2.1vw,21px)">${esc(d.q)}</div>
    <div class="opts sn-opts">${c.opts.map((o,i)=>`<button class="opt sn-opt ${sel!=null?(i===c.correct?"right":i===sel?"wrong":"dim"):""}" data-sq="${i}" ${sel!=null?"disabled":""}><span class="sn-ch">${snFood()}<b>${"ABCD"[i]}</b></span><span>${esc(o)}</span></button>`).join("")}</div>
    <div id="sqFb" aria-live="polite">${sq.fb}</div></div>${sqQuit}`;
  sqWire(i=>snPickAns(i,false)); const q=$("#arcQuit"); if(q) q.onclick=()=>snEnd(true);
  if(sel==null) document.querySelectorAll(".sn-opt").forEach(snDrag);
  else sqNextBtn(sq.lives<=0||sq.n>=SN_MAX?"See how you did ›":"Next snack ›", ()=>snNext(), sq.fb); }
let snDragT=0, snDragI=-1;
function snDrag(b){ b.addEventListener("pointerdown",e=>{ if(e.button>0) return; if(e.pointerType==="mouse") e.preventDefault(); const x0=e.clientX, y0=e.clientY; let g=null;
  const over=ev=>{ const pr=$("#snPet"); if(!pr) return false; const r=pr.getBoundingClientRect(); return ev.clientX>r.left&&ev.clientX<r.right&&ev.clientY>r.top&&ev.clientY<r.bottom; };
  const mv=ev=>{ if(!g && Math.hypot(ev.clientX-x0,ev.clientY-y0)<8) return;
    if(!g){ g=document.createElement("span"); g.className="sn-ghost"; g.innerHTML=`${snFood()}<span>${esc(sq.cur.opts[+b.dataset.sq])}</span>`; document.body.appendChild(g); b.classList.add("dragging"); }
    g.style.left=ev.clientX+"px"; g.style.top=ev.clientY+"px"; const pr=$("#snPet"); if(pr) pr.classList.toggle("open", over(ev)); };
  const up=ev=>{ removeEventListener("pointermove",mv); removeEventListener("pointerup",up); removeEventListener("pointercancel",up); if(!g) return;
    g.remove(); b.classList.remove("dragging"); snDragT=Date.now(); snDragI=+b.dataset.sq; const pr=$("#snPet"); if(!pr) return;
    if(ev.type==="pointerup" && over(ev)) snPickAns(+b.dataset.sq,true); else pr.classList.remove("open"); };
  addEventListener("pointermove",mv); addEventListener("pointerup",up); addEventListener("pointercancel",up); }); }
function snPickAns(i, dragged){ if(sq.sel!=null || arc.phase!=="sq") return; if(!dragged && i===snDragI && Date.now()-snDragT<350) return;
  sq.sel=i; const ok=i===sq.cur.correct, nm=esc(petShort()); sqMark(sq.d, ok, document.querySelector(`[data-sq="${i}"]`));
  if(ok){ sq.n++; sq.score=sq.n; sq.fx="eat"; sq.say=sq.n>=SN_MAX?"*GULP* …I'm full.":sq.n>=7?snPick1(SN_FULL):snPick1(SN_YUM); sq.fb=`<p><b>✅ ${sq.n>=SN_MAX?`${nm} can't fit any more in!`:"Down the hatch!"}</b></p>`; }
  else { sq.lives--; sq.fx="spit"; sq.say=snPick1(SN_SPIT); sq.fb=`<p><b>🤢 Spat out!</b> It was: ${esc(sq.cur.opts[sq.cur.correct])}${sq.lives<=0?`<br>No lives left. ${nm} has gone off ${esc(petOf().treat[1].toLowerCase())} for now.`:""}</p>`+sqWhy(i); }
  snRender(); }
function snEnd(quit){ if(arc.phase!=="sq") return; const full=sq.n>=SN_MAX, nm=esc(petShort()); sq.fx=""; sq.say=full?"Mmmf. 😌":"";
  sqFinish(!!quit, {score:`${sq.n}/${SN_MAX}`, best:sq.n, win:full, art:snStageHTML(),
    title: full ? `${nm} is stuffed! ${petOf().treat[0]}` : `${sq.n} snack${sq.n===1?"":"s"} eaten`,
    sub: full ? "Ten right answers: a well-fed brain too" : `${sq.lives<=0?"Out of lives":"Ended early"}`}); }
/* ---------- 🚀 Squeaks' Ludicrous Launch: every right answer upgrades your pet's ride, each sillier than the last, all the way to the Moon ---------- */
const LL_LIVES=3;
const llCannon = `<svg class="ll-svg" viewBox="0 0 100 70" aria-hidden="true"><g transform="rotate(-28 46 44)"><rect x="18" y="30" width="70" height="26" rx="10" fill="#FFD54F" stroke="#E0A100" stroke-width="2.5"/><rect x="82" y="26" width="10" height="34" rx="4" fill="#FFC107" stroke="#E0A100" stroke-width="2.5"/><circle cx="36" cy="40" r="4" fill="#F2B705"/><circle cx="54" cy="48" r="3" fill="#E0A100"/><circle cx="68" cy="38" r="3.4" fill="#F2B705"/></g><circle cx="34" cy="56" r="12" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><circle cx="34" cy="56" r="3" fill="#5D4037"/><path d="M8 68H92" stroke="#7CB342" stroke-width="4" stroke-linecap="round"/></svg>`;
const llPad = `<svg class="ll-svg" viewBox="0 0 100 40" aria-hidden="true"><rect x="12" y="14" width="76" height="12" rx="3" fill="#90A4AE"/><path d="M18 14l8 12M34 14l8 12M50 14l8 12M66 14l8 12" stroke="#FFD54F" stroke-width="5"/><rect x="20" y="26" width="6" height="12" fill="#78909C"/><rect x="74" y="26" width="6" height="12" fill="#78909C"/></svg>`;
const llE = (e, extra) => `<span class="ll-emo">${e}${extra||""}</span>`;
// [meter icon, ride, the picture, what happens: nm is the pet's name]
const LL_RIDES = [
  ["🧀","a cheese cannon", llCannon, nm=>`Squeaks loads ${nm} into the cheese cannon. 3… 2… 1… <b>*SPLOOMPH!*</b>`],
  ["🛒","a runaway shopping trolley", llE("🛒"), nm=>`${nm} lands in a runaway shopping trolley. One wonky wheel, no brakes, lots of speed.`],
  ["🛁","a rocket-powered bathtub", llE("🛁",`<i class="ll-x" style="left:-22%;bottom:8%;font-size:.36em;transform:rotate(-90deg)">🔥</i>`), nm=>`Upgrade! A rocket-powered bathtub. Still full of bubbles. ${nm} is very clean now.`],
  ["🦖","a T. rex", llE("🦖"), nm=>`A passing T. rex offers ${nm} a lift. Tiny arms, huge stride, no seatbelts.`],
  ["🚁","a helicopter flown by a pigeon", llE("🚁",`<i class="ll-x" style="left:17%;top:50%;font-size:.28em">🐦</i>`), nm=>`All aboard the helicopter! The pilot is a pigeon. No licence, loads of confidence.`],
  ["🎈","a hot-air balloon knitted from odd socks", llE("🎈",`<i class="ll-x" style="left:18%;top:20%;font-size:.3em">🧦</i><i class="ll-x" style="right:16%;top:44%;font-size:.3em;transform:rotate(40deg)">🧦</i>`), nm=>`Up, up and away in a hot-air balloon knitted from odd socks. It smells… adventurous.`],
  ["🐋","a flying whale", llE("🐋",`<i class="ll-x" style="left:30%;top:-14%;font-size:.3em">💦</i>`), nm=>`A flying whale swoops past and ${nm} hops on. Mind the blowhole!`],
  ["🛸","a UFO", llE("🛸"), nm=>`Beam me up! Some very polite aliens give ${nm} a lift in their UFO.`],
  ["🦄","a space unicorn", llE("🦄",`<i class="ll-x" style="right:-6%;top:0;font-size:.34em">✨</i>`), nm=>`A space unicorn gallops across the stars. ${nm} climbs on. Obviously.`],
  ["🌕","the Moon", llE("🌕",`<i class="ll-x" style="right:8%;top:-22%;font-size:.42em">🚩</i>`), nm=>`One small step for ${nm}… ${nm} has landed on <b>the Moon!</b> 🌕`],
];
const LL_MAX = LL_RIDES.length;
const LL_SKY = ["#CFEFFF","#BDE6FF","#A6DCFF","#8ED0FA","#76C0F2","#5EA8E6","#4A88D2","#3A62B4","#2C3D88","#1C2258","#0E0F33"];
const LL_WOBBLE = ["*sputter sputter*","Uh-oh, wobbly!","Hold on tight!","That wasn't the fuel we needed!","*ominous creaking*","Wheeeee… wait, no!"];
const LL_CHEER = ["Wheee!","Faster!","Higher!","Best. Ride. Ever.","Is this safe? Who cares!","Woo-hoo!"];
function launchStart(){ sqBegin("launch"); Object.assign(sq, {lv:0, lives:LL_LIVES, sel:null, fx:"", say:"", fb:""}); llNext(true); }
function llNext(first){ if(!first && (sq.lives<=0 || sq.lv>=LL_MAX)) return llEnd(); sq.sel=null; sq.fb=""; sq.say=""; sq.fx="";
  sqNextQ(false, (d,c)=>c.opts.every(o=>o.length<=110)); llRender(); }
function llStage(small){ const lv=sq.lv, r=lv?LL_RIDES[lv-1]:null, moon=lv>=LL_MAX;
  const stars = lv>=6 ? (()=>{ let z=7; const rnd=()=>(z=(z*16807)%2147483647)/2147483647; return Array.from({length:lv*3},()=>`<i class="ll-star" style="left:${(rnd()*92).toFixed(1)}%;top:${(rnd()*90).toFixed(1)}%;opacity:${(.3+rnd()*.6).toFixed(2)}"></i>`).join(""); })() : "";
  const clouds = lv>=1 && lv<=6 ? `<span class="ll-cloud" style="left:6%;top:18%">☁️</span><span class="ll-cloud" style="right:16%;top:58%;font-size:30px">☁️</span>` : "";
  const ground = lv<=1 ? `<div class="ll-ground${lv?" far":""}"></div>` : "";
  const moonFar = lv>=7 && !moon ? `<span class="ll-moonfar" style="font-size:${14+(lv-7)*12}px">🌕</span>` : "";
  return `<div class="ll-sky${small?" small":""}${sq.fx==="up"?" up":""}${sq.fx==="wob"?" wob":""}" style="--s1:${LL_SKY[Math.min(lv+1,LL_MAX)]};--s2:${LL_SKY[lv]}">${stars}${moonFar}${clouds}${ground}
    <div class="ll-ride${moon?" moon":""}${lv===1?" fly":""}"><div class="ll-pet">${sqPet(lv?"ecstatic":"happy",110)}</div><div class="ll-veh">${r?r[2]:llPad}</div></div>
    ${sq.say?`<span class="sn-say ll-say">${esc(sq.say)}</span>`:""}
    ${small?"":`<div class="ll-alt" aria-hidden="true">${LL_RIDES.map((x,i)=>`<span class="${i<lv?"got":""}${i===lv-1?" now":""}">${x[0]}</span>`).reverse().join("")}</div>`}</div>`; }
function llRender(){ const nm=esc(petShort()), sel=sq.sel, c=sq.cur, lv=sq.lv;
  $("#arcArea").innerHTML=`${sqTop(`<span class="big" aria-label="Height ${lv} of ${LL_MAX}">🚀 ${lv}/${LL_MAX}</span><span class="big" style="margin-left:10px" aria-label="${sq.lives} lives">${"❤️".repeat(sq.lives)}${"🖤".repeat(LL_LIVES-sq.lives)}</span>`)}
    ${lv||sel!=null?"":`<p class="arc-note" style="margin:0 0 8px">Every right answer upgrades ${nm}'s ride, each one sillier than the last. Ten gets ${nm} to the Moon! Three wobbles and it's a crash landing.</p>`}
    ${llStage()}<p class="ll-ridename">${lv?`Riding <b>${esc(LL_RIDES[lv-1][1])}</b>`:"On the launch pad"}${lv<LL_MAX?` · next: <span class="muted">${LL_RIDES[lv][0]} ???</span>`:""}</p>
    ${sqQHTML()}${sqQuit}`;
  if(sel!=null){ sqPaint(sel); sqNextBtn(sq.lives<=0||lv>=LL_MAX?"See how you did ›":"Next question ›", ()=>llNext(), sq.fb); }
  else sqWire(i=>llPick(i));
  const q=$("#arcQuit"); if(q) q.onclick=()=>llEnd(true); }
function llPick(i){ if(sq.sel!=null || arc.phase!=="sq") return; sq.sel=i; const ok=i===sq.cur.correct, nm=esc(petShort());
  sqMark(sq.d, ok, document.querySelector(`[data-sq="${i}"]`));
  if(ok){ sq.lv++; sq.score=sq.lv; sq.fx="up"; const r=LL_RIDES[sq.lv-1]; sq.say=sq.lv>=LL_MAX?"🌕 We made it!":LL_CHEER[Math.floor(Math.random()*LL_CHEER.length)];
    sq.fb=`<p><b>🚀 ${sq.lv>=LL_MAX?"Moon landing!":"Ride upgrade!"}</b> ${r[3](nm)}</p>`; if(sq.lv>=LL_MAX) confetti(160); }
  else { sq.lives--; sq.fx="wob"; sq.say=LL_WOBBLE[Math.floor(Math.random()*LL_WOBBLE.length)];
    sq.fb=`<p><b>😬 Wobble!</b> It was: ${esc(sq.cur.opts[sq.cur.correct])}${sq.lives<=0?`<br>💥 Crash landing! ${nm} is fine, just a bit dizzy.`:""}</p>`+sqWhy(i); }
  llRender(); }
function llEnd(quit){ if(arc.phase!=="sq") return; const nm=esc(petShort()), lv=sq.lv, moon=lv>=LL_MAX; sq.fx=""; sq.say=moon?"Cheese up here? 🧀":"";
  sqFinish(!!quit, {score:`${lv}/${LL_MAX}`, best:lv, win:moon, art:llStage(true),
    title: moon ? `🌕 ${nm} made it to the Moon!` : lv ? `${nm} got as far as ${esc(LL_RIDES[lv-1][1])}` : `${nm} never left the launch pad`,
    sub: moon ? "Ten right answers: one giant leap for revision" : quit ? "Ended early" : "Crash landing"}); }
/* ---------- ⛳ Squeaks' Mini Golf: 9 silly holes. Right answer = a perfect putt; wrong = the obstacle gets you ---------- */
const MG_TEE=[10,61], MG_CUP=[90,55.5];
const MG_HOLES = [
  ["The Windmill", [42,66], "Bonk! A windmill blade whacked it back.", `<rect x="148" y="62" width="24" height="62" rx="3" fill="#E57373"/><path d="M142 64L160 44L178 64Z" fill="#C62828"/><rect x="155" y="104" width="10" height="20" rx="5" fill="#5D4037"/><g class="mg-spin" style="transform-origin:160px 60px"><g fill="#FFF8E1" stroke="#8D6E63" stroke-width="1.5"><rect x="157" y="22" width="6" height="36" rx="2"/><rect x="157" y="62" width="6" height="36" rx="2"/><rect x="122" y="57" width="36" height="6" rx="2"/><rect x="162" y="57" width="36" height="6" rx="2"/></g><circle cx="160" cy="60" r="4" fill="#8D6E63"/></g>`],
  ["Cheese Ramp", [36,66], "It slid off the cheese. Greasy!", `<path d="M128 126H194V82Z" fill="#FFD54F" stroke="#F9A825" stroke-width="2"/><g fill="#F9A825"><circle cx="176" cy="104" r="5"/><circle cx="186" cy="118" r="3.5"/><circle cx="160" cy="118" r="4"/><circle cx="184" cy="94" r="2.5"/></g>`],
  ["The Sleeping Cat", [38,72], "The cat woke up and batted it away!", `<path d="M136 112q-18 -4 -14 -22" stroke="#757575" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="158" cy="114" rx="28" ry="15" fill="#9E9E9E"/><circle cx="184" cy="104" r="12" fill="#9E9E9E"/><path d="M175 96l2 -12 7 8zM186 94l6 -10 3 12z" fill="#9E9E9E"/><path d="M178 104q3 3 6 0M187 104q3 3 6 0" stroke="#424242" stroke-width="1.6" fill="none"/><text x="196" y="86" font-size="13" font-weight="800" fill="#455A64" font-family="sans-serif">z</text><text x="205" y="76" font-size="16" font-weight="800" fill="#455A64" font-family="sans-serif">Z</text>`],
  ["Duck Pond", [50,64], "Splash! A duck is looking at it suspiciously.", `<ellipse cx="160" cy="112" rx="42" ry="19" fill="#4FC3F7" stroke="#0288D1" stroke-width="2"/><path d="M132 112q8 -4 16 0M166 120q8 -4 16 0" stroke="#B3E5FC" stroke-width="2" fill="none"/><text x="168" y="110" font-size="20">🦆</text>`],
  ["Loop-the-Loop", [44,60], "Not enough speed: it rolled back down the loop.", `<circle cx="160" cy="92" r="28" fill="none" stroke="#FF7043" stroke-width="8"/><circle cx="160" cy="92" r="28" fill="none" stroke="#FFAB91" stroke-width="2" stroke-dasharray="4 6"/><rect x="128" y="118" width="64" height="8" rx="4" fill="#FF7043"/>`],
  ["Sand Castle", [52,66], "Stuck in the sand castle moat.", `<ellipse cx="160" cy="116" rx="42" ry="17" fill="#F5DEB3" stroke="#D7B98E" stroke-width="2"/><rect x="146" y="86" width="28" height="26" fill="#E6C99A"/><path d="M146 86v-6h6v6h4v-6h8v6h4v-6h6v6" fill="#E6C99A"/><rect x="156" y="100" width="8" height="12" rx="4" fill="#A1887F"/><path d="M160 80V66" stroke="#5D4037" stroke-width="1.4"/><path d="M160 66l9 3-9 3z" fill="#42A5F5"/>`],
  ["Pigeon Bridge", [40,60], "A pigeon stole it, then dropped it. Rude.", `<rect x="146" y="0" width="28" height="180" fill="#4FC3F7"/><path d="M150 20q10 6 20 0M150 150q10 6 20 0" stroke="#B3E5FC" stroke-width="2" fill="none"/><path d="M134 108q26 -24 52 0" stroke="#8D6E63" stroke-width="10" fill="none"/><path d="M134 108q26 -24 52 0" stroke="#A1887F" stroke-width="3" fill="none" stroke-dasharray="3 5"/><text x="160" y="88" font-size="16">🐦</text>`],
  ["The Volcano", [58,50], "The volcano burped it straight back out!", `<path d="M126 128L148 78H172L194 128Z" fill="#8D6E63"/><ellipse cx="160" cy="78" rx="12" ry="4" fill="#FF7043"/><path d="M152 80l-4 14M166 80l5 12" stroke="#FF7043" stroke-width="3" stroke-linecap="round"/><g fill="#CFD8DC" opacity=".9"><circle cx="162" cy="64" r="6"/><circle cx="170" cy="54" r="8"/><circle cx="160" cy="42" r="9"/></g>`],
  ["The Giant Brain", [50,56], "It got lost in the folds of the cortex.", `<path d="M126 108c-4-18 10-30 22-26 4-12 26-12 30 0 14-4 24 10 18 24 6 10-2 22-14 20-6 8-22 8-28 0-14 4-30-6-28-18z" fill="#F8BBD0" stroke="#EC407A" stroke-width="2"/><g stroke="#EC407A" stroke-width="1.6" fill="none"><path d="M140 96q6 -6 12 0t12 0"/><path d="M146 112q8 -6 14 0t14 0"/><path d="M162 88q6 4 4 10"/><path d="M178 100q6 4 2 12"/></g>`],
];
/* Each hole's winning putt follows its own trick path past the obstacle (viewBox units, 320×180). */
const mgV = ([x,y]) => [x*3.2, y*1.8], mgP = ([x,y]) => [x/3.2, y/1.8];
function mgSeg(out, a, b, c){ const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1]), n=Math.max(4,Math.round(L/5));
  for(let i=1;i<=n;i++){ const t=i/n, u=1-t; out.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0], u*u*a[1]+2*u*t*b[1]+t*t*c[1]]); } return c; }
const mgLine = (out,a,c) => mgSeg(out, a, [(a[0]+c[0])/2,(a[1]+c[1])/2], c);
const MG_TRICK = [
  [[128,116], (o,p)=>mgLine(o,p,[194,116])],                                                     // through the windmill door
  [[126,124], (o,p)=>{ p=mgLine(o,p,[192,84]); return mgSeg(o,p,[226,10],[252,104]); }],       // up the cheese ramp and launch
  [[116,112], (o,p)=>mgSeg(o,p,[160,0],[206,112])],                                            // leap over the cat
  [[112,112], (o,p)=>{ [[124,92,138],[150,98,162],[174,104,186]].forEach(([cx,cy,x])=>{ p=mgSeg(o,p,[cx,cy],[x,112]); }); return mgLine(o,p,[206,112]); }],   // skim the pond
  [[124,110], (o,p)=>{ p=mgLine(o,p,[160,110]); for(let i=1;i<=48;i++){ const f=i/48*Math.PI*2; o.push([160+18*Math.sin(f), 92+18*Math.cos(f)]); } return mgLine(o,[160,110],[198,110]); }],   // round the loop!
  [[112,116], (o,p)=>mgSeg(o,p,[160,4],[210,116])],                                            // vault the sand castle
  [[124,104], (o,p)=>mgSeg(o,p,[160,70],[196,104])],                                           // over the bridge
  [[126,124], (o,p)=>{ p=mgLine(o,p,[152,82]); p=mgLine(o,p,[160,86]); p=mgLine(o,p,[160,78]); return mgSeg(o,p,[196,-34],[236,104]); }],   // into the volcano… and out!
  [[122,106], (o,p)=>{ for(let i=1;i<=30;i++){ const x=126+i*2.4; o.push([x, 88-7*Math.sin(i/30*Math.PI*3)]); } return mgLine(o,o[o.length-1],[202,108]); }],   // along the brain's folds
];
function mgPath(from, to, holed){ const o=[], f=mgV(from), cup=mgV(MG_CUP);
  if(holed){ const [entry, trick]=MG_TRICK[sq.h], go=f[0]<entry[0];
    let p=f; if(go){ p=mgSeg(o, f, [(f[0]+entry[0])/2, Math.min(f[1],entry[1])-6], entry); p=trick(o, p); }
    mgSeg(o, p, [(p[0]+cup[0])/2+10, Math.max(p[1],cup[1])+4], cup); }
  else { const t=mgV(to), hit=[Math.max(t[0]+30,118), t[1]-4]; const p=mgLine(o, f, hit); mgSeg(o, p, [(p[0]+t[0])/2, p[1]-24], t); }   // runs into the obstacle and bounces back
  return o; }
function mgAnimate(ball, from, to, holed){ const pts=mgPath(from, to, holed).map(mgP), ms=Math.min(2800, Math.max(1100, pts.length*26));
  const frames=[{left:from[0]+"%", top:from[1]+"%"}].concat(pts.map(([x,y])=>({left:x+"%", top:y+"%"})));
  const course=ball.parentNode, trail=[1,2,3].map(k=>{ const g=document.createElement("i"); g.className="mg-ball mg-ghost"; g.style.opacity=(.42-k*.11).toFixed(2); g.style.left=from[0]+"%"; g.style.top=from[1]+"%"; course.insertBefore(g, ball); g.animate(frames,{duration:ms, delay:k*45, easing:"ease-out", fill:"forwards"}).onfinish=()=>g.remove(); return g; });
  ball.classList.add("rolling"); const an=ball.animate(frames,{duration:ms, easing:"ease-out", fill:"forwards"});
  an.onfinish=()=>{ ball.style.left=to[0]+"%"; ball.style.top=to[1]+"%"; ball.classList.remove("rolling");
    if(holed){ ball.classList.add("sink"); course.classList.add("mg-holed"); const r=document.createElement("i"); r.className="mg-ripple"; r.style.left=MG_CUP[0]+"%"; r.style.top=MG_CUP[1]+"%"; course.appendChild(r);
      if(sq.tries===1){ const t=document.createElement("b"); t.className="mg-hio"; t.textContent="HOLE IN ONE!"; course.appendChild(t); confetti(90); } }
    else { const s=course.querySelector(".mg-splash"); if(s) s.classList.add("go"); } };
  return an; }
function golfStart(){ sqBegin("golf"); Object.assign(sq, {h:0, tries:0, cards:[], sel:null, fb:"", pos:MG_TEE, from:MG_TEE, sunk:false}); mgQ(); }
function mgQ(){ sq.sel=null; sq.fb=""; sqNextQ(false, (d,c)=>c.opts.every(o=>o.length<=110)); mgRender(); }
function mgCourse(){ const H=MG_HOLES[sq.h], [x0,y0]=sq.from;
  return `<div class="mg-course"><svg viewBox="0 0 320 180" preserveAspectRatio="none" aria-hidden="true"><rect width="320" height="180" fill="#6DBE45"/><g fill="#79C850">${[0,1,2,3,4,5].map(i=>`<rect x="${i*60-10}" y="0" width="30" height="180"/>`).join("")}</g>
    <path d="M30 112Q160 ${sq.h%2?84:132} 290 100" stroke="#9BDB72" stroke-width="44" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="110" rx="12" ry="5" fill="#5BA83A"/>
    ${H[3]}<ellipse cx="288" cy="100" rx="8" ry="3.5" fill="#263238"/><path d="M288 100V52" stroke="#5D4037" stroke-width="2"/><g class="mg-flag"><path d="M288 52l20 7-20 7z" fill="#E53935"/><text x="294" y="63" font-size="8" font-weight="800" fill="#fff" font-family="sans-serif">${sq.h+1}</text></g></svg>
    <div class="mg-pet">${sqPet(sq.sel==null?"happy":sq.sunk?"ecstatic":"missed",64)}</div>
    <i class="mg-ball${sq.sunk&&sq.from===sq.pos?" gone":""}" id="mgBall" style="left:${x0}%;top:${y0}%"></i>${sq.splash?`<span class="mg-splash" style="left:${sq.pos[0]}%;top:${sq.pos[1]}%">${sq.splash}</span>`:""}</div>`; }
function mgCard(){ const par=sq.cards.reduce((n,c)=>n+c,0)-2*sq.cards.length;
  return `<div class="mg-card" aria-label="Scorecard">${MG_HOLES.map((_,i)=>{ const c=sq.cards[i]; return `<span class="${c===1?"ace":c===2?"par":c?"bogey":i===sq.h?"now":""}"><small>${i+1}</small>${c||""}</span>`; }).join("")}<b>${sq.cards.length?(par===0?"Level par":par<0?`${-par} under par`:`${par} over par`):"Par 18"}</b></div>`; }
function mgRender(){ const H=MG_HOLES[sq.h], sel=sq.sel, strokes=sq.cards.reduce((n,c)=>n+c,0);
  $("#arcArea").innerHTML=`${sqTop(`<span class="big">⛳ Hole ${sq.h+1}/9</span><span class="big" style="margin-left:10px">${strokes+sq.tries} stroke${strokes+sq.tries===1?"":"s"}</span>`)}
    ${sq.h||sq.tries||sel!=null?"":`<p class="arc-note" style="margin:0 0 8px">Nine holes, par 2 each. A right answer is a perfect putt, so get it first time for a hole in one! A wrong answer and the obstacle gets you: try again from where the ball lands.</p>`}
    <p class="mg-name"><b>Hole ${sq.h+1}: ${esc(H[0])}</b> <span class="muted">· par 2</span></p>${mgCourse()}${mgCard()}
    ${sqQHTML()}${sqQuit}`;
  const b=$("#mgBall"); if(b && sq.pos!==sq.from){ const from=sq.from, to=sq.pos; sq.from=sq.pos;
    if(reduced() || !b.animate){ b.style.left=to[0]+"%"; b.style.top=to[1]+"%"; if(sq.sunk) b.classList.add("gone"); const s=document.querySelector(".mg-splash"); if(s) s.classList.add("go"); }
    else mgAnimate(b, from, to, sq.sunk); }
  if(sel!=null){ sqPaint(sel); const done=sq.h>=MG_HOLES.length-1 && sq.holed; sqNextBtn(done?"See your scorecard ›":sq.holed?"Next hole ›":"Putt again ›", ()=>{ if(done) return mgEnd(); if(sq.holed){ sq.h++; sq.tries=0; sq.holed=false; sq.sunk=false; sq.pos=sq.from=MG_TEE; sq.splash=""; } mgQ(); }, sq.fb); }
  else sqWire(i=>mgPick(i));
  const q=$("#arcQuit"); if(q) q.onclick=()=>mgEnd(true); }
function mgPick(i){ if(sq.sel!=null || arc.phase!=="sq") return; sq.sel=i; const ok=i===sq.cur.correct, H=MG_HOLES[sq.h], nm=esc(petShort());
  sqMark(sq.d, ok, document.querySelector(`[data-sq="${i}"]`)); sq.tries++; sq.splash="";
  if(ok){ sq.pos=MG_CUP; sq.sunk=true; sq.holed=true; sq.cards[sq.h]=sq.tries; const ace=sq.tries===1;
    sq.fb=`<p><b>${ace?"⛳ HOLE IN ONE!":"⛳ In the hole!"}</b> ${ace?`${nm} does a little victory dance.`:"Par. Nice recovery!"}</p>`; if(ace){ sq.score++; if(reduced()) confetti(70); } }
  else if(sq.tries>=2){ sq.pos=MG_CUP; sq.sunk=true; sq.holed=true; sq.cards[sq.h]=3;
    sq.fb=`<p><b>🙈 Bogey.</b> ${nm} picks the ball up and drops it in when nobody's looking. That's 3. It was: ${esc(sq.cur.opts[sq.cur.correct])}</p>`+sqWhy(i); }
  else { sq.pos=H[1]; sq.splash=/Splash/.test(H[2])?"💦":/burped/.test(H[2])?"💨":"💥";
    sq.fb=`<p><b>😬 ${esc(H[2])}</b> It was: ${esc(sq.cur.opts[sq.cur.correct])}</p>`+sqWhy(i); }
  mgRender(); }
function mgEnd(quit){ if(arc.phase!=="sq") return; const n=sq.cards.length, strokes=sq.cards.reduce((a,c)=>a+c,0), full=n===MG_HOLES.length, par=strokes-2*n, aces=sq.cards.filter(c=>c===1).length;
  sq.score=aces; sq.sel=null;
  sqFinish(!!quit, {score: full?`${strokes} strokes`:`${n}/9 holes`, best: full && !quit ? 28-strokes : 0, win: full && par<=0,
    art:`<div style="max-width:420px;margin:0 auto 8px">${mgCard()}</div>`,
    title: !full ? `${esc(petShort())} left the course after ${n} hole${n===1?"":"s"}` : aces===9 ? "⛳ Nine holes in one. Golf legend!" : par<0 ? `${-par} under par!` : par===0 ? "Level par: a solid round" : `${par} over par`,
    sub: full ? `${aces} hole${aces===1?"":"s"} in one` : "Ended early"}); }

/* ---------- 🏰 The Gauntlet (a challenge): climb a tower, one floor per topic you've been taught. One hard question each, one life, one 50:50 ---------- */
const GT_MIN=10, GT_MAX=16, GT_T0=30, GT_T1=12;   // floors; seconds on the first floor, and on the top one
const gtTopics = () => { const L=stageInfo().locked, have=new Set(sqCards().map(d=>d.t)); return TOPICS.filter(t=>t.key!=="Exam skills" && taught(t.key) && !L.has(t.key) && have.has(t.key)).map(t=>t.key); };
function gtStart(){ sqBegin("gaunt"); const tops=gtTopics(), N=Math.min(GT_MAX, Math.max(GT_MIN, tops.length*2));
  // hardest first: still learning, then not seen, then known; long answers are harder to spot than short ones
  const cards=sqCards(), rank=d=>(status(d.id)==="l"?0:status(d.id)===""?10:20) + (d.a.length<30?6:d.a.length<50?3:0) + Math.random()*4, used=new Set();
  const take=k=>{ const c=cards.filter(d=>d.t===k && !used.has(d.id)).sort((a,b)=>rank(a)-rank(b));
    const d=c.find(x=>mcFor(x).opts.every(o=>o.length<=120) && !/\b(both|neither)\b/i.test(x.a)) || c[0]; if(d) used.add(d.id); return d; };
  // two laps of the topics: the first lap's questions are the gentler ones, so the second lap (the top of the tower) is the hardest
  const firsts=[], seconds=[]; shuffle(tops).forEach(k=>{ const a=take(k), b=take(k); if(a&&b){ const [e,h]=rank(a)<=rank(b)?[b,a]:[a,b]; firsts.push(e); seconds.push(h); } else if(a) firsts.push(a); });
  let floors=shuffle(firsts).concat(shuffle(seconds)); while(floors.length<N && floors.length){ const d=take(tops[floors.length % tops.length]); if(!d) break; floors.push(d); }
  sq.floors=floors.slice(0,N);
  Object.assign(sq, {fl:0, sel:null, fifty:1, gone:[], fb:""}); gtQ(); }
const gtSecs = () => { const N=sq.floors.length; return Math.round(GT_T0-(GT_T0-GT_T1)*sq.fl/Math.max(1,N-1)); };
function gtQ(){ sq.d=sq.floors[sq.fl]; sq.cur=mcFor(sq.d); sq.sel=null; sq.gone=[]; sq.fb=""; gtRender(); arcToTop();
  clearInterval(sq.timer); sq.secs=gtSecs(); sq.end=Date.now()+sq.secs*1000; sq.timer=setInterval(gtTick,100); gtTick(); }
function gtTick(){ if(arc.phase!=="sq" || sq.kind!=="gaunt" || sq.sel!=null){ clearInterval(sq.timer); return; }
  const left=Math.max(0, sq.end-Date.now()), f=$("#gtFill"), t=$("#gtTime");
  if(f){ f.style.width=(left/(sq.secs*1000)*100)+"%"; f.style.background=left<5000?"var(--warn)":""; } if(t) t.textContent=Math.ceil(left/1000)+"s";
  if(left<=0) gtPick(-1); }
function gtTower(){ const N=sq.floors.length;
  return `<div class="gt-tower" aria-hidden="true">${sq.floors.map((d,i)=>{ const t=TMAP[d.t]||TMAP.Memory, st=i<sq.fl?"done":i===sq.fl?"now":"";
    return `<div class="gt-floor ${st}" style="--c:${t.c}"><span class="gt-n">${i+1}</span><span class="gt-name">${esc(shortName(d.t))}</span>${i===sq.fl?`<span class="gt-me">${sqPet(sq.sel!=null&&sq.sel!==sq.cur.correct?"missed":"happy",40)}</span>`:i<sq.fl?"✓":""}</div>`; }).reverse().join("")}
    <div class="gt-base">🏰 Floor ${Math.min(sq.fl+1,N)} of ${N}</div></div>`; }
function gtRender(){ const sel=sq.sel, c=sq.cur, N=sq.floors.length;
  $("#arcArea").innerHTML=`${sqTop(`<span class="big">🏰 ${sq.fl}/${N}</span><span class="big" id="gtTime" style="margin-left:10px;min-width:2.2em;text-align:right">${sel!=null?"":sq.secs?sq.secs+"s":""}</span><span class="big" style="margin-left:10px" aria-label="One life">${sel!=null&&sel!==c.correct?"🖤":"❤️"}</span>`)}
    ${sq.fl||sel!=null?"":`<p class="arc-note" style="margin:0 0 8px">Two floors for every topic you've been taught, with your hardest questions saved for the top. <b>One wrong answer and you're out.</b> The clock gets shorter as you climb: ${GT_T0} seconds on floor 1, only ${GT_T1} at the top. You have one ✂️ 50:50 for the whole climb, so save it for the tough ones.</p>`}
    <div class="timebar gt-timebar"><i id="gtFill" style="width:${sel!=null?0:100}%"></i></div>
    <div class="gt-wrap">${gtTower()}<div class="gt-q">${sqQHTML(`Floor ${sq.fl+1}`)}
    ${sel==null?`<p style="margin:8px 0 0"><button class="btn ghost" id="gtFifty" ${sq.fifty?"":"disabled"}>✂️ 50:50${sq.fifty?"":" (used)"}</button></p>`:""}</div></div>${sqQuit}`;
  sq.gone.forEach(j=>{ const b=document.querySelector(`[data-sq="${j}"]`); if(b){ b.disabled=true; b.classList.add("dim"); } });
  if(sel!=null){ sqPaint(sel); sqNextBtn(sel!==c.correct||sq.fl>=N?"See how you did ›":"Climb to the next floor ›", ()=>{ if(sel!==c.correct||sq.fl>=N) gtEnd(); else gtQ(); }, sq.fb); }
  else sqWire(i=>gtPick(i));
  const f=$("#gtFifty"); if(f) f.onclick=gtFifty;
  const q=$("#arcQuit"); if(q) q.onclick=()=>gtEnd(true); }
function gtFifty(){ if(!sq.fifty || sq.sel!=null) return; sq.fifty=0; const c=sq.cur, wrong=shuffle(c.opts.map((_,j)=>j).filter(j=>j!==c.correct));
  sq.gone=wrong.slice(0, Math.max(0, c.opts.length-2)); sfx("ok"); gtRender(); }
function gtPick(i){ if(sq.sel!=null || sq.gone.includes(i) || arc.phase!=="sq") return; clearInterval(sq.timer); sq.sel=i; const ok=i===sq.cur.correct, N=sq.floors.length;
  sqMark(sq.d, ok, document.querySelector(`[data-sq="${i<0?sq.cur.correct:i}"]`));
  if(ok){ sq.fl++; sq.score=sq.fl; sq.fb=`<p><b>✅ Floor ${sq.fl} cleared!</b> ${sq.fl>=N?"That was the top floor!":`${N-sq.fl} to go.`}</p>`; if(sq.fl>=N) confetti(160); }
  else sq.fb=`<p><b>${i<0?"⏰ Time's up":"💥 Out"} on floor ${sq.fl+1}!</b> So close. Here's the answer:</p>`+sqWhy(i<0?sq.cur.correct:i);
  const me0=document.querySelector(".gt-me"), r0=me0 && me0.getBoundingClientRect();
  gtRender(); gtMove(ok, r0); }
/* the pet hops up to the next floor, or tumbles down the tower */
function gtMove(ok, r0){ const me=document.querySelector(".gt-me"), tw=document.querySelector(".gt-tower"); if(!me || !tw || reduced() || !me.animate) return;
  const r1=me.getBoundingClientRect();
  if(ok && r0){ const dx=r0.left-r1.left, dy=r0.top-r1.top; if(Math.abs(dx)+Math.abs(dy)<2) return;
    me.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.4}px,${dy*.4-30}px) rotate(-12deg) scale(1.15)`,offset:.5},{transform:"translateY(-6px) scaleY(.85)",offset:.85},{transform:"none"}],{duration:700, easing:"ease-out"}); }
  else if(!ok){ const drop=Math.max(0, tw.getBoundingClientRect().bottom-r1.bottom-6);
    me.animate([{transform:"none"},{transform:"translateY(-16px) rotate(-25deg)",offset:.18},{transform:`translateY(${drop}px) rotate(560deg)`}],{duration:950, easing:"cubic-bezier(.55,0,.9,.55)", fill:"forwards"});
    setTimeout(()=>{ const base=tw.querySelector(".gt-base"); if(base) base.insertAdjacentHTML("afterbegin",'<span class="gt-bump" aria-hidden="true">💫 </span>'); }, 900); } }
function gtEnd(quit){ if(arc.phase!=="sq") return; const N=sq.floors.length, top=sq.fl>=N;
  const first = top && !quit && !(G.flags&&G.flags.dungeon);
  if(top && !quit){ G.st.gauntWins=(G.st.gauntWins||0)+1; themeEarn("dungeon"); }
  sqFinish(!!quit, {score:`${sq.fl}/${N}`, best:sq.fl, win:top, title: top ? "🏆 You conquered The Gauntlet!" : sq.fl ? `🏰 You reached floor ${sq.fl+1}` : "🏰 Out on the first floor",
    sub: top ? `Every topic, no mistakes${sq.fifty?", and you never needed the 50:50":""}` : quit ? "Ended early" : "One wrong answer ends the climb",
    extra: first ? `<p class="gt-prize">🛡️ <b>New theme unlocked: Dungeoneer!</b> Switch to it in Progress → Themes.</p>` : top && G.st.gauntWins>1 ? `<p class="muted">You've conquered it ${G.st.gauntWins} times.</p>` : !top ? `<p class="muted">🏰 Conquer every floor to unlock the 🛡️ <b>Dungeoneer</b> theme.</p>` : ""}); }
/* ---------- 🎈 Squeaks' Balloon Dash (from the A-level site): tap to float your pet through the gap with the right answer. 3 balloons ---------- */
const DS_BOOKS=["#C62828","#1565C0","#2E7D32","#F9A825","#6A1B9A","#EF6C00","#00838F","#AD1457","#5D4037"];
function dsQ(){ if(!sq.pool.length) sq.pool=shuffle(sqCards());
  for(let k=0;k<60 && sq.pool.length;k++){ const d=sq.pool.shift(); if(!d || d.a.length>40) continue; const m=mcFor(d), right=m.opts[m.correct], wrong=shuffle(m.opts.filter((o,i)=>i!==m.correct && o.length<=40))[0];
    if(wrong){ const t=TMAP[d.t]||TMAP.Memory; return {d, q:d.q, right, wrong, tname:t.name, c:t.c}; } }
  const d=sqNextQ(false), m=sq.cur, t=TMAP[d.t]||TMAP.Memory; return {d, q:d.q, right:m.opts[m.correct], wrong:m.opts[(m.correct+1)%m.opts.length], tname:t.name, c:t.c}; }
function dashStart(){ sqBegin("dash"); Object.assign(sq, {lives:3, ds:null});
  $("#arcArea").innerHTML=`${sqTop(`<span id="dsLives" class="big" aria-label="Balloons left">🎈🎈🎈</span><span class="big" style="margin-left:10px">⭐ <span id="dsScore">0</span></span>`)}
    <div class="quiz-q ds-q" id="dsQ"><div class="tag">Get ready</div><div class="q">Tap, click or press Space to float up. Fly through the gap with the right answer!</div></div>
    <div class="ds-wrap" id="dsWrap"><canvas id="dsCv"></canvas><div class="ds-start" id="dsStart">Tap to start ▶</div></div>
    <div class="sort-fb" id="dsFb" aria-live="polite"></div><p class="arc-note" style="margin:6px 0 0">Tap or click the sky, or press Space or ↑ to float. Wrong gaps and bumps pop a balloon, and it speeds up as you go.</p>${sqQuit}`;
  const q=$("#arcQuit"); if(q) q.onclick=()=>dsEnd(true);
  dsBoot(); arcToTop(); }
document.addEventListener("keydown",e=>{ if(arc.phase!=="sq" || sq.kind!=="dash" || e.target.matches("input,textarea,button,select")) return; if(e.key===" "||e.key==="ArrowUp"){ e.preventDefault(); dsFlap(); } });
function dsFlap(){ const D=sq.ds; if(!D||D.over||arc.phase!=="sq") return; if(!D.started){ D.started=true; const st=$("#dsStart"); if(st) st.remove(); } D.vy=-D.flap; sfx("tick"); }
function dsBoot(){ const cv=$("#dsCv"), wrap=$("#dsWrap"), ctx=cv.getContext("2d"), dpr=Math.min(2,devicePixelRatio||1);
  const W=Math.max(300,Math.min(760,wrap.clientWidth||600)), H=W<560?440:400; cv.width=W*dpr; cv.height=H*dpr; cv.style.width=W+"px"; cv.style.height=H+"px"; ctx.setTransform(dpr,0,0,dpr,0,0);
  const img=new Image(); img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sqPet("ecstatic",80).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '));
  const D=sq.ds={W,H,ctx,img,x:Math.round(W*.24),y:H*.45,vy:0,g:H*3.1,flap:H*.9,walls:[],parts:[],inv:0,started:false,over:false,t:0,ground:26,cur:null,clouds:[0,1,2,3].map(()=>({x:Math.random()*W,y:20+Math.random()*H*.4,s:.5+Math.random()*.6}))};
  wrap.onpointerdown=e=>{ e.preventDefault(); dsFlap(); };
  dsWall(D); D.last=0; const id=sq.loop=(sq.loop||0)+1; sq.raf=requestAnimationFrame(t=>dsLoop(t,id)); }
function dsWall(D){ const H=D.H-D.ground, m=14, sep=34, gh=Math.min(Math.max(120,H*.33),(H-sep-2*m-30)/2), free=H-2*gh-sep-2*m, t1=Math.random()*free, t2=Math.random()*(free-t1), a=m+t1+gh/2, b=a+gh+sep+t2, q=dsQ(), rTop=Math.random()<.5;
  D.walls.push({x:D.walls.length?D.W+30:D.W*.78,w:64,gaps:[[a-gh/2,a+gh/2],[b-gh/2,b+gh/2]],q,rTop,judged:false,hit:false,books:Array.from({length:30},()=>DS_BOOKS[Math.floor(Math.random()*DS_BOOKS.length)])});
  D.cur=D.walls[D.walls.length-1]; const el=$("#dsQ"); if(el){ el.style.setProperty("--c",q.c); el.innerHTML=`<div class="tag">${esc(q.tname)}</div><div class="q">${esc(q.q)}</div>`; } }
const dsSpeed = D => D.W/5*Math.min(1.7,1+sq.score*.045);
function dsPop(D){ if(D.inv>0) return false; sq.lives--; D.inv=1.3; sfx("no"); const L=$("#dsLives"); if(L) L.textContent="🎈".repeat(Math.max(0,sq.lives))+"💥".repeat(3-Math.max(0,sq.lives));
  for(let i=0;i<14;i++) D.parts.push({x:D.x,y:D.y-48,vx:(Math.random()-.5)*260,vy:(Math.random()-.8)*260,life:.7,c:["#EF5350","#42A5F5","#FFCA28"][i%3]});
  if(sq.lives<=0){ D.over=true; setTimeout(()=>{ if(arc.phase==="sq" && sq.kind==="dash" && sq.ds===D) dsEnd(); },1100); } return true; }
function dsFb(html){ const f=$("#dsFb"); if(f){ f.innerHTML=html; clearTimeout(dsFb.t); dsFb.t=setTimeout(()=>{ if(f.isConnected) f.innerHTML=""; },2600); } }
function dsLoop(t,id){ if(arc.phase!=="sq" || sq.kind!=="dash" || id!==sq.loop || !sq.ds) return; const D=sq.ds;
  let dt=Math.min(.05,(t-(D.last||t))/1000); D.last=t; if(document.hidden || document.querySelector(".overlay") || $("#p-arcade").hidden) dt=0;   // pause when the tab or a popup is in the way
  if(dt){ D.t+=dt; const sp=dsSpeed(D), GY=D.H-D.ground;
    if(!D.started) D.y=D.H*.45+Math.sin(D.t*3)*8;
    else { D.vy+=D.g*dt; D.y+=D.vy*dt; if(D.y<66){ D.y=66; D.vy=Math.max(0,D.vy); }
      if(D.y+18>GY){ D.y=GY-18; D.vy=-D.flap*1.05; if(!D.over && dsPop(D)) dsFb(`<b>💥 Bump!</b> Mind the floor.`); }
      if(!D.over) D.walls.forEach(w=>{ w.x-=sp*dt;
        const inX=D.x+16>w.x && D.x-16<w.x+w.w, inGap=w.gaps.findIndex(([a,b])=>D.y-13>a && D.y+13<b);
        if(inX && inGap<0 && !w.hit){ w.hit=true; dsPop(D); }
        if(!w.judged && D.x>w.x+w.w/2 && w.gi===undefined) w.gi=w.gaps.findIndex(([a,b])=>D.y>a-6 && D.y<b+6);
        if(!w.judged && D.x-16>w.x+w.w){ w.judged=true; const gi=w.gi, ok=gi===(w.rTop?0:1);
          sqMark(w.q.d, ok, $("#dsWrap"));
          if(ok){ sq.score++; const sc=$("#dsScore"); if(sc) sc.textContent=sq.score; dsFb(`<b>✅ Right!</b> ${esc(w.q.right)}`); for(let i=0;i<10;i++) D.parts.push({x:w.x+w.w/2,y:(w.gaps[gi][0]+w.gaps[gi][1])/2,vx:(Math.random()-.5)*220,vy:(Math.random()-.5)*220,life:.6,c:"#FFD54F"}); }
          else { if(!w.hit) dsPop(D); dsFb(`<b>❌ It was:</b> ${esc(w.q.right)}`); }
          if(!D.over) dsWall(D); } });
      D.walls=D.walls.filter(w=>w.x+w.w>-260); }
    D.inv=Math.max(0,D.inv-dt); D.clouds.forEach(c=>{ c.x-=sp*.25*c.s*dt; if(c.x<-80){ c.x=D.W+40; c.y=20+Math.random()*D.H*.4; } });
    D.parts.forEach(p=>{ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=500*dt; p.life-=dt; }); D.parts=D.parts.filter(p=>p.life>0); }
  dsDraw(D); sq.raf=requestAnimationFrame(t2=>dsLoop(t2,id)); }
function dsWrapText(ctx,txt,maxW){ const words=String(txt).split(" "), lines=[]; let l=""; words.forEach(w=>{ const tl=l?l+" "+w:w; if(ctx.measureText(tl).width>maxW&&l){ lines.push(l); l=w; } else l=tl; }); if(l) lines.push(l); return lines.slice(0,3); }
function dsDraw(D){ const {ctx,W,H}=D, GY=H-D.ground;
  const sky=ctx.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#BFE6FF"); sky.addColorStop(1,"#EAF7FF"); ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(255,255,255,.9)"; D.clouds.forEach(c=>{ ctx.beginPath(); ctx.ellipse(c.x,c.y,34*c.s+14,12*c.s+5,0,0,7); ctx.ellipse(c.x+20*c.s,c.y-7,20*c.s+8,10*c.s+4,0,0,7); ctx.fill(); });
  ctx.fillStyle="#8BC34A"; ctx.fillRect(0,GY,W,D.ground); ctx.fillStyle="#7CB342"; for(let x=-((D.t*dsSpeed(D))%24);x<W;x+=24) ctx.fillRect(x,GY,12,5);
  D.walls.forEach(w=>{ let bi=0; const seg=(y0,y1)=>{ for(let y=y0;y<y1;y+=16){ const h=Math.min(16,y1-y); ctx.fillStyle=w.books[bi++%w.books.length]; ctx.fillRect(w.x+(bi%3)*2,y,w.w-(bi%3)*3,h-1.5); ctx.fillStyle="rgba(255,255,255,.35)"; ctx.fillRect(w.x+10+(bi%3)*2,y+4,w.w*.45,2); } };
    seg(0,w.gaps[0][0]); seg(w.gaps[0][1],w.gaps[1][0]); seg(w.gaps[1][1],GY);
    ctx.font="700 14px system-ui,sans-serif"; const sw=Math.min(190,W*.36);
    w.gaps.forEach(([a,b],gi)=>{ const txt=gi===(w.rTop?0:1)?w.q.right:w.q.wrong, lines=dsWrapText(ctx,txt,sw-16), lh=17, h=lines.length*lh+12, cy=(a+b)/2, x=w.x-sw-8, y=cy-h/2;
      ctx.fillStyle=w.judged?"rgba(255,255,255,.55)":"#FFFFFF"; ctx.strokeStyle=w.q.c; ctx.lineWidth=2.5; ctx.beginPath(); ctx.roundRect(x,y,sw,h,9); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x+sw,cy-6); ctx.lineTo(x+sw+8,cy); ctx.lineTo(x+sw,cy+6); ctx.fillStyle=w.q.c; ctx.fill();
      ctx.fillStyle=w.judged?"rgba(34,32,43,.45)":"#22202B"; ctx.textBaseline="middle"; lines.forEach((l,i)=>ctx.fillText(l,x+8,y+6+lh*i+lh/2)); }); });
  const bx=D.x, by=D.y-30, n=Math.max(0,sq.lives); [["#EF5350",-13,-26],["#42A5F5",0,-34],["#FFCA28",13,-26]].slice(0,n).forEach(([c,dx,dy])=>{ ctx.strokeStyle="#78909C"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(bx,by+10); ctx.lineTo(bx+dx,by+dy+12); ctx.stroke(); ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(bx+dx,by+dy,10,12,0,0,7); ctx.fill(); ctx.fillStyle="rgba(255,255,255,.5)"; ctx.beginPath(); ctx.ellipse(bx+dx-3,by+dy-4,2.5,3.5,0,0,7); ctx.fill(); });
  if(D.inv>0 && Math.floor(D.inv*10)%2) ctx.globalAlpha=.45;
  ctx.save(); ctx.translate(D.x,D.y); ctx.rotate(Math.max(-.35,Math.min(.5,D.vy/900))); if(D.img.complete&&D.img.naturalWidth) ctx.drawImage(D.img,-46,-40,92,69); ctx.restore(); ctx.globalAlpha=1;
  D.parts.forEach(p=>{ ctx.fillStyle=p.c; ctx.globalAlpha=Math.max(0,p.life/.7); ctx.fillRect(p.x-3,p.y-3,6,6); }); ctx.globalAlpha=1; }
function dsEnd(quit){ if(arc.phase!=="sq" || sq.kind!=="dash") return; const n=sq.score; sq.ds=null;
  sqFinish(!!quit, {score:`${n} gate${n===1?"":"s"}`, best:n, win:n>=15, title: n>=15 ? "🎈 Sky-high revision!" : n>=6 ? "🎈 Lovely flying!" : "🎈 Keep practising your floating!", sub: quit ? "Ended early" : "All 3 balloons popped"}); }
const SQ_START = {golf:golfStart, dash:dashStart, gaunt:gtStart, launch:launchStart, snack:snackStart, post:postStart, cafe:cafeStart, askno:askStart, catch:catchStart, heist:heistStart, sleep:sleepStart, hide:hideStart};
document.addEventListener("keydown",e=>{
  if(typeof tab==="undefined" || tab!=="arcade" || arc.phase!=="sq" || e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  if(sq.kind==="catch"){ if(e.key==="Enter"){ const n=$("#sqNext"); if(n){ e.preventDefault(); n.click(); } return; }
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){ e.preventDefault(); catchMove(sq.c.lane+(e.key==="ArrowLeft"?-1:1)); return; }
    const oi=optKey(e.key); if(oi>=0 && oi<3){ e.preventDefault(); catchMove(oi); } return; }
  if(sq.kind==="askno" && sq.stage==="judge" && /^[yn]$/i.test(e.key)){ const b=document.querySelector(`[data-sq="${e.key.toLowerCase()==="y"?0:1}"]:not(:disabled)`); if(b){ e.preventDefault(); b.click(); } return; }
  const oi=optKey(e.key); if(oi>=0){ const b=document.querySelector(`#arcArea [data-sq="${oi}"]:not(:disabled)`); if(b){ e.preventDefault(); b.click(); } return; }
  if(e.key==="Enter"){ const n=$("#sqNext"); if(n){ e.preventDefault(); n.click(); } } });

/* ================= PSYCH LAB: be the participant ================= */
const LAB = {
  murdock:{icon:"📋", name:"Murdock's word list", topic:"Memory", desc:"Watch 15 words, then recall as many as you can in any order. See your own serial position curve."},
  digits:{icon:"🔢", name:"Digit span and chunking", topic:"Memory", desc:"Remember long numbers, with and without chunking. Does grouping help you beat Miller's 7 ± 2?"},
  muller:{icon:"↔️", name:"The Müller-Lyer illusion", topic:"Perception", desc:"Stretch a line until it looks the same length as another. How far does the illusion fool you?"},
  bruner:{icon:"🅱️", name:"B or 13?", topic:"Perception", desc:"A quick-fire perceptual set experiment, like Bruner and Minturn's. What will you see?"},
  stroop:{icon:"🎨", name:"The Stroop test", topic:"Perception", desc:"Name the ink colour, not the word. What happens when the word and the colour don't match?"},
};
const LAB_WORDS = ["apple","bridge","candle","dolphin","engine","forest","guitar","hammer","island","jacket","kettle","ladder","marble","needle","orange","pencil","rabbit","saddle","tunnel","umbrella","violin","wallet","yacht","zebra","anchor","basket","castle","desert","feather","garden","helmet","iceberg","jungle","lemon","mirror","napkin","oyster","parrot","rocket","spider","tiger","velvet","window","button","cactus","drum","eagle","fridge","glove","honey","kite","lantern","magnet","nest","pillow","quilt","river","shovel","teapot","wheel"];
const lab = {exp:null, step:0, data:{}, timer:null};
function labMenu(){
  clearInterval(arc.timer); clearTimeout(lab.timer); arc.phase="lab"; arc.mode="lab";
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🧪 Psych Lab</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Be the participant! Take part in mini versions of classic studies, then see your own results and what they show. ${typeof faceBtn==="function"?faceBtn(4):""}</p>
    <div class="modes">${Object.entries(LAB).map(([k,x])=>{ const off=!taught(x.topic); return `<button class="mode" style="--c:${TMAP[x.topic].c}" data-lab="${k}" ${off?"disabled":""}>${(G.st.lab||{})[k]?'<span class="new" style="background:var(--good)">✓ Done</span>':""}<span class="mi">${x.icon}</span><h3>${esc(x.name)}</h3><p>${off?`🔒 Joins your games with ${esc(TMAP[x.topic].name)} on ${esc(niceDate(unlockDate(YR,x.topic)))}.`:esc(x.desc)}</p><span class="best">${esc(TMAP[x.topic].name)}</span></button>`; }).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-lab]").forEach(b=>b.onclick=()=>labStart(b.dataset.lab));
  arcToTop();
}
function labShell(inner){ const x=LAB[lab.exp]; return `<div class="arc-top"><span class="big">${x.icon} ${esc(x.name)}</span><span class="spacer"></span><button class="btn ghost" id="labBack" style="padding:7px 14px">Lab menu</button></div><div class="quiz-q lab-q" style="--c:${TMAP[x.topic].c}">${inner}</div>`; }
function labWire(){ const b=$("#labBack"); if(b) b.onclick=()=>{ clearTimeout(lab.timer); labMenu(); }; }
function labDone(xp, html){ track("game_finish", "lab: "+lab.exp);
  G.st.lab=G.st.lab||{}; G.st.lab[lab.exp]=(G.st.lab[lab.exp]||0)+1;
  if(!G.labDay || G.labDay.d!==today()) G.labDay={d:today()}; const run=G.labDay[lab.exp]=(G.labDay[lab.exp]||0)+1;
  const full=xp; xp = run===1 ? full : run<=3 ? Math.max(1,Math.round(full/5)) : 0;
  const note = run===1 ? "" : xp ? " (repeat runs today earn less)" : " (you've had today's XP for this experiment: try another one, or come back tomorrow)";
  if(xp) addXP(xp,false); checkBadges(); save();
  $("#arcArea").innerHTML=labShell(html+`<p class="muted" style="margin-top:10px">+${xp} XP${note}</p><div class="card-actions"><button class="btn" id="labAgain">Try again</button><button class="btn ghost" id="labMenuB">Another experiment</button></div>`);
  labWire(); $("#labAgain").onclick=()=>labStart(lab.exp); $("#labMenuB").onclick=labMenu; confetti(80);
}
function labStart(k){ anPlay("lab:"+k);
  clearTimeout(lab.timer); lab.exp=k; lab.step=0; lab.data={}; arc.phase="lab";
  ({murdock:labMurdock, digits:labDigits, muller:labMuller, bruner:labBruner, stroop:labStroop})[k]();
}
// --- Murdock ---
function labMurdock(){
  const words=shuffle(LAB_WORDS).slice(0,15); lab.data.words=words;
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see 15 words, one at a time. Just watch and try to remember them.</div><p class="muted">Afterwards, type all the words you can remember, in any order.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=()=>{ let i=0; const show=()=>{ if(i>=words.length) return recall();
      $("#arcArea").innerHTML=labShell(`<div class="lab-word" aria-live="assertive">${esc(words[i])}</div><p class="muted" style="text-align:center">Word ${i+1} of 15</p>`); labWire(); i++; lab.timer=setTimeout(show,1500); }; show(); };
  const recall=()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">Type every word you can remember, in any order.</div><textarea id="labIn" class="search" style="width:100%;min-height:110px" placeholder="e.g. apple, bridge, candle…"></textarea><div class="card-actions"><button class="btn" id="labOk">I'm done</button></div>`); labWire(); $("#labIn").focus();
    $("#labOk").onclick=()=>{ const got=new Set(($("#labIn").value.toLowerCase().match(/[a-z]+/g)||[])); const hit=words.map(w=>got.has(w)); const n=hit.filter(Boolean).length;
      const f=hit.slice(0,4).filter(Boolean).length, mid=hit.slice(4,11).filter(Boolean).length, l=hit.slice(11).filter(Boolean).length;
      const ushape = (f/4+l/4)/2 > mid/7;
      labDone(15+n*2, `<div class="q">You recalled <b>${n}/15</b> words.</div>
        <div class="lab-curve">${hit.map((h,i)=>`<div class="lab-bar ${i<4?"p":i>10?"r":"m"}" title="${esc(words[i])}"><i style="height:${h?100:6}%"></i><span>${i+1}</span></div>`).join("")}</div>
        <p class="muted" style="font-size:14px;margin:4px 0 10px">Position in the list → <span class="lab-key p">first 4</span> <span class="lab-key m">middle</span> <span class="lab-key r">last 4</span></p>
        <p>First 4 words: <b>${f}/4</b> · Middle 7: <b>${mid}/7</b> · Last 4: <b>${l}/4</b></p>
        <p>${ushape?"🎯 <b>Just like Murdock!</b> You remembered more from the start and end than the middle: a U-shaped serial position curve.":"Your curve isn't the classic U shape this time. That's normal for one person and one list: Murdock averaged lots of participants and lists."}</p>
        <p class="muted">Murdock explained it with the multi-store model: early words were rehearsed into <b>LTM</b> (primacy effect), and the last words were still in <b>STM</b> when you started recalling (recency effect).</p>`); };
  };
}
// --- Digit span ---
function labDigits(){
  const trials=[["u",9],["c",9],["u",10],["c",10]]; let t=0; const res=[];
  const digits=n=>Array.from({length:n},(_,i)=>i===0?1+Math.floor(Math.random()*9):Math.floor(Math.random()*10)).join("");
  const chunk=s=>s.match(/.{1,3}/g).join(" ");
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see a long number for 4 seconds. Then type it back.</div><p class="muted">Four goes: some plain, some split into chunks.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  const run=()=>{ if(t>=trials.length) return done(); const [kind,n]=trials[t], s=digits(n);
    $("#arcArea").innerHTML=labShell(`<p class="muted" style="text-align:center">Go ${t+1} of 4 · ${kind==="c"?"chunked":"not chunked"}</p><div class="lab-word lab-digits">${kind==="c"?chunk(s):s}</div>`); labWire();
    lab.timer=setTimeout(()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">Type the number you saw.</div><input id="labIn" class="search" inputmode="numeric" autocomplete="off" style="width:100%;font-size:22px;letter-spacing:2px"><div class="card-actions"><button class="btn" id="labOk">Check</button></div>`); labWire();
      const go=()=>{ const v=($("#labIn").value.match(/\d/g)||[]).join(""); let c=0; for(let i=0;i<s.length;i++) if(v[i]===s[i]) c++; res.push({kind,n,c}); t++; run(); };
      $("#labIn").focus(); $("#labOk").onclick=go; $("#labIn").onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); go(); } }; }, 4000); };
  $("#labGo").onclick=run;
  const done=()=>{ const u=res.filter(r=>r.kind==="u"), c=res.filter(r=>r.kind==="c"), su=u.reduce((a,r)=>a+r.c,0), sc=c.reduce((a,r)=>a+r.c,0), tot=u.reduce((a,r)=>a+r.n,0);
    labDone(15+su+sc, `<div class="q">Digits remembered in the right place</div>
      <div class="lab-vs"><div><b>${su}/${tot}</b><span>Not chunked</span></div><div><b>${sc}/${tot}</b><span>Chunked</span></div></div>
      <p>${sc>su?"🎯 <b>Chunking helped you!</b>":sc===su?"It came out even this time.":"Chunking didn't help you this time, but on average it does."} Miller said STM holds about <b>7 ± 2</b> items. A 9 or 10-digit number is too many single items, but grouped into chunks of three it's only 3 or 4 items.</p>
      <p class="muted">That's why phone numbers are written in chunks, like 0121 456 7890.</p>`); };
}
// --- Müller-Lyer ---
function labMuller(){
  const refs=[170,190,150]; let t=0; const errs=[];
  const line=(x1,x2,y,out)=>{ const d=out?-16:16; return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><polyline points="${x1+d},${y-13} ${x1},${y} ${x1+d},${y+13}"/><polyline points="${x2-d},${y-13} ${x2},${y} ${x2-d},${y+13}"/>`; };
  const draw=(ref,len)=>`<svg class="lab-ml" viewBox="0 0 340 170" role="img" aria-label="Two lines with arrow fins"><g stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">${line(170-ref/2,170+ref/2,50,false)}${line(170-len/2,170+len/2,125,true)}</g><text x="10" y="22" font-size="13" fill="currentColor" opacity=".6">A</text><text x="10" y="100" font-size="13" fill="currentColor" opacity=".6">B</text></svg>`;
  const run=()=>{ if(t>=refs.length) return done(); const ref=refs[t]; let len=Math.round(ref*(Math.random()<.5?.7:1.3));
    const render=()=>{ $("#arcArea").innerHTML=labShell(`<p class="muted" style="text-align:center">Go ${t+1} of 3</p><div class="q" style="text-align:center">Make line <b>B</b> the same length as line <b>A</b>.</div>${draw(ref,len)}
      <input type="range" id="mlR" min="80" max="300" value="${len}" style="width:100%" aria-label="Length of line B">
      <div class="card-actions" style="justify-content:center"><button class="btn ghost" id="mlM">− shorter</button><button class="btn ghost" id="mlP">+ longer</button><button class="btn" id="mlOk">They look the same</button></div>`); labWire();
      const upd=v=>{ len=Math.max(80,Math.min(300,v)); $(".lab-ml").outerHTML=draw(ref,len); $("#mlR").value=len; };
      $("#mlR").oninput=e=>upd(+e.target.value); $("#mlM").onclick=()=>upd(len-3); $("#mlP").onclick=()=>upd(len+3);
      $("#mlOk").onclick=()=>{ errs.push((len-ref)/ref*100); t++; run(); }; };
    render(); };
  $("#arcArea").innerHTML=labShell(`<div class="q">Two lines, two kinds of fins. Adjust the bottom line until both lines look exactly the same length.</div><p class="muted">Trust your eyes: no measuring!</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=run;
  const done=()=>{ const avg=errs.reduce((a,b)=>a+b,0)/errs.length, r=Math.round(Math.abs(avg));
    labDone(25, `<div class="q">On average you made line B <b>${r}% ${avg<0?"shorter":"longer"}</b> than line A.</div>
      <p>${avg<-3?"🎯 <b>The illusion fooled you!</b> The line with outward fins looks longer, so you made it shorter to compensate.":Math.abs(avg)<=3?"👀 <b>Eagle eyes!</b> The illusion barely fooled you.":"Interesting: you went the other way. Most people make line B shorter."}</p>
      <p class="muted"><b>Gregory's explanation:</b> the fins look like the corners of buildings. Outward fins (B) look like the inside corner of a room, far away; inward fins (A) look like the outside corner of a building, close by. Our brain applies size constancy, so the 'further away' line looks longer.</p>`); };
}
// --- B or 13 ---
function labBruner(){
  const group=Math.random()<.5?"letters":"numbers", primes=group==="letters"?["L","M","Y","A"]:["16","10","12","17"];
  const fig=`<svg class="lab-b13" viewBox="0 0 120 110" role="img" aria-label="An ambiguous figure"><g stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"><line x1="40" y1="14" x2="40" y2="96"/><path d="M50 15 Q88 13 88 34 Q88 52 60 54 Q92 56 92 76 Q92 97 50 95"/></g></svg>`;
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see five things flash up very quickly, one after another.</div><p class="muted">Watch closely, then say what the last one was.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=()=>{ let i=0; const show=()=>{ if(i<primes.length){ $("#arcArea").innerHTML=labShell(`<div class="lab-word">${primes[i]}</div>`); labWire(); i++; lab.timer=setTimeout(show,800); }
      else if(i===primes.length){ $("#arcArea").innerHTML=labShell(`<div class="lab-word">${fig}</div>`); labWire(); i++; lab.timer=setTimeout(show,450); }
      else ask(); }; show(); };
  const ask=()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">What was the last thing you saw?</div><div class="card-actions" style="justify-content:center"><button class="btn" data-b="B" style="font-size:22px;min-width:90px">B</button><button class="btn" data-b="13" style="font-size:22px;min-width:90px">13</button></div>`); labWire();
    document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{ const saw=b.dataset.b, expect=group==="letters"?"B":"13";
      labDone(20, `<div class="q">You saw <b>${saw}</b>. You were in the <b>${group}</b> group.</div><div style="text-align:center;margin:6px 0">${fig}</div>
        <p>${saw===expect?`🎯 <b>Perceptual set in action!</b> After seeing ${group}, your brain expected ${group==="letters"?"a letter":"a number"}.`:`You went against your set this time. Most people in the ${group} group see ${expect}.`}</p>
        <p class="muted">The figure is ambiguous: it can be read as a B or a 13. Bruner and Minturn found that 92% of people shown letters first saw a B, and 83% shown numbers first saw 13. <b>Expectation</b> creates a perceptual set.</p>`); }); };
}

// --- Stroop ---
function labStroop(){
  const C=[["RED","#D62828"],["BLUE","#1D4ED8"],["GREEN","#15803D"],["YELLOW","#C99700"]];
  const mk=same=>Array.from({length:10},()=>{ const w=Math.floor(Math.random()*4); let ink=w; if(!same) while(ink===w) ink=Math.floor(Math.random()*4); return {w,ink}; });
  const blocks=[["Matching",mk(true)],["Clashing",mk(false)]], res=[[],[]]; let b=0, i=0, t0=0;
  $("#arcArea").innerHTML=labShell(`<div class="q">A colour word will appear. Tap the colour of the <b>ink</b>, not the word.</div><p class="muted">Two rounds of 10: first the word and ink match, then they don't. Go as fast as you can. (On a keyboard, press 1 to 4.) If you're colour-blind this one may be tricky, so feel free to skip it.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  const show=()=>{ if(i>=10){ b++; i=0; if(b>=2) return done(); $("#arcArea").innerHTML=labShell(`<div class="q">Round 2: now the words and colours <b>don't</b> match.</div><p class="muted">Still tap the <b>ink</b> colour.</p><div class="card-actions"><button class="btn" id="labGo">Go</button></div>`); labWire(); $("#labGo").onclick=show; return; }
    const tr=blocks[b][1][i];
    $("#arcArea").innerHTML=labShell(`<p class="muted" style="text-align:center">${blocks[b][0]} round · ${i+1} of 10</p><div class="lab-word stroop-q" style="color:${C[tr.ink][1]}">${C[tr.w][0]}</div>
      <div class="stroop-btns">${C.map(([n],k)=>`<button class="btn ghost" data-st="${k}"><small>${k+1}</small> ${n.charAt(0)+n.slice(1).toLowerCase()}</button>`).join("")}</div>`); labWire();
    t0=performance.now();
    document.querySelectorAll("[data-st]").forEach(x=>x.onclick=()=>{ res[b].push({ms:performance.now()-t0, ok:+x.dataset.st===tr.ink}); i++; show(); }); };
  const key=e=>{ if(lab.exp!=="stroop" || !/^[1-4]$/.test(e.key) || e.target.matches("input,textarea")) return; const x=document.querySelector(`[data-st="${+e.key-1}"]`); if(x){ e.preventDefault(); x.click(); } };
  document.addEventListener("keydown",key); lab.stroopKey && document.removeEventListener("keydown",lab.stroopKey); lab.stroopKey=key;
  $("#labGo").onclick=show;
  const done=()=>{ document.removeEventListener("keydown",key); const avg=a=>{ const ok=a.filter(r=>r.ok).map(r=>r.ms).sort((x,y)=>x-y); return ok.length ? ok[Math.floor(ok.length/2)] : 0; };
    const m=Math.round(avg(res[0])), c=Math.round(avg(res[1])), e0=res[0].filter(r=>!r.ok).length, e1=res[1].filter(r=>!r.ok).length, diff=c-m;
    if(typeof themeEarn==="function") themeEarn("stroop");
    labDone(25, `<div class="q">Your typical time per word</div>
      <div class="lab-vs"><div><b>${(m/1000).toFixed(2)}s</b><span>Matching · ${e0} mistake${e0===1?"":"s"}</span></div><div><b>${(c/1000).toFixed(2)}s</b><span>Clashing · ${e1} mistake${e1===1?"":"s"}</span></div></div>
      <p>${diff>60?`🎯 <b>The Stroop effect!</b> You were about ${(diff/1000).toFixed(2)}s slower when the word and ink clashed.`:diff>0?"You were a little slower when they clashed: a small Stroop effect.":"No slow-down this time. Impressive! Most people are slower on the clashing round."}${e1>e0?" You also made more mistakes when they clashed.":""}</p>
      <p class="muted">Reading is so practised that it happens automatically. When the word says one colour and the ink shows another, your brain has to block the word before it can name the ink, and that takes time. It's a good example of <b>top-down processing</b> getting in the way: what you know (how to read) affects what you perceive.</p>`); };
}

/* ================= PSYCHLE (daily key term) ================= */
const PSY_WORDS = (()=>{ const seen=new Set(); return TERMS.filter(x=>taught(x.t) && !heldItem(x.t, x.term+" "+x.def) && /^[a-z]{5,8}$/i.test(x.term) && !seen.has(x.term.toLowerCase()) && seen.add(x.term.toLowerCase())); })();
const psyNo = () => dayNum(today())-dayNum("2026-11-01")+1;
const PSY_ORDER = shuffleR(PSY_WORDS, rngFrom("psychle-order-v1"));
function psyToday(){ const n=psyNo(); return PSY_ORDER[((n%PSY_ORDER.length)+PSY_ORDER.length)%PSY_ORDER.length]; }
function psyState(){ G.psychle=G.psychle||{}; return G.psychle[today()] = G.psychle[today()] || {g:[], done:false, won:false}; }
function psyMarks(guess, ans){
  const g=guess.split(""), a=ans.split(""), res=g.map(()=>"b"), left={};
  a.forEach((ch,i)=>{ if(g[i]===ch) res[i]="g"; else left[ch]=(left[ch]||0)+1; });
  g.forEach((ch,i)=>{ if(res[i]!=="g" && left[ch]){ res[i]="y"; left[ch]--; } });
  return res;
}
/* ---- Rare Find: a new round every Monday and Thursday. 7 prompts; type any right answer; rarer answers dig deeper ---- */
// each answer: "main|other accepted spellings"
const RARE = [
  // Memory
  {t:"Memory", q:"Name a type of encoding", a:["visual","acoustic","semantic"]},
  {t:"Memory", q:"Name a type of long-term memory", a:["episodic","semantic","procedural"]},
  {t:"Memory", q:"Name a store in the multi-store model of memory", a:["sensory register|sensory memory|sensory store","short-term memory|stm|short term store","long-term memory|ltm|long term store"]},
  {t:"Memory", q:"Name one of the three processes of memory", a:["encoding","storage","retrieval"]},
  {t:"Memory", q:"Name a researcher from the Memory topic", a:["Murdock","Bartlett","Atkinson|atkinson and shiffrin","Shiffrin","Miller","Godden|godden and baddeley","Baddeley","Tulving","Loftus|loftus and palmer"]},
  {t:"Memory", q:"Name a factor that affects the accuracy of memory", a:["interference","context|context dependent|context dependent memory","false memories|false memory","schemas|schema","leading questions|leading question"]},
  {t:"Memory", q:"Name a type of interference", a:["proactive|proactive interference","retroactive|retroactive interference"]},
  {t:"Memory", q:"Name something you'd see in a serial position curve", a:["primacy effect|primacy","recency effect|recency","asymptote"]},
  {t:"Memory", q:"Name a change Bartlett found in how stories were recalled", a:["shortening|shorter|shortened","rationalisation|rationalization|rationalised","familiarisation|anglicisation|anglicised|westernised|familiar","omission|omissions|left out details","confabulation"]},
  // Perception
  {t:"Perception", q:"Name a monocular depth cue", a:["height in plane|height in the visual field|relative height","relative size","occlusion|overlap|superimposition","linear perspective","texture gradient","motion parallax"]},
  {t:"Perception", q:"Name a binocular depth cue", a:["retinal disparity|binocular disparity","convergence"]},
  {t:"Perception", q:"Name a visual illusion", a:["Muller-Lyer|muller lyer|mueller lyer","Ponzo|ponzo illusion","Ames room","Kanizsa triangle|kanizsa","Rubin's vase|rubin vase|rubins vase","Necker cube","Ebbinghaus|ebbinghaus illusion","Fraser spiral"]},
  {t:"Perception", q:"Name a cause of visual illusions", a:["ambiguity|ambiguous figures","misinterpreted depth cues|misinterpreted depth|misleading depth cues","fiction","size constancy","context"]},
  {t:"Perception", q:"Name a factor that affects perceptual set", a:["expectation|expectations","motivation","emotion|emotions","culture"]},
  {t:"Perception", q:"Name a researcher from the Perception topic", a:["Gibson","Gregory","Bruner|bruner and minturn","Minturn","Gilchrist|gilchrist and nesberg","Nesberg","Hudson","Walk|gibson and walk"]},
  {t:"Perception", q:"Name a term from Gibson's direct theory of perception", a:["motion parallax","optic flow|optic flow patterns","affordances|affordance","texture gradient","height in the visual field|height in plane","invariants"]},
  {t:"Perception", q:"Name a type of perceptual constancy", a:["size constancy|size","shape constancy|shape","colour constancy|color constancy|colour","brightness constancy|lightness constancy"]},
  // Development
  {t:"Development", q:"Name one of Piaget's stages of development", a:["sensorimotor","pre-operational|preoperational","concrete operational|concrete","formal operational|formal"]},
  {t:"Development", q:"Name a key idea from Piaget's theory", a:["schema|schemas","assimilation","accommodation","equilibrium|equilibration","object permanence","conservation","egocentrism|egocentric","reversibility","centration","animism"]},
  {t:"Development", q:"Name a researcher from the Development topic", a:["Piaget","Dweck","Willingham","McGarrigle|mcgarrigle and donaldson","Donaldson","Hughes","Gunderson","Hebb"]},
  {t:"Development", q:"Name a part of the developing brain", a:["brain stem|brainstem","thalamus","cerebellum","cortex|cerebral cortex","neurons"]},
  {t:"Development", q:"Name something Piaget tested children's conservation of", a:["number","volume|liquid","mass","length","area"]},
  {t:"Development", q:"Name an idea linked to Dweck's mindset theory", a:["growth mindset","fixed mindset","effort","praise|process praise|praising effort","self-efficacy|self efficacy","ability","learning from mistakes|mistakes"]},
  // Research methods
  {t:"RM", q:"Name a type of experiment", a:["laboratory|lab|laboratory experiment","field|field experiment","natural|natural experiment","quasi|quasi experiment"]},
  {t:"RM", q:"Name an experimental design", a:["independent groups|independent measures","repeated measures","matched pairs"]},
  {t:"RM", q:"Name a sampling method", a:["random","opportunity","systematic","stratified","volunteer|self-selected|self selected"]},
  {t:"RM", q:"Name a type of variable", a:["independent variable|independent|iv","dependent variable|dependent|dv","extraneous variable|extraneous","confounding variable|confounding","co-variable|covariable|co variable"]},
  {t:"RM", q:"Name an ethical issue in psychology research", a:["informed consent|consent","deception","right to withdraw|withdrawal|withdraw","confidentiality","protection from harm|harm","debriefing|debrief","privacy"]},
  {t:"RM", q:"Name a measure of central tendency", a:["mean","median","mode"]},
  {t:"RM", q:"Name a measure of dispersion", a:["range","standard deviation|sd"]},
  {t:"RM", q:"Name a way of displaying data", a:["bar chart|bar graph","histogram","scatter diagram|scattergram|scatter graph|scatter plot","frequency table|tally chart","line graph","pie chart","normal distribution|bell curve"]},
  {t:"RM", q:"Name a research method that isn't an experiment", a:["interview|interviews","questionnaire|questionnaires|survey","observation|observations","case study|case studies","correlation|correlational study","content analysis"]},
  {t:"RM", q:"Name a type of data", a:["quantitative","qualitative","primary","secondary"]},
  {t:"RM", q:"Name a type of hypothesis", a:["null|null hypothesis","alternative|experimental|alternative hypothesis","directional|one-tailed|one tailed","non-directional|two-tailed|two tailed|nondirectional"]},
  {t:"RM", q:"Name a type of observation", a:["naturalistic","controlled","covert","overt","participant","non-participant|non participant"]},
  {t:"RM", q:"Name a type of correlation", a:["positive","negative","no correlation|zero correlation|zero|none"]},
  {t:"RM", q:"Name a type of question or interview", a:["open|open question|open questions","closed|closed question|closed questions","structured","unstructured","semi-structured|semi structured"]},
  {t:"RM", q:"Name a way researchers control a study", a:["counterbalancing","randomisation|randomization","standardisation|standardised procedures|standardization","random allocation","control group","single blind","double blind"]},
  {t:"RM", q:"Name a source of bias in research", a:["researcher bias|experimenter bias|investigator effects|investigator bias","demand characteristics","social desirability|social desirability bias","sampling bias|sample bias|biased sample","order effects","observer bias"]},
  {t:"RM", q:"Name a type of reliability or validity", a:["test-retest|test retest","inter-rater|inter rater|inter-observer|inter observer","ecological validity|ecological","internal validity|internal","external validity|external","population validity|population","face validity"]},
  // Social influence
  {t:"Social influence", q:"Name a factor that affects conformity", a:["group size","anonymity","task difficulty|difficulty of task","unanimity","personality","expertise","culture","self-esteem|self esteem","locus of control"]},
  {t:"Social influence", q:"Name a factor that affects obedience", a:["uniform","proximity|distance","location|setting|surroundings","legitimacy of authority|legitimate authority|authority|status","authoritarian personality|personality","culture","agentic state"]},
  {t:"Social influence", q:"Name a researcher from the Social influence topic", a:["Asch","Milgram","Adorno","Bickman","Piliavin","Zimbardo","Darley|darley and latane","Latane","Le Bon|lebon","Reicher","Mann","Rotter","Hofling"]},
  {t:"Social influence", q:"Name a factor that affects bystander intervention", a:["presence of others|number of bystanders|bystanders","diffusion of responsibility","cost of helping|cost","similarity to the victim|similarity","competence|expertise","mood","culture"]},
  {t:"Social influence", q:"Name a factor that affects crowd or collective behaviour", a:["deindividuation","social loafing","culture","personality","morality|moral strength","anonymity"]},
  {t:"Social influence", q:"Name a type of conformity or social influence", a:["normative|normative social influence","informational|informational social influence","compliance","internalisation|internalization","identification","obedience","minority influence"]},
  {t:"Social influence", q:"Name an explanation of obedience", a:["agency theory|agency","agentic state","autonomous state","legitimacy of authority|legitimate authority","authoritarian personality","social impact theory"]},
  // Language
  {t:"Language, thought & communication", q:"Name a function of animal communication", a:["survival","reproduction|attracting a mate|mating","territory|defending territory","food|finding food|food sources"]},
  {t:"Language, thought & communication", q:"Name something human language has that animal communication doesn't", a:["displacement","creativity|productivity","multi-channel|multichannel","open system|open","planning ahead|plan ahead"]},
  {t:"Language, thought & communication", q:"Name a type of non-verbal communication", a:["eye contact","body language","posture","gestures|gesture","touch","personal space","facial expressions|facial expression","paralinguistics|tone of voice"]},
  {t:"Language, thought & communication", q:"Name a factor that affects personal space", a:["culture","status","gender","personality","familiarity"]},
  {t:"Language, thought & communication", q:"Name a researcher from the Language topic", a:["Piaget","Sapir|sapir whorf|sapir-whorf","Whorf","von Frisch|frisch|karl von frisch","Yuki","Darwin","Kendon","Fisher","Argyle","Sommer","Bowlby"]},
  {t:"Language, thought & communication", q:"Name a function of eye contact", a:["regulating conversation|regulate conversation|turn-taking|turn taking","signalling attraction|attraction","expressing emotion|emotion|emotions"]},
  {t:"Language, thought & communication", q:"Name a bee dance von Frisch described", a:["round dance|round","waggle dance|waggle"]},
  {t:"Language, thought & communication", q:"Name an example of body language", a:["open posture","closed posture","postural echo|mirroring","crossed arms|folded arms","gestures|gesture","touch"]},
  // Brain
  {t:"Brain & neuropsychology", q:"Name a lobe of the brain", a:["frontal","parietal","temporal","occipital"]},
  {t:"Brain & neuropsychology", q:"Name a type of neuron", a:["sensory","relay","motor"]},
  {t:"Brain & neuropsychology", q:"Name a part of a neuron", a:["dendrites|dendrite","cell body|soma","axon","myelin sheath|myelin","nucleus","axon terminal|axon terminals|terminal buttons|terminal button","nodes of ranvier|node of ranvier"]},
  {t:"Brain & neuropsychology", q:"Name a specialised area of the brain", a:["Broca's area|broca|brocas area","Wernicke's area|wernicke|wernickes area","motor area|motor cortex","somatosensory area|somatosensory cortex","visual area|visual cortex","auditory area|auditory cortex","interpretive cortex"]},
  {t:"Brain & neuropsychology", q:"Name a type of brain scan", a:["CT|ct scan|cat scan|cat","PET|pet scan","fMRI|fmri scan","MRI|mri scan"]},
  {t:"Brain & neuropsychology", q:"Name a part of the nervous system", a:["central nervous system|cns","peripheral nervous system|pns","somatic|somatic nervous system","autonomic|autonomic nervous system","sympathetic|sympathetic nervous system","parasympathetic|parasympathetic nervous system","spinal cord","brain"]},
  {t:"Brain & neuropsychology", q:"Name a change in the body during fight or flight", a:["increased heart rate|faster heart rate|heart rate","faster breathing|increased breathing|breathing rate","dilated pupils|pupils dilate|pupil dilation","sweating","digestion slows|slower digestion|reduced digestion","muscles tense|muscle tension","dry mouth|less saliva","adrenaline released|adrenaline"]},
  {t:"Brain & neuropsychology", q:"Name a researcher from the Brain & neuro topic", a:["Penfield","Tulving","Hebb","James|james lange|james-lange","Lange","Broca","Wernicke"]},
  {t:"Brain & neuropsychology", q:"Name a neurotransmitter", a:["serotonin","dopamine","adrenaline","noradrenaline","GABA","acetylcholine","glutamate"]},
  {t:"Brain & neuropsychology", q:"Name something involved in synaptic transmission", a:["synapse","vesicles|vesicle","neurotransmitter|neurotransmitters","receptor sites|receptor site|receptors","synaptic gap|synaptic cleft","action potential","excitation","inhibition","summation"]},
  // Psychological problems
  {t:"Psychological problems", q:"Name a symptom of depression", a:["low mood|sadness","loss of interest|anhedonia","fatigue|tiredness|low energy","sleep problems|insomnia|sleeping too much","change in appetite|appetite|weight change","low self-esteem|low self esteem","suicidal thoughts","poor concentration|concentration","guilt","worthlessness"]},
  {t:"Psychological problems", q:"Name a characteristic of addiction", a:["cravings|craving","tolerance","withdrawal","loss of control","continued use despite harm|persisting despite harm","neglecting other activities"]},
  {t:"Psychological problems", q:"Name a treatment for depression", a:["antidepressants|ssris|ssri|drugs","CBT|cognitive behavioural therapy|cognitive behavioral therapy","exercise"]},
  {t:"Psychological problems", q:"Name a treatment for addiction", a:["aversion therapy","self-management|self management","self-help groups|self help groups|self-help group","12-step programme|12 step|twelve step","alcoholics anonymous|aa"]},
  {t:"Psychological problems", q:"Name an explanation of depression", a:["low serotonin|serotonin","negative triad","negative schemas|schemas","negative attributional style|attributional style","genetics|genes"]},
  {t:"Psychological problems", q:"Name an explanation of addiction", a:["genetic vulnerability|genetics|genes|heredity","peer influence|peers","diathesis-stress|diathesis stress","social learning"]},
  {t:"Psychological problems", q:"Name one of Jahoda's criteria for ideal mental health", a:["positive self-attitude|positive attitude to self|self-attitudes|self attitude","self-actualisation|self actualisation|personal growth|growth","integration|resistance to stress","autonomy","accurate perception of reality|perception of reality","environmental mastery|mastery of the environment|mastery"]},
  {t:"Psychological problems", q:"Name a researcher from the Psychological problems topic", a:["Wiles","Kaij","Beck","Jahoda","Seligman","Kendler","Walsh","McCrone"]},
  {t:"Psychological problems", q:"Name one part of Beck's negative triad", a:["self|the self","world|the world","future|the future"]},
  {t:"Psychological problems", q:"Name an effect of mental health problems on a person or on society", a:["relationships","coping","physical health","social care|cost of social care","crime","economy|economic cost|cost","isolation","stigma"]},
];
const RARE_ORDER = shuffleR(RARE.map((p,i)=>i), rngFrom("rare-order-v1"));
const RARE_SECS = 20;
const rareNorm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/'s\b/g,"s").replace(/\bet al\b/g," ").replace(/[^a-z0-9]+/g," ").replace(/\b(the|a|an|and)\b/g," ").replace(/\s+/g,"");
/** Which round today belongs to: rounds start on Mondays and Thursdays. */
function rareRound(dt){ const d=new Date((dt||today())+"T12:00:00"), sinceMon=(d.getDay()+6)%7, back=sinceMon>=3?sinceMon-3:sinceMon;
  const s=new Date(d); s.setDate(d.getDate()-back); const start=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;
  const nx=new Date(s); nx.setDate(s.getDate()+(sinceMon>=3?4:3));
  if(dayNum(start)<dayNum("2026-11-30")) return {n:1, key:"2026-11-23", next:"Monday"};   // round 1 runs from launch until Monday 30 November
  return {n:Math.round((dayNum(start)-dayNum("2026-11-30"))*2/7)+2, key:start, next:nx.toLocaleDateString("en-GB",{weekday:"long"})}; }
function rarePrompts(){ const r=rareRound(); if(G.rare && G.rare.k===r.key && G.rare.qs){ const got=G.rare.qs.map(q=>RARE.find(p=>p.q===q)).filter(Boolean); if(got.length) return got; }
  const out=[], L=RARE_ORDER.length, lock=stageInfo().locked;
  for(let j=0; out.length<7 && j<L; j++){ const p=RARE[RARE_ORDER[((r.n*7+j)%L+L)%L]]; if(!NOT_YET.has(p.t) && !lock.has(p.t)) out.push(p); }
  return out; }
let RARE_FREQ=null;
/** How rare an answer is: the less our own cards mention it, the more it's worth (10 to 100 points). */
function rareScores(p){
  if(!RARE_FREQ) RARE_FREQ=" "+DATA.map(d=>((d.q||"")+" "+(d.a||"")).toLowerCase()).join(" \n ")+" ";
  const text=RARE_FREQ;
  const f=p.a.map(a=>{ let m=0; a.split("|").forEach(v=>{ const w=v.toLowerCase().trim(); if(w.length<2) return; const re=new RegExp("(^|[^a-z])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)","g"); m=Math.max(m,(text.match(re)||[]).length); }); return m; });
  const lo=Math.min(...f), hi=Math.max(...f);
  return f.map(x=> hi===lo ? 50 : Math.round(10+90*(1-Math.log(1+x-lo)/Math.log(1+hi-lo)))); }
const rareMemo={};
function rareScoresFor(p){ return rareMemo[p.q] || (rareMemo[p.q]=rareScores(p)); }
const RARE_TIERS=[[80,"Ultra rare","💎","#7B2FF7"],[55,"Rare","💜","#B04BD6"],[30,"Uncommon","🔵","#2563EB"],[0,"Common","⚪","#6B7280"]];
const rareTier = pts => RARE_TIERS.find(t=>pts>=t[0]);
const RARE_ZONES=[[0,"🌊 Conscious mind"],[700,"🌫️ Preconscious"],[1500,"🌑 Unconscious"],[2500,"🔥 The deepest depths"]];
const rareZone = m => RARE_ZONES.filter(z=>m>=z[0]).pop()[1];
function rareMatch(p, typed){
  const t=rareNorm(typed); if(t.length<2) return -1;
  for(let i=0;i<p.a.length;i++) for(const v of p.a[i].split("|")){ const n=rareNorm(v); if(!n) continue;
    if(t===n) return i;
    const tol=n.length>=8?2:n.length>=5?1:0; if(tol && Math.abs(t.length-n.length)<=tol && lev(t,n)<=tol) return i;
    if(n.length>=5 && t.includes(n) && t.length<=n.length+10) return i; }
  return -1; }
function rareState(){ const r=rareRound(); if(!G.rare || G.rare.k!==r.key){ G.rare={k:r.key, n:r.n, i:0, res:[], done:false, t0:0}; G.rare.qs=rarePrompts().map(p=>p.q); } else if(!G.rare.qs) G.rare.qs=rarePrompts().map(p=>p.q); return G.rare; }
function rareStart(){ anPlay("rare"); clearInterval(arc.timer); arc.phase="rare"; arc.mode="rare"; const st=rareState();
  if(st.t0 && !st.done && st.res.length===st.i && Date.now()-st.t0>(RARE_SECS+2)*1000) rareSubmit(true, true);   // left mid-question: that one counts as missed
  rareRender(); arcToTop(); }
const rareMetres = st => st.res.reduce((t,r)=>t+r.pts*5,0);
function rareGauge(m){ const pct=Math.min(100, m/3500*100);
  return `<div class="rare-gauge" aria-label="Depth ${m} metres"><div class="rg-water"><i style="height:${pct}%;--w:${pct}%"></i>${RARE_ZONES.map(z=>`<span style="top:${z[0]/3500*100}%">${z[1].split(" ")[0]}</span>`).join("")}</div><b>${m.toLocaleString()} m</b><small>${esc(rareZone(m).replace(/^\S+\s/,""))}</small></div>`; }
function rareRender(){
  const st=rareState(), ps=rarePrompts(), r=rareRound(), m=rareMetres(st);
  clearInterval(arc.timer);
  const head=`<div class="arc-top"><span class="big">💎 Rare Find #${r.n}</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>`;
  if(st.done || st.i>=ps.length){
    if(!st.done) rareFinish(st, ps);
    $("#arcArea").innerHTML=`${head}<div class="rare-wrap">${rareGauge(m)}<div class="rare-main">
      <h3 style="margin:0">You dug ${m.toLocaleString()} metres!</h3><p class="muted" style="margin:4px 0 12px">Deepest zone: <b>${esc(rareZone(m))}</b>${G.st.rareBest?` · Your record: ${G.st.rareBest.toLocaleString()} m`:""}</p>
      <ul class="results">${st.res.map((x,i)=>{ const p=ps[i]; if(!p) return ""; const tr=x.pts?rareTier(x.pts):null; return `<li class="${x.pts?"ok":"no"}"><b>${esc(p.q)}</b><div class="ans">${x.pts?`${esc(x.typed)} · ${tr[2]} ${tr[1]} · ${x.pts*5} m`:(x.typed?`“${esc(x.typed)}” wasn't on the list`:"No answer")}</div></li>`; }).join("")}</ul>
      <div class="share">${esc(rareShare(st))}</div>
      <div class="card-actions" style="justify-content:center"><button class="btn ghost" id="rareCopy">Copy result</button></div>
      <p class="muted" style="text-align:center">New round on ${r.next}. Rounds start every Monday and Thursday.</p></div></div>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    const c=$("#rareCopy"); if(c) c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(rareShare(st)).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
    return;
  }
  const p=ps[st.i], t=TMAP[p.t], answered=st.res.length>st.i;
  let body;
  if(!answered){
    if(!st.t0) { st.t0=Date.now(); save(); }
    body=`<p class="rare-q">${esc(p.q)}</p>
      <div class="rare-in"><input id="rareIn" class="search" maxlength="40" autocomplete="off" placeholder="Type any right answer…" aria-label="Your answer"><button class="btn" id="rareGo">Dig<kbd>Enter</kbd></button></div>
      <div class="rare-time"><i id="rareBar"></i></div>
      <p class="muted" style="font-size:13px;margin:6px 0 0">One answer only. The rarer it is, the deeper you dig. Spelling slips are fine.</p>`;
  } else {
    const x=st.res[st.i], sc=rareScoresFor(p), order=p.a.map((a,i)=>i).sort((a,b)=>sc[b]-sc[a]), tr=x.pts?rareTier(x.pts):null;
    body=`<p class="rare-q">${esc(p.q)}</p>
      <div class="rare-fb ${x.pts?"ok":"no"}">${x.pts?`<b>✓ ${esc(p.a[x.hit].split("|")[0])}</b> <span class="rare-tier" style="--tc:${tr[3]}">${tr[2]} ${tr[1]}</span> <b>+${x.pts*5} m</b>`:(x.typed?`<b>“${esc(x.typed)}” isn't on our list.</b> No metres this time.`:`<b>⏰ Time's up!</b> No metres this time.`)}</div>
      <p class="muted" style="margin:10px 0 6px;font-size:14px">All the answers we'd accept, rarest first:</p>
      <div class="rare-chips">${order.map(i=>{ const tt=rareTier(sc[i]); return `<span class="rare-chip ${x.hit===i?"mine":""}" style="--tc:${tt[3]}" title="${tt[1]}">${tt[2]} ${esc(p.a[i].split("|")[0])} <small>${sc[i]*5} m</small></span>`; }).join("")}</div>
      <div class="card-actions" style="justify-content:flex-end"><button class="btn" id="rareNext">${st.i<ps.length-1?"Next prompt":"See how deep you got"}<kbd>Enter</kbd></button></div>`;
  }
  $("#arcArea").innerHTML=`${head}<div class="rare-wrap">${rareGauge(m)}<div class="rare-main">
    <div class="tag"><span style="color:${t.c};font-weight:700">${esc(t.name)}</span> <span class="muted">Prompt ${st.i+1} of ${ps.length}</span></div>${body}</div></div>`;
  $("#arcMenu").onclick=()=>{ clearInterval(arc.timer); arc.phase="menu"; renderArcade(); };
  if(!answered){
    const inp=$("#rareIn"); inp.focus({preventScroll:true});
    inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); rareSubmit(false); } };
    $("#rareGo").onclick=()=>rareSubmit(false);
    const tick=()=>{ const left=RARE_SECS-(Date.now()-st.t0)/1000, b=$("#rareBar"); if(b) b.style.width=Math.max(0,left/RARE_SECS*100)+"%"; if(b) b.classList.toggle("low", left<6); if(left<=0) rareSubmit(true); };
    tick(); arc.timer=setInterval(tick, 100);
  } else { const nx=$("#rareNext"); nx.focus({preventScroll:true}); nx.onclick=()=>{ st.i++; st.t0=0; save(); rareRender(); }; }
}
function rareSubmit(timeout, quiet){
  const st=rareState(), ps=rarePrompts(), p=ps[st.i]; if(!p || st.res.length>st.i) return; clearInterval(arc.timer);
  const inp=$("#rareIn"), typed=(!quiet && inp ? inp.value : "").trim().slice(0,40);
  if(!timeout && !typed){ if(inp){ inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); } arc.timer=setInterval(()=>{ const left=RARE_SECS-(Date.now()-st.t0)/1000, b=$("#rareBar"); if(b) b.style.width=Math.max(0,left/RARE_SECS*100)+"%"; if(left<=0) rareSubmit(true); },100); return; }
  const hit=rareMatch(p, typed), pts=hit>=0?rareScoresFor(p)[hit]:0;
  st.res.push({typed, hit, pts}); save();
  if(!quiet){ try{ fxStudy(); }catch(e){} anAnswer("rare", hit>=0); sfx(hit>=0?(pts>=80?"lvl":"ok"):"no"); if(pts>=80) confetti(90); rareRender(); }
}
function rareFinish(st, ps){
  st.done=true; const m=rareMetres(st), got=st.res.filter(x=>x.pts).length;
  G.st.rareRounds=(G.st.rareRounds||0)+1; if(m>(G.st.rareBest||0)) G.st.rareBest=m;
  if(st.res.some(x=>x.pts>=80)) G.flags.rareGem=1;
  addXP(10+Math.round(m/25), false); G.hist[today()]=(G.hist[today()]||0)+1;
  track("game_finish", `rare find: ${m} m, ${got}/${ps.length}`); save(); checkBadges();
}
function rareShare(st){ return `💎 Rare Find #${rareRound().n} · ${rareMetres(st).toLocaleString()} m\n`+st.res.map(x=>x.pts?rareTier(x.pts)[2]:"⬛").join(""); }

/* ---- Escape room: a new room every Monday, five locks, beat the clock ---- */
const ESC_ROOMS = [
 {t:"Memory", icon:"🧠", name:"The Memory Vault", story:"You've been locked in Professor Squeaks' memory vault. Crack five locks before your short-term memory fades…", locks:[
  {k:"code", q:"The keypad needs two numbers side by side: how many divers took part in Godden and Baddeley's study, then how many participants Loftus and Pickrell used.", a:"1824", hint:"Divers: between 15 and 20. Loftus and Pickrell: two dozen."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Getting information back out of a memory store","Memory for personal experiences, which is time-stamped","The surroundings that can act as a cue to recall","How short-term memory mainly encodes information","Bartlett: details left out so the story gets shorter","The store that prolonged rehearsal sends information to (two words)"], a:"RECALL", hint:"Retrieval, Episodic…"},
  {k:"order", q:"Put the multi-store model in the right order to open the door.", items:["Sensory register","Paying attention","Short-term memory","Prolonged rehearsal","Long-term memory"]},
  {k:"match", q:"Connect each researcher to their study to power the lift.", pairs:[["Bartlett","War of the Ghosts"],["Murdock","Serial position curve"],["Godden and Baddeley","Divers and context"],["McGeoch and McDonald","Interference"],["Loftus and Pickrell","Lost in the mall"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["STM lasts about 18–30 seconds","Bartlett used 20 Cambridge students","Murdock found words in the middle of a list were recalled best","Procedural memory is non-declarative"], a:2}]},
 {t:"Social influence", icon:"⚡", name:"Milgram's Lab", story:"The experimenter has locked the lab. 'The experiment requires that you continue…' Find your way out.", locks:[
  {k:"code", q:"The shock-generator dial: the % of Milgram's participants who went to 450V, then how many participants he tested.", a:"6540", hint:"Two-thirds went all the way. He tested 40 men."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Researcher who asked people to judge line lengths","Situational factor: how many people are in the group (two words)","Dispositional factor: knowing a lot about the task","Conforming to be liked and accepted (… social influence)","Situational factor: how hard the task is (two words)"], a:"AGENT", hint:"Asch, Group size…"},
  {k:"order", q:"Put Milgram's procedure in order.", items:["A rigged draw makes the participant the teacher","The learner is strapped into a chair in the next room","A wrong answer gets a 15V shock","Shocks rise in 15V steps","The experimenter uses prods: 'Please continue'"]},
  {k:"match", q:"Connect each researcher to what they studied.", pairs:[["Asch","Conformity to wrong line judgements"],["Milgram","Obedience to authority"],["Piliavin","Helping on the New York subway"],["Adorno","The authoritarian personality"],["Zimbardo","Deindividuation (hoods)"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["75% of Asch's participants conformed at least once","Piliavin's cane victim was helped 95% of the time","Milgram's participants were all women","Agency theory says people obey as agents of authority"], a:2}]},
 {t:"Perception", icon:"👁️", name:"The Illusion Gallery", story:"The gallery doors have vanished. Nothing here is quite what it seems…", locks:[
  {k:"code", q:"How many students took part in Bruner and Minturn's study, then how many in McGinnies' study?", a:"2416", hint:"Bruner and Minturn: two dozen. McGinnies: fewer than 20."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Gibson's theory of perception is called the … theory","The factor affecting perceptual set that Bruner and Minturn studied","The illusion with two lines between converging lines","Depth cue: things look smoother further away (two words)","Researcher who showed a hunter, antelope and elephant"], a:"DEPTH", hint:"Direct, Expectation…"},
  {k:"order", q:"Put Gilchrist and Nesberg's procedure in order.", items:["One group goes without food","Pictures of meals are shown at a set brightness","Each picture is shown again, but dimmer","Participants turn a knob until it looks as bright as before","Hungry participants rate the food as brighter"]},
  {k:"match", q:"Match each illusion to how it tricks you.", pairs:[["Müller-Lyer","Fins make equal lines look different lengths"],["Ames room","People look different sizes in a trapezoid room"],["Kanizsa triangle","You see a shape that isn't there"],["Rubin's vase","A vase or two faces"],["Ponzo","Equal lines between converging lines"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["Gibson's theory is bottom-up","Gregory says perception uses inference","Hudson found unschooled participants were better at seeing depth","Bruner and Minturn's figure could be read as B or 13"], a:2}]},
 {t:"Brain & neuropsychology", icon:"🧬", name:"The Brain Ward", story:"The ward is in lockdown. Your neurons need to fire fast to get you out…", locks:[
  {k:"code", q:"Three digits: the number of lobes in the cortex, the number of people in Tulving's sample, then how many trials each of them did.", a:"468", hint:"Frontal, parietal, temporal, occipital. Tulving had 6 people, 4 + 4 trials each."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["The area in the left frontal lobe for producing speech","The neuron that connects sensory and motor neurons","The nervous system that controls automatic functions","A neurotransmitter effect that makes firing less likely","A chemical messenger that crosses the synapse"], a:"BRAIN", hint:"Broca, Relay…"},
  {k:"order", q:"Put synaptic transmission in order.", items:["An electrical impulse travels down the axon","The impulse reaches the axon terminal","Vesicles release neurotransmitters","Neurotransmitters cross the synapse","They bind to receptor sites on the next neuron"]},
  {k:"match", q:"Match each part of the brain to its job.", pairs:[["Occipital lobe","Vision"],["Temporal lobe","Hearing and language"],["Parietal lobe","Touch, heat and pain"],["Frontal lobe","Planning and voluntary movement"],["Cerebellum","Balance and coordination"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["The sympathetic nervous system triggers fight or flight","Penfield's patients were awake during surgery","Tulving found semantic memories at the front of the brain","Motor neurons carry messages from the CNS to muscles"], a:2}]},
 {t:"Development", icon:"🧸", name:"Piaget's Playroom", story:"Naughty teddy has hidden the key and locked you in the playroom…", locks:[
  {k:"code", q:"How many children took part in Hughes' policeman doll study, then what % hid the doll correctly?", a:"3090", hint:"30 children from Edinburgh; nearly all of them got it right."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Piaget's 'packet of knowledge' built from experience","Piaget's task with three model mountains (first word)","Adding new information to an existing schema","Dweck's mindset that says ability can improve","Only seeing the world from your own point of view"], a:"STAGE", hint:"Schema, Three…"},
  {k:"order", q:"Put Piaget's stages in order.", items:["Sensorimotor","Pre-operational","Concrete operational","Formal operational"]},
  {k:"match", q:"Match each researcher to their study or idea.", pairs:[["Hughes","Policeman doll"],["McGarrigle and Donaldson","Naughty teddy"],["Dweck","Fixed and growth mindsets"],["Willingham","Retrieval practice, not learning styles"],["Piaget","Three mountains task"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["With naughty teddy, 62% of children conserved","Object permanence develops in the sensorimotor stage","Someone with a fixed mindset sees failure as a chance to learn","The cerebellum has formed by week 15 of pregnancy"], a:2}]},
 {t:"RM", icon:"📊", name:"The Research Archive", story:"The archive's security system has kicked in. Only a researcher can get out…", locks:[
  {k:"code", q:"The scores are 2, 4, 4, 6, 9. Enter the mode, then the median, then the range.", a:"447", hint:"Mode = most common. Median = middle score. Range = highest − lowest."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["A sample of people who choose to take part","A general statement of what a study is investigating","A study that follows the same people for a long time","A design where different people do each condition (… groups)","Telling participants the true aim at the end"], a:"VALID", hint:"Volunteer, Aim…"},
  {k:"order", q:"Put planning a study in order.", items:["Write an aim","Write a hypothesis","Choose a sample","Run a pilot study","Collect and analyse the data"]},
  {k:"match", q:"Match each sampling method to how it works.", pairs:[["Random","Everyone has an equal chance"],["Opportunity","Whoever is available"],["Systematic","Every nth person on a list"],["Stratified","In proportion to subgroups"],["Volunteer","People choose to take part"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["In a negative correlation, as one variable rises the other falls","The range is a measure of dispersion","Repeated measures uses different people in each condition","Debriefing happens at the end of a study"], a:2}]},
 {t:"Language, thought & communication", icon:"💬", name:"The Language Lab", story:"The lab's doors only open to the right words. Can you speak their language?", locks:[
  {k:"code", q:"For about how many years did von Frisch watch his bees? Then the round dance means food is within about how many metres?", a:"20100", hint:"Two decades; the round dance is for food under about 100 m."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["The partner of Whorf in the language-shapes-thought hypothesis","Darwin said non-verbal behaviour is present from birth: …","Movements like waving or the 'OK' sign","Communication without words: …-verbal","The function of an animal's alarm call"], a:"SIGNS", hint:"Sapir, Innate…"},
  {k:"order", q:"Put Darwin's explanation of wide eyes in order.", items:["An animal widens its eyes when threatened","This helps it spot escape routes and survive","The behaviour is passed on in genes","Humans now widen their eyes to show fear or surprise"]},
  {k:"match", q:"Match each researcher to what they studied.", pairs:[["Von Frisch","Bee dances"],["Yuki","Emoticons in the USA and Japan"],["Kendon","Eye contact and turn-taking"],["Fisher","Touch in a library"],["Collett","Personal space and liking"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["The Zuni have one word for yellow and orange","Yuki found Japanese participants read emotion from the eyes","Displacement is a feature of animal communication","Children blind from birth show normal facial expressions"], a:2}]},
 {t:"Psychological problems", icon:"🎧", name:"The Clinic", story:"The clinic's doors are locked for the night. Use what you know to get out…", locks:[
  {k:"code", q:"How many participants took part in Wiles' CoBalT trial?", a:"469", hint:"Between 450 and 480."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Needing more of a substance to get the same effect","Unpleasant symptoms when a substance is stopped","An attribution that blames yourself (not external)","Beck's … triad: self, world and future"], a:"TWIN", hint:"Tolerance, Withdrawal…"},
  {k:"order", q:"Put aversion therapy for alcoholism in order.", items:["The patient takes Antabuse","The patient drinks alcohol","Antabuse causes nausea and vomiting","After repeated pairings, alcohol is linked with sickness","The urge to drink falls"]},
  {k:"match", q:"Match each researcher to their work.", pairs:[["Wiles","CBT plus antidepressants"],["Kaij","Swedish twins and alcohol"],["Beck","The negative triad"],["Jahoda","Ideal mental health"],["Seligman","Attributional style"]]},
  {k:"truth", q:"Three of these are true. Pick the FALSE one to escape.", opts:["Kaij found 54.2% concordance in identical twins","SSRIs keep more serotonin in the synapse","Wiles found drugs alone worked better than drugs plus CBT","Tolerance means needing more to get the same effect"], a:2}]},
];
const ESC_KINDS = {code:"🔢 Keypad", word:"🔤 Password", order:"🔀 Sequence", match:"🔌 Wiring", truth:"🕹️ Lever"};
function escWeek(){ const wk=weekDays()[0]; return {key:wk, n:Math.round((dayNum(wk)-dayNum("2026-11-30"))/7)+1}; }
function escRoom(){ const w=escWeek(), lock=stageInfo().locked, ok=ESC_ROOMS.filter(r=>!NOT_YET.has(r.t) && !lock.has(r.t)); const pool=ok.length?ok:ESC_ROOMS; return pool[((w.n-1)%pool.length+pool.length)%pool.length]; }
function escState(){ const w=escWeek(); if(!G.esc || G.esc.k!==w.key) G.esc={k:w.key, room:escRoom().name, i:0, t0:0, pen:0, hints:0, done:false, time:0, used:{}}; return G.esc; }
const escRoomOf = st => ESC_ROOMS.find(r=>r.name===st.room) || escRoom();
const escElapsed = st => st.done ? st.time : st.t0 ? Math.floor((Date.now()-st.t0)/1000)+st.pen : 0;
const mmss = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
let escOrder=[], escTick=null;
function escStart(){ anPlay("escape"); clearInterval(arc.timer); arc.phase="escape"; arc.mode="escape"; escOrder=[]; escRender(); arcToTop(); }
function escRender(){
  const st=escState(), room=escRoomOf(st), w=escWeek(), area=$("#arcArea"); clearInterval(escTick);
  const doors=room.locks.map((l,i)=>`<span class="esc-door ${i<st.i||st.done?"open":i===st.i?"now":""}" title="${ESC_KINDS[l.k]}">${i<st.i||st.done?"🔓":"🔒"}</span>`).join("");
  const head=`<div class="arc-top"><span class="big">🔐 Escape room #${w.n}</span><span class="spacer"></span><span class="esc-clock" id="escClock">⏱ ${mmss(escElapsed(st))}</span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <div class="esc-room"><div class="esc-title"><span class="esc-ic">${room.icon}</span><div><b>${esc(room.name)}</b><small>${esc(room.story)}</small></div></div><div class="esc-doors">${doors}</div></div>`;
  if(st.done){
    area.innerHTML=`${head}<div class="empty"><p class="score" style="font-size:44px">🎉 You escaped!</p><p>Time: <b>${mmss(st.time)}</b>${st.hints?` · ${st.hints} hint${st.hints>1?"s":""} used`:""}${G.st.escBest?` · Your best: ${mmss(G.st.escBest)}`:""}</p>
      <div class="share" id="escShare">${esc(escShareText(st, room))}</div><div class="card-actions" style="justify-content:center"><button class="btn ghost" id="escCopy">Copy result</button></div>
      <p class="muted">A new room opens on Monday.</p></div>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    const c=$("#escCopy"); c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(escShareText(st, room)).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
    return;
  }
  if(!st.t0){ st.t0=Date.now(); save(); }
  const L=room.locks[st.i], used=!!st.used[st.i];
  let body="";
  if(L.k==="code") body=`<div class="esc-pad"><input id="escIn" class="search" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="Enter the code"><button class="btn" id="escGo">Unlock<kbd>Enter</kbd></button></div>`;
  else if(L.k==="word") body=`<ol class="esc-clues">${L.clues.map(c=>`<li>${esc(c)}</li>`).join("")}</ol><div class="esc-pad"><input id="escIn" class="search" maxlength="12" autocomplete="off" placeholder="Password" style="text-transform:uppercase"><button class="btn" id="escGo">Unlock<kbd>Enter</kbd></button></div>`;
  else if(L.k==="order"){ const sh=L._sh||(L._sh=shuffleR(L.items.map((x,i)=>i), rngFrom("esc"+w.key+room.name+st.i)));
    body=`<div class="esc-picked">${escOrder.map((j,n)=>`<span>${n+1}. ${esc(L.items[j])}</span>`).join("")||'<span class="muted">Tap the steps in order…</span>'}</div><div class="esc-opts">${sh.filter(j=>!escOrder.includes(j)).map(j=>`<button class="opt" data-eo="${j}">${esc(L.items[j])}</button>`).join("")}</div>`; }
  else if(L.k==="match"){ const rights=L._r||(L._r=shuffleR(L.pairs.map(p=>p[1]), rngFrom("escm"+w.key+room.name)));
    body=`<div class="esc-match">${L.pairs.map((p,i)=>`<label><b>${esc(p[0])}</b><select id="escM${i}"><option value="">Choose…</option>${rights.map(r=>`<option${used&&i===0&&r===p[1]?" selected":""}>${esc(r)}</option>`).join("")}</select></label>`).join("")}</div><div class="card-actions"><button class="btn" id="escGo">Connect the wires</button></div>`; }
  else if(L.k==="truth") body=`<div class="esc-opts">${shuffleR(L.opts.map((o,i)=>[o,i]), rngFrom("esct"+w.key+room.name)).map(([o,i])=>`<button class="opt ${used&&i===(L.a+1)%L.opts.length?"dim":""}" data-et="${i}" ${used&&i===(L.a+1)%L.opts.length?"disabled":""}>${esc(o)}</button>`).join("")}</div>`;
  const hintTxt = used ? (L.hint || (L.k==="order"?`It starts with “${L.items[0]}”.`:L.k==="match"?"One wire has been connected for you.":"One true statement has been crossed out.")) : "";
  area.innerHTML=`${head}<div class="esc-lock"><div class="tag">${ESC_KINDS[L.k]} · Lock ${st.i+1} of ${room.locks.length}</div><p class="esc-q">${esc(L.q)}</p>${body}
    <div id="escMsg" class="gapfb" aria-live="polite"></div>
    <p class="esc-hint">${used?`💡 ${esc(hintTxt)}`:`<button class="linkbtn" id="escHint">💡 Need a hint? (+60 seconds)</button>`}</p></div>`;
  $("#arcMenu").onclick=()=>{ clearInterval(escTick); arc.phase="menu"; renderArcade(); };
  const h=$("#escHint"); if(h) h.onclick=()=>{ st.used[st.i]=1; st.hints++; st.pen+=60; save(); escRender(); };
  const inp=$("#escIn"); if(inp){ inp.focus({preventScroll:true}); inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); escTry(); } }; }
  const go=$("#escGo"); if(go) go.onclick=escTry;
  document.querySelectorAll("[data-eo]").forEach(b=>b.onclick=()=>{ const j=+b.dataset.eo, need=escOrder.length;
    if(j===need){ escOrder.push(j); if(escOrder.length===L.items.length) return escSolve(); escRender(); }
    else { st.pen+=10; save(); escOrder=[]; escRender(); escMsg("❌ Wrong order. The sequence resets (+10 s).", true); } });
  document.querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{ if(+b.dataset.et===L.a) escSolve(); else { st.pen+=30; save(); b.disabled=true; b.classList.add("wrong"); escMsg("❌ That one's actually true! (+30 s)", true); } });
  escTick=setInterval(()=>{ const c=$("#escClock"); if(!c || arc.phase!=="escape"){ clearInterval(escTick); return; } c.textContent="⏱ "+mmss(escElapsed(st)); }, 1000);
}
function escMsg(t, bad){ const m=$("#escMsg"); if(m) m.innerHTML=`<b style="color:var(--${bad?"warn":"good"})">${esc(t)}</b>`; }
function escTry(){
  const st=escState(), L=escRoomOf(st).locks[st.i];
  if(L.k==="code" || L.k==="word"){ const v=($("#escIn").value||"").replace(/\s+/g,"").toUpperCase(); if(!v) return;
    if(v===L.a.toUpperCase()) return escSolve(); st.pen+=15; save(); const i=$("#escIn"); i.value=""; i.classList.remove("shake"); void i.offsetWidth; i.classList.add("shake"); escMsg("❌ Not quite. Try again (+15 s).", true); return; }
  if(L.k==="match"){ let right=0; L.pairs.forEach((p,i)=>{ if(($("#escM"+i)||{}).value===p[1]) right++; });
    if(right===L.pairs.length) return escSolve(); st.pen+=15; save(); escMsg(`⚡ ${right} of ${L.pairs.length} wires are right. Keep going (+15 s).`, true); }
}
function escSolve(){
  const st=escState(), room=escRoomOf(st); sfx("badge"); escOrder=[]; st.i++; try{ fxStudy(); }catch(e){}
  if(st.i>=room.locks.length){ st.done=true; st.time=Math.floor((Date.now()-st.t0)/1000)+st.pen;
    if(!G.st.escBest || st.time<G.st.escBest) G.st.escBest=st.time; G.st.escapes=(G.st.escapes||0)+1;
    const xp=60+Math.max(0, 60-Math.floor(st.time/60)*5); addXP(xp,false); if(typeof addCoins==="function") addCoins(30, "escaping the room");
    G.hist[today()]=(G.hist[today()]||0); confetti(220); track("game_finish", `escape: ${room.name} in ${st.time}s, ${st.hints} hints`);
    setTimeout(()=>toast("🔓","You escaped! +"+xp+" XP", `${room.name} in ${mmss(st.time)}. A new room opens on Monday.`), 300); checkBadges(); }
  save(); escRender();
}
function escShareText(st, room){ return `🔐 Fount Escape #${escWeek().n} · ${room.name}\nEscaped in ${mmss(st.time)}${st.hints?` (${st.hints} hint${st.hints>1?"s":""})`:""}\n${"🔓".repeat(room.locks.length)}`; }

/* ================= 9-MARK EXTENDED ANSWER PRACTICE (content) =================
   Department structure: describe (4 marks: a study = aim, method, results, conclusion; a theory = four key points),
   then three TDEE paragraphs (5 marks): Term, Define, Evidence, Explain. GRAVE for studies, SPACER for theories.
   tdee entries are [Term, Define, Evidence, Explain]. */
const EXT = [
 // ---------- MEMORY ----------
 {id:"m1", t:"Memory", kind:"theory", q:"Describe and evaluate the multi-store model of memory.",
  desc:"Atkinson and Shiffrin's multi-store model says stimuli are first detected by the sensory register, which has a high capacity but lasts less than half a second. If we pay attention to information, it transfers to short-term memory (STM), which holds 5–9 chunks for about 18–30 seconds and mainly encodes acoustically. To keep information in STM it must be repeated (maintenance rehearsal), and prolonged rehearsal transfers it to long-term memory (LTM). LTM has an unlimited capacity and duration, mainly encodes semantically, and information can be retrieved from LTM back into STM.",
  tdee:[
   ["One strength of the multi-store model is that it has research support.","This means studies have found evidence for the separate stores the model describes.","For example, Murdock found a primacy effect (early words rehearsed into LTM) and a recency effect (the last words still in STM), and Baddeley found STM encodes acoustically while LTM encodes semantically.","This is a strength because it suggests STM and LTM really are separate stores, increasing the validity of the model."],
   ["One weakness of the multi-store model is that it is reductionist.","This means it oversimplifies memory into its most basic parts.","For example, it says LTM is one single store, but Clive Wearing lost most of his episodic memory and could still play the piano (procedural memory), suggesting there are three types of LTM.","This is a weakness because the model cannot explain how the different types of long-term memory work, so it is an incomplete explanation."],
   ["Another weakness is that its supporting research lacks mundane realism.","This means the tasks used are not like how we use memory in everyday life.","For example, Murdock's and Baddeley's participants learned random word lists, not useful things like faces, names, facts and places.","This is a weakness because we can't be sure the stores work the same way in real life, which undermines the credibility of the model."]],
  ao:{AO1:["Sensory register: high capacity, under ½ second; attention moves information to STM","STM: 5–9 chunks, 18–30 seconds, mainly acoustic; maintenance rehearsal","Prolonged rehearsal transfers information to LTM","LTM: unlimited capacity and duration, mainly semantic; retrieval back to STM"],
      AO3:["TDEE: research support (Murdock / Baddeley)","TDEE: reductionist, one LTM store (Clive Wearing)","TDEE: supporting research lacks mundane realism (word lists)"]}},
 {id:"m2", t:"Memory", kind:"theory", sc:"Priya saw a car crash. A week later she tells the police the driver was 'a typical boy racer in a baseball cap'. CCTV shows the driver was a middle-aged woman with no hat.",
  q:"Using your knowledge of the theory of reconstructive memory, explain Priya's account and evaluate the theory.",
  desc:"Bartlett's theory of reconstructive memory says memory is inaccurate: it is not an exact copy of what happened. We store fragments of information and, when we recall, we 'fill in the gaps' (confabulation) to make a story that makes sense. Social and cultural expectations affect how information is stored and recalled. Through effort after meaning, we focus on the overall meaning and then use our schemas to make sense of the fragments.",
  apply:"Priya probably only stored fragments of the crash. When she recalled it a week later, her schema of a reckless young driver filled the gaps (confabulation), so she 'remembered' a boy racer. The baseball cap is a detail she added to fit her expectations, and the week's delay gave more time for reconstruction.",
  tdee:[
   ["One strength of the theory is that it has supporting research.","This means a study has found evidence that memories are reconstructed.","For example, in Bartlett's War of the Ghosts study, participants changed parts of the story to fit their own culture, such as 'canoe' to 'boat' and 'hunting seals' to 'fishing', and left out unfamiliar details.","This is a strength because it shows that schemas really do change what we recall, increasing the validity of the theory."],
   ["Another strength is that the theory has real-world applications.","This means it can be used outside psychology to improve people's lives.","For example, it shows eyewitness testimony, like Priya's, may be inaccurate, so it shouldn't be the only source of evidence in a trial.","This is a strength because it could help prevent wrongful convictions, making the justice system fairer."],
   ["However, one weakness is that not all memories are inaccurate or affected by expectations.","This means the theory cannot explain why some memories are recalled accurately.","For example, Bartlett's participants often recalled the distinctive phrase 'something black came out of his mouth', and traumatic events may be recalled vividly.","This is a weakness because the theory overstates how inaccurate memory is, so it is an incomplete explanation."]],
  ao:{AO1:["Memory is not an exact copy; we store fragments","We fill in the gaps (confabulation)","Social and cultural expectations affect storage and recall","Effort after meaning / schemas"],
      AO2:["Priya's schema of a 'boy racer' filled the gaps","The baseball cap is an added detail that fits her expectations","The week's delay allowed more reconstruction"],
      AO3:["TDEE: supporting research (Bartlett: canoe → boat)","TDEE: real-world application (eyewitness testimony)","TDEE: some memories are accurate (distinctive / traumatic)"]}},
 {id:"m3", t:"Memory", kind:"study", q:"Describe and evaluate Murdock's serial position study.",
  desc:"Murdock aimed to investigate whether there are separate STM and LTM stores. Psychology students heard lists of between 10 and 40 words and then recalled as many as they could, in any order. He found participants recalled more words from the start of the list (primacy effect) and the end of the list (recency effect) than from the middle. He concluded that the likelihood of recalling a word depends on its position in the list (the serial position effect), which is evidence for separate STM and LTM stores.",
  tdee:[
   ["One weakness of Murdock's study is that it lacks mundane realism.","This means the task is not like everyday life.","For example, participants recalled lists of random words, which are not like the useful things we remember, such as faces, names, facts and places.","This is a weakness because the results may not show how memory works in real life, lowering the validity of the study."],
   ["Another weakness is that the study used a biased sample.","This means the participants did not represent the target population.","For example, they were all psychology students, who may understand memory techniques and could show demand characteristics.","This is a weakness because the results may not generalise to everyone."],
   ["However, one strength of the study is that it had high control over extraneous variables.","This means factors other than the IV that could affect recall were kept the same.","For example, random words were used and every word was presented in the same way.","This is a strength because we can be more confident that a word's position caused the difference in recall, and the study can be replicated to check it is reliable."]],
  ao:{AO1:["Aim: whether there are separate STM and LTM stores","Method: psychology students heard lists of 10–40 words, free recall","Results: primacy and recency effects","Conclusion: serial position effect, separate stores"],
      AO3:["TDEE: lacks mundane realism (random word lists)","TDEE: biased sample (psychology students, demand characteristics)","TDEE: high control (random words), so reliable"]}},
 // ---------- PERCEPTION ----------
 {id:"p1", t:"Perception", kind:"theory", q:"Describe and evaluate Gregory's constructivist theory of perception.",
  desc:"Gregory's constructivist theory says sensation and perception are different. Perception is due to nurture: our experiences help us to perceive. We make inferences (educated guesses) based on the available sensory information and our past experiences, and most of the time these are correct. Visual cues such as depth cues help us to make inferences, but these are sometimes inappropriate, as in visual illusions, which Gregory calls a mistaken hypothesis.",
  tdee:[
   ["One strength of Gregory's theory is that it has supporting research.","This means studies show that our experiences affect what we perceive.","For example, Hudson found schooled participants were more likely to perceive depth in 2D pictures, and non-Western participants who hadn't grown up around buildings were not fooled by the Müller-Lyer illusion.","This is a strength because it shows perception is affected by experience (nurture), increasing the validity of the theory."],
   ["One weakness is that the supporting research lacks mundane realism.","This means the tasks are not like everyday perception.","For example, visual illusions are artificial 2D images that are deliberately designed to fool us.","This is a weakness because they may not explain how we perceive the real 3D world, so the theory has limited explanatory power."],
   ["Another weakness is that the theory is reductionist.","This means it explains perception using only one factor: nurture.","For example, Gibson and Walk found that 6-month-old babies would not crawl over a 'visual cliff', suggesting some perceptual abilities are innate.","This is a weakness because Gregory ignores nature, so the theory can't explain all human perception. However, a counterargument is that 6-month-olds have already had six months of experience, so they could have learned about depth."]],
  ao:{AO1:["Sensation and perception are different","Nurture: experience helps us perceive","We make inferences from sensory data and past experience","Illusions = mistaken hypotheses (misapplied depth cues)"],
      AO3:["TDEE: supporting research (Hudson / culture and the Müller-Lyer illusion)","TDEE: research lacks mundane realism (2D illusions)","TDEE: reductionist, ignores innate abilities (visual cliff), with a counterargument"]}},
 {id:"p2", t:"Perception", kind:"theory", q:"Describe and evaluate Gibson's direct theory of perception.",
  desc:"Gibson's theory states that sensation and perception are the same thing, and that there is enough information in our environment to perceive without using past experience, so perception is due to nature. Gibson says we perceive 'affordances' from the physical characteristics of an object, such as its shape and texture, so just by looking at it we understand what it can be used for. He also says we use motion parallax: when we are moving, closer objects appear to move faster than objects further away. Finally, texture and colour gradients help us perceive depth: the closer an object is, the more detailed and vibrant it appears.",
  tdee:[
   ["One weakness of this theory is that it is an incomplete explanation of perception.","This means it fails to explain some things, such as visual illusions.","For example, according to Gibson, all we need to perceive accurately is the information on our retina, yet we are tricked by illusions like the Ponzo illusion and the Kanizsa triangle.","This is a weakness because it suggests sensation and perception are not the same: we misperceive the Ponzo illusion because of past experience of railway lines, so experience (nurture) must be involved."],
   ["Another weakness is that there are methodological issues with the supporting research.","This means there are flaws in the studies that try to support Gibson's theory.","For example, both Gibson and Walk's visual cliff study and Fantz's face study only used babies.","This is a weakness because the research tells us little about how adults perceive, limiting the credibility of the theory."],
   ["However, one strength of the theory is that there is still supporting research.","This means research exists that suggests Gibson is right that perception is due to nature.","For example, in Gibson and Walk's study, young babies would not crawl off a fake visual cliff, despite having no experience to tell them it was dangerous.","This is a strength because it suggests we can perceive depth from very early in life, improving the credibility of Gibson's theory."]],
  ao:{AO1:["Sensation and perception are the same; nature","Affordances","Motion parallax","Texture and colour gradients"],
      AO3:["TDEE: incomplete explanation (illusions: Ponzo / Kanizsa)","TDEE: methodological issues (babies only: Gibson and Walk, Fantz)","TDEE: supporting research (visual cliff)"]}},
 {id:"p3", t:"Perception", kind:"study", sc:"Two students glance at the same smudged symbol on a poster. Jamal has just finished a maths test and reads it as '13'. Sophie has been reading a novel and sees a 'B'.",
  q:"Using your knowledge of perceptual set, explain why Jamal and Sophie perceive the symbol differently, and evaluate Bruner and Minturn's study of expectation.",
  desc:"Perceptual set is a tendency to notice certain aspects of the sensory environment while ignoring others; expectation is one factor that affects it. Bruner and Minturn aimed to see whether expectation affects perceptual set. 24 university students were split into two groups (independent measures): one saw letters (L, M, Y, A) and the other saw numbers (16, 17, 10, 12), then both saw the same ambiguous 'broken B', shown for less than a second. 92% of those who saw letters reported a B, while 83% of those who saw numbers reported 13. They concluded that expectation has an important influence on perceptual set.",
  apply:"Jamal has just been working with numbers, so the context creates an expectation of numbers and he perceives '13'. Sophie has been reading words, so she expects letters and perceives a 'B'. Like Bruner and Minturn's participants, their recent context shaped their perceptual set.",
  tdee:[
   ["One weakness of the study is that it lacks mundane realism.","This means the task was artificial and not something we would do in real life.","For example, letters and numbers were flashed at participants, and the ambiguous figure was designed to trick them.","This is a weakness because it may not show how expectation affects perception in everyday situations, limiting the validity of the results."],
   ["Another weakness is that the study lacks generalisability.","This means the results may not reflect the target population.","For example, there were only 24 participants, and all were university students.","This is a weakness because there is sample bias and age bias, so the results may not reflect how everyone perceives."],
   ["However, one strength of the study is that it used standardised procedures.","This means all participants experienced the same thing.","For example, everyone saw the same ambiguous figure, and each figure was shown for less than a second.","This is a strength because other psychologists can replicate the study to check the results are consistent and reliable."]],
  ao:{AO1:["Definition of perceptual set; expectation as a factor","Method: letters vs numbers, independent measures, ambiguous B/13","Results: 92% saw B (letters), 83% saw 13 (numbers)","Conclusion: expectation affects perceptual set"],
      AO2:["Jamal: maths context leads to an expectation of numbers, so '13'","Sophie: reading context leads to an expectation of letters, so 'B'"],
      AO3:["TDEE: lacks mundane realism (flashed, designed to trick)","TDEE: lacks generalisability (24 university students)","TDEE: standardised procedures, so replicable and reliable"]}},
 // ---------- DEVELOPMENT ----------
 {id:"d1", t:"Development", kind:"theory", q:"Describe and evaluate Piaget's stage theory of cognitive development.",
  desc:"Piaget argued that children build schemas (mental frameworks of knowledge) through experience, and pass through four stages in a fixed order: sensorimotor (0–2), pre-operational (2–7), concrete operational (7–11) and formal operational (11+). In the sensorimotor stage children develop object permanence, which Piaget tested by hiding a toy under a blanket. Pre-operational children are egocentric: in the three mountains task they described their own view rather than the doll's. Children then learn to conserve (understanding quantity stays the same when appearance changes) and think logically about concrete objects, and finally, in the formal operational stage, to think abstractly.",
  tdee:[
   ["One weakness of Piaget's theory is that later research has challenged it.","This means other researchers found results that go against his stages.","For example, Hughes found 90% of children aged 3½–5 could hide a boy doll from two policeman dolls, and McGarrigle and Donaldson found more children could conserve when 'naughty teddy' messed up the counters.","This is a weakness because it suggests children lose egocentrism and can conserve earlier than Piaget claimed, so he underestimated them."],
   ["Another weakness is that Piaget's research may have suffered from researcher bias.","This means the researcher's expectations may have affected how the results were collected or interpreted.","For example, Piaget studied his own children, and designed and interpreted the tasks himself.","This is a weakness because his findings may not be objective, so the theory is less scientific."],
   ["However, one strength is that the theory has had a big impact on education.","This means it has been used to change how children are taught in the real world.","For example, it informed the Plowden Report (1967), which encouraged discovery learning in primary schools.","This is a strength because it shows the theory is useful outside psychology. However, a counterargument is that Bennett (1976) found traditional teaching was more effective in maths, English and reading."]],
  ao:{AO1:["Schemas built through experience","Four stages in a fixed order, with ages","Object permanence (blanket) and egocentrism (three mountains)","Conservation, logical and then abstract thinking"],
      AO3:["TDEE: later research challenges it (Hughes 90%, naughty teddy)","TDEE: researcher bias (his own children)","TDEE: impact on education (Plowden), with a counterargument (Bennett)"]}},
 {id:"d2", t:"Development", kind:"theory", sc:"Ellie often says 'I'm just not a maths person'. When a question gets hard she stops trying, and she only cares about the grade she gets.",
  q:"Using Dweck's mindset theory, explain Ellie's behaviour and how her teacher could help. Evaluate the theory.",
  desc:"Carol Dweck proposed two mindsets. With a fixed mindset, you believe intelligence and abilities are set in your genes, so you are more likely to give up if you don't succeed. With a growth mindset, you believe intelligence and ability can increase with effort, and you see failure as an opportunity to learn. Praise should be for effort, not success or ability, to create a growth mindset. High self-efficacy also helps learning: knowing you have been capable in the past makes you less likely to give up.",
  apply:"Ellie has a fixed mindset: she believes maths ability can't change ('not a maths person'), gives up when work is hard, and focuses on her grade rather than learning. Her teacher could praise her effort rather than her ability, and teach her that the brain grows with practice, like a muscle.",
  tdee:[
   ["One strength of Dweck's theory is that there is supporting research.","This means studies have found evidence that mindsets can be changed and affect learning.","For example, Yeager et al. (2019) found that just one hour of growth mindset teaching raised the maths grades of low-achieving students.","This shows that teaching a growth mindset can improve results, increasing the credibility of the theory."],
   ["Another strength is that the theory can be applied in schools.","This means it can be used to improve learning in the real world.","For example, teachers can praise effort rather than ability, and teach students like Ellie that the brain grows with practice.","This is a strength because it is a cheap, simple way to improve students' motivation and grades."],
   ["However, one weakness of Dweck's theory is that it may be culturally biased.","This means it may only apply to the culture it was developed in.","For example, most mindset research has been carried out in individualist cultures such as the USA, where personal achievement is highly valued.","This is a weakness because the theory may not apply to students in collectivist cultures, so it cannot be generalised to everyone."]],
  ao:{AO1:["Fixed mindset: ability set in the genes; gives up","Growth mindset: ability grows with effort; failure is a chance to learn","Praise effort, not ability or success","Self-efficacy helps learning"],
      AO2:["Ellie shows a fixed mindset ('not a maths person')","She gives up and focuses on her grade","Teacher: praise effort, teach that the brain grows"],
      AO3:["TDEE: supporting research (Yeager 2019)","TDEE: applications to schools","TDEE: culturally biased (individualist cultures)"]}},
 {id:"d3", t:"Development", kind:"theory", q:"Discuss Willingham's learning theory. In your answer, include strengths and weaknesses.",
  desc:"Willingham's theory says learning should be based on scientific evidence from cognitive psychology and neuroscience, rather than learning styles: students don't learn better just because information is presented in their preferred way, so they should be taught in the style that suits the content. He said praise should be sincere and unexpected, so students are intrinsically motivated and work hard for themselves, not just for the praise. Learning is helped by developing delayed gratification and by planning for cued recall and retrieval practice, which build knowledge in long-term memory. He also said neuroscience (brain scans) can be used to discover learning difficulties early and plan support.",
  tdee:[
   ["One strength of Willingham's theory is that it is scientific.","This means it is based on objective research and evidence rather than opinion.","For example, his ideas come from cognitive psychology and neuroscience, and Willingham and Lloyd (2007) found different brain-wave patterns in people with dyslexia.","This is a strength because it is more reliable than ideas based on opinion, such as learning styles, enhancing the credibility of the theory."],
   ["Another strength is that the theory has practical applications in the classroom.","This means it can be used to improve learning in the real world.","For example, teachers can use retrieval practice in 'do now' activities, which focus on retaining information in long-term memory.","This is a strength because it makes the theory useful to teachers and students every day."],
   ["However, one weakness is that the theory neglects creativity in education.","This means it doesn't value creative, imaginative or physical learning.","For example, it focuses on traditional learning of knowledge, so its techniques won't work as well in settings that focus on physical skills or creative tasks.","This is a weakness because its applications are limited, and some may see it as outdated."]],
  ao:{AO1:["Learning should be based on cognitive psychology and neuroscience, not learning styles","Teach in the style that suits the content","Sincere, unexpected praise leads to intrinsic motivation","Delayed gratification, cued recall / retrieval practice, brain scans for learning difficulties"],
      AO3:["TDEE: scientific (Willingham and Lloyd 2007)","TDEE: practical applications (retrieval practice 'do now')","TDEE: neglects creativity (limited applications)"]}},
 {id:"r1", t:"RM", kind:"design", sc:"A teacher believes that students who revise with music playing remember less than students who revise in silence.",
  q:"Design an experiment to test this. Include a hypothesis, the IV and DV, an experimental design, a sampling method and at least one control. Justify your choices.",
  model:"Hypothesis: students who revise a list of 20 words in silence will recall more words than students who revise with music playing. The IV is whether students revise with music or in silence. The DV is the number of words correctly recalled out of 20 after a two-minute revision period.\n\nI would use an independent groups design, randomly allocating participants to the music or silence condition. This avoids order effects such as practice or boredom, which would happen if the same students did both conditions. Random allocation also helps spread out participant variables. For the sample, I would use a random sample, putting the names of all Year 10 students in a hat and drawing 30, because everyone in the target population has an equal chance of selection, making the sample more representative.\n\nControls: every participant gets the same word list, the same standardised instructions, the same room and the same time to revise and recall, and the music is played at the same volume. This makes it more likely that the IV caused any difference in recall. Ethically, I would gain informed consent, tell students they can withdraw at any time, keep results confidential and debrief them afterwards.",
  ao:{AO2:["Directional (or non-directional) hypothesis that is operationalised","IV: music vs silence; DV operationalised (words recalled out of 20)","Named design applied to the study and justified","Named sampling method applied and justified","At least one relevant control, e.g. same list, time, room, instructions, volume","Ethics applied, e.g. informed consent, right to withdraw, debrief"],
      AO3:["Justification links choices to validity/reliability (e.g. avoids order effects)","Recognises a limitation, e.g. participant variables in independent groups"]}},
 {id:"r2", t:"RM", kind:"other", q:"Describe what is meant by a laboratory experiment and evaluate the use of laboratory experiments in psychology. Refer to at least one study in your answer.",
  desc:"A laboratory experiment is carried out in an unnatural, controlled environment, where the researcher manipulates the independent variable (IV) and measures its effect on the dependent variable (DV), while controlling extraneous variables. Participants usually know they are taking part. Murdock's serial position study is an example: psychology students heard lists of words, and the position of each word (IV) was compared with recall (DV). Bruner and Minturn's study of expectation and Asch's conformity study were also laboratory experiments.",
  tdee:[
   ["One strength of laboratory experiments is that extraneous variables can be controlled.","This means variables other than the IV that might affect the DV are kept the same.","For example, in Murdock's study random words were used and every word was presented in the same way.","This is a strength because we can be more confident the IV caused the change in the DV, and standardised procedures mean the study can be replicated to check reliability."],
   ["One weakness of laboratory experiments is that they often lack mundane realism.","This means the tasks are not like everyday life.","For example, recalling lists of random words (Murdock) or judging line lengths (Asch) is not how we use memory or behave in real life.","This is a weakness because the results may not generalise to real-world settings, lowering external validity."],
   ["Another weakness is that participants may show demand characteristics.","This means participants guess the aim of the study and change their behaviour.","For example, in Bruner and Minturn's study the aim is fairly obvious if participants realise the '13' is an ambiguous figure.","This is a weakness because participants' behaviour may not be natural, so the results may lack validity."]],
  ao:{AO1:["Definition: controlled, artificial setting; the IV is manipulated and the DV measured","Reference to a lab study (e.g. Murdock, Asch, Bruner and Minturn)"],
      AO3:["TDEE: control of extraneous variables, so cause and effect + replicable","TDEE: lacks mundane realism, so low external validity","TDEE: demand characteristics"]}},
 {id:"r3", t:"RM", kind:"other", sc:"A researcher wants to find out whether students are more likely to cheat on a test if the teacher leaves the room. Students would not be told the real aim of the study.",
  q:"Explain the ethical issues the researcher would face and how they could deal with them. Evaluate the use of deception in this study.",
  desc:"Psychologists must follow the BPS ethical guidelines, which include informed consent, deception, the right to withdraw, protection from harm, confidentiality and debriefing.",
  apply:"Students would not be told the real aim, so this is deception and they cannot give fully informed consent. Being caught cheating could cause embarrassment, so there is a risk of psychological harm, and results about who cheated are sensitive, so confidentiality matters. The researcher could debrief students straight after the test, telling them the true aim and checking they are not distressed; give them the right to withdraw their results; not record or publish names; make sure no one is punished; and gain consent from parents in advance with a general description of the study.",
  tdee:[
   ["One strength of using deception is that it reduces demand characteristics.","This means participants are less likely to guess the aim and change their behaviour.","For example, if students knew the study was about cheating, they would probably not cheat, just as Piliavin's subway passengers behaved naturally because they didn't know they were being studied.","This is a strength because the results are more likely to reflect real behaviour, increasing validity."],
   ["One weakness is that deception can cause psychological harm.","This means participants may feel distressed, embarrassed or anxious because of the study.","For example, students might feel ashamed when they find out they were observed cheating.","This is a weakness because it breaks the BPS guideline of protection from harm, so the researcher must balance valid results against students' wellbeing, for example with a full debrief and the right to withdraw their data."]],
  ao:{AO1:["Names relevant BPS ethical guidelines","Explains what they mean"],
      AO2:["Applies deception and lack of informed consent","Applies harm (embarrassment) and confidentiality","Ways to deal with them: debrief, withdraw data, anonymity, parental consent"],
      AO3:["TDEE: deception reduces demand characteristics (validity)","TDEE: deception can cause psychological harm (balance)"]}},
 // ---------- SOCIAL INFLUENCE ----------
 {id:"s1", t:"Social influence", kind:"study", q:"Describe and evaluate Milgram's study of obedience.",
  desc:"Milgram aimed to investigate whether ordinary people would obey an unjust order from an authority figure to harm an innocent person. 40 American men aged 20–50, recruited through newspaper adverts, were told at Yale University that the study was about punishment and learning. In a rigged draw, the participant was always the 'teacher' and had to give electric shocks from 15V to 450V to the 'learner', a confederate called Mr Wallace, for every wrong answer. All participants went to 300V and 65% went to the full 450V, many showing signs of stress. Milgram concluded that obedience is due to the situation, such as a legitimate authority figure, rather than personality.",
  tdee:[
   ["One strength of the study is that it used standardised procedures.","This means every participant experienced the same thing.","For example, every participant had the same rigged draw, the same learner and the same verbal prods from the experimenter.","This is a strength because the study can be replicated to check the results are reliable."],
   ["One weakness is that the study broke ethical guidelines.","This means participants were not treated in line with the BPS guidelines.","For example, participants were deceived (it wasn't about memory and the shocks weren't real), suffered psychological harm such as sweating, trembling and even seizures, and the prods made it hard to withdraw.","This is a weakness because participants could have been left distressed, so the study would not be allowed today."],
   ["Another weakness is that the study lacks generalisability.","This means the results may not apply to the wider target population.","For example, the sample was only 40 American men who had volunteered.","This is a weakness because there is gender bias, so we can't be sure women, or people from other cultures, would obey in the same way."]],
  ao:{AO1:["Aim: obedience to an unjust order from an authority figure","Sample: 40 American men aged 20–50, volunteers, Yale","Procedure: rigged draw, learner Mr Wallace, shocks 15–450V","Results: 100% to 300V, 65% to 450V; conclusion: situational"],
      AO3:["TDEE: standardised procedures, so replicable/reliable","TDEE: broke ethical guidelines (deception, harm, withdrawal)","TDEE: lacks generalisability (gender bias)"]}},
 {id:"s2", t:"Social influence", kind:"study", sc:"A man collapses on a crowded high street. Dozens of people walk past without helping. Later the same day, on a quiet road, a single passer-by stops immediately to help a woman who has fallen.",
  q:"Using your knowledge of bystander behaviour, explain why help was given in one situation but not the other. Evaluate Piliavin's study of bystander behaviour.",
  desc:"Bystander behaviour is affected by social factors such as the presence of others and the cost of helping, and by dispositional factors such as similarity to the victim and expertise. Diffusion of responsibility means the more people present, the less likely any one person is to help, because responsibility is shared. Piliavin carried out a field experiment on the New York subway, where a victim carrying a cane or a victim who appeared drunk collapsed. The cane victim was helped 95% of the time and the drunk victim 50%, and there was no diffusion of responsibility on the busy train.",
  apply:"On the crowded high street, each passer-by may assume someone else will help, so responsibility is diffused and no one acts. On the quiet road there is only one bystander, so they feel fully responsible and help straight away.",
  tdee:[
   ["One strength of Piliavin's study is that it has high ecological validity.","This means the findings reflect behaviour in real-life settings.","For example, it was a field experiment on a real subway train, and passengers didn't know they were being studied.","This is a strength because passengers behaved naturally, so the results are likely to show how people really respond in emergencies."],
   ["One weakness is that the study broke ethical guidelines.","This means participants were not protected in the way the BPS guidelines require.","For example, passengers gave no informed consent, were not debriefed, and may have been distressed by seeing someone collapse.","This is a weakness because participants could have been upset by the study without ever knowing it wasn't real."],
   ["Another weakness is that the study may lack temporal validity.","This means the results may not apply to the present day.","For example, it was carried out in 1969, and attitudes to strangers and drunkenness may have changed.","This is a weakness because people today may not help in the same way, so the findings may be out of date."]],
  ao:{AO1:["Diffusion of responsibility / presence of others","Cost of helping (and/or dispositional factors)","Piliavin: subway field experiment, cane vs drunk victim","Findings: cane 95%, drunk 50%, no diffusion on the busy train"],
      AO2:["Crowd on the high street: diffused responsibility, so no help","Single bystander on the quiet road feels fully responsible, so helps"],
      AO3:["TDEE: high ecological validity (field experiment)","TDEE: broke ethical guidelines (no consent or debrief)","TDEE: lacks temporal validity (1969)"]}},
 {id:"s3", t:"Social influence", kind:"study", q:"Describe and evaluate Asch's study of conformity, including what he found about factors affecting conformity.",
  desc:"Asch aimed to see whether people would conform to a majority giving an obviously wrong answer. American male college students sat with 7–8 confederates and each said aloud which of three comparison lines matched a stimulus line; on 12 of the 18 trials the confederates all gave the same wrong answer. The average conformity rate was 36.8%, 75% conformed at least once, and conformity rose from 13.6% with 2 confederates to 31.8% with 3, with little change after that. Conformity dropped when answers were written down (anonymity) and rose when the task was harder. Asch concluded that people conform to group pressure even when the majority is clearly wrong.",
  tdee:[
   ["One strength of Asch's study is that it used standardised procedures.","This means every participant experienced the same thing.","For example, all participants saw the same lines, and the confederates gave the same wrong answers on the same 12 critical trials.","This is a strength because the study can be replicated to check the results are reliable."],
   ["One weakness is that the study lacks mundane realism.","This means the task is not like everyday life.","For example, judging the length of lines in a lab is not like the situations where people feel pressure to conform in real life.","This is a weakness because the results may not show how people conform in everyday situations, lowering validity."],
   ["Another weakness is that the study lacks generalisability.","This means the results may not apply to the wider target population.","For example, only American male college students were tested, in the 1950s.","This is a weakness because there is gender and cultural bias, and people today may be less conformist, so the results may not apply to everyone."]],
  ao:{AO1:["Aim and procedure: line judgements with confederates, 12 critical trials","Results: 36.8% average, 75% at least once","Group size: 13.6% with 2, 31.8% with 3","Anonymity lowers and task difficulty raises conformity"],
      AO3:["TDEE: standardised procedures, so reliable","TDEE: lacks mundane realism (line task)","TDEE: lacks generalisability (male, American, 1950s)"]}},
 // ---------- LANGUAGE, THOUGHT & COMMUNICATION ----------
 {id:"l1", t:"Language, thought & communication", kind:"theory", q:"Describe and evaluate the Sapir-Whorf hypothesis.",
  desc:"The Sapir-Whorf hypothesis says language comes before thought: the language we speak shapes how we think. The strong version says language determines thought, so if you don't have the words for a concept you can't think about it. The weak version says language influences thought, so you are less likely to think about things you don't have the vocabulary for. Whorf studied the Hopi, who don't have the same words for time passing, and concluded they didn't think about time in the same way, and Boas claimed the Inuit have many words for snow.",
  tdee:[
   ["One strength of the Sapir-Whorf hypothesis is that there is research to support it.","This means studies have found that language affects thinking.","For example, Brown and Lenneberg (1954) found the Zuni, who have one word for both orange and yellow, could not tell these shades apart as well as English speakers.","This suggests that the words we have affect how we perceive and remember colours, supporting the weak version."],
   ["One weakness is that evidence from Boas may have exaggerated the differences between languages.","This means some of the key evidence for the hypothesis may not be accurate.","For example, Pullum (1989) argued the Inuit really have only two root words for snow: 'qanik' (snow in the air) and 'aput' (snow on the ground).","This suggests the evidence for the hypothesis is weaker than it seemed, reducing its credibility."],
   ["Another weakness is that Piaget's theory offers an alternative explanation.","This means the same evidence can be explained in a different way.","For example, Piaget would argue the Inuit experience a lot of snow, so their thinking about snow develops first and the words follow.","This suggests thought could come before language, so the Sapir-Whorf hypothesis may have the order the wrong way round."]],
  ao:{AO1:["Language comes before and shapes thought","Strong version: language determines thought","Weak version: language influences thought","Hopi (time) and/or Boas' Inuit snow words"],
      AO3:["TDEE: supporting research (Brown and Lenneberg, Zuni)","TDEE: exaggerated evidence (Pullum: two root words)","TDEE: alternative explanation (Piaget: thought first)"]}},
 {id:"l2", t:"Language, thought & communication", kind:"study", q:"Describe and evaluate von Frisch's study of bee communication.",
  desc:"Von Frisch aimed to investigate how bees communicate the location of a food source to each other. In a controlled naturalistic study, with over 1,000 observations over 20 years, he placed glass containers of sugar water at different distances from a glass hive and marked visiting bees with tiny spots of paint so he could identify them. When food was close (under about 100 m), the bees did a round dance; when it was further away (about 100–350 m), they did a figure-of-eight waggle dance, where the slower the dance, the further the food, and the central run showed its direction. He concluded that bees use different movements to communicate the distance and direction of food.",
  tdee:[
   ["One strength of von Frisch's study is that it made an important contribution to science.","This means it changed what scientists knew and influenced later research.","For example, it was one of the first studies of animal communication, showing that bees can communicate the distance and direction of food, and von Frisch won a Nobel Prize.","This is a strength because it encouraged other researchers to study animal communication."],
   ["One weakness is that the study lacks ecological validity.","This means the findings may not apply to bees' behaviour in their natural environment.","For example, von Frisch used sugar water in glass containers and a clear glass hive, which are not realistic.","This is a weakness because the bees may not communicate in the same way with real food sources in the wild."],
   ["Another weakness is that the study may give an incomplete explanation of how bees communicate.","This means it may miss out important parts of their communication.","For example, later research found that bees also make buzzing sounds and vibrations during the dance, which help other bees understand it.","This suggests that movement alone does not fully explain bee communication, limiting the validity of the conclusions."]],
  ao:{AO1:["Aim: how bees communicate the location of food","Method: over 1,000 observations, 20 years; sugar water at different distances; paint marks; glass hive","Results: round dance under about 100 m; waggle dance about 100–350 m (speed = distance, central run = direction)","Conclusion: movements communicate distance and direction"],
      AO3:["TDEE: contribution to science (first study, Nobel Prize)","TDEE: lacks ecological validity (sugar water, glass hive)","TDEE: incomplete explanation (buzzing sounds and vibrations)"]}},
 {id:"l3", t:"Language, thought & communication", kind:"theory", sc:"In a job interview, Marcus avoids eye contact, sits with his arms folded and legs crossed, and pulls his chair very close to the interviewer.",
  q:"Using your knowledge of non-verbal communication, explain why the interview might not go well for Marcus. Evaluate research into non-verbal communication.",
  desc:"Non-verbal communication is sending and receiving messages without words, for example through eye contact, body language and personal space. Eye contact regulates the flow of conversation, signals attraction and expresses emotion; when participants wore dark glasses, conversations had more pauses and interruptions. A closed posture, with arms folded or legs crossed, may show disagreement or feeling closed off. Personal space is the distance we like to keep from others, and it is affected by culture, gender and status; Zahn found people approach higher-status colleagues less closely.",
  apply:"By avoiding eye contact, Marcus makes the conversation harder to regulate, so there may be awkward pauses and he may seem uninterested. His closed posture may make him look defensive. Sitting very close to a higher-status interviewer invades their personal space and may make them uncomfortable.",
  tdee:[
   ["One strength of research into non-verbal communication is that it often has high validity.","This means it measures natural behaviour.","For example, in Fisher's touch study students didn't know they were being studied when the librarian touched their hands.","This is a strength because participants behaved naturally. However, a counterargument is that this means they couldn't give informed consent."],
   ["Another strength is that the research has practical applications.","This means it can be used to improve everyday life.","For example, people can be trained to use open posture and appropriate eye contact in job interviews.","This is a strength because it could help people like Marcus perform better in interviews."],
   ["One weakness is that the findings lack generalisability across cultures.","This means they may not apply to everyone.","For example, Collett found English men who used Arab-style personal space were liked more by Arab men.","This is a weakness because rules about eye contact and personal space differ between cultures, so findings can't be applied to everyone."]],
  ao:{AO1:["Definition of NVC","Functions of eye contact (dark glasses study)","Closed vs open posture","Personal space and its factors (culture, gender, status)"],
      AO2:["Avoiding eye contact: poorly regulated conversation / seems uninterested","Folded arms: appears closed off","Too close to a higher-status interviewer invades personal space"],
      AO3:["TDEE: high validity (Fisher), with a counterargument about consent","TDEE: practical application (interview training)","TDEE: lacks generalisability across cultures (Collett)"]}},
 // ---------- BRAIN & NEUROPSYCHOLOGY ----------
 {id:"l4", t:"Language, thought & communication", kind:"study", q:"Describe Yuki's study into emoticons. Evaluate the research method used.",
  desc:"Yuki aimed to investigate whether there are cultural differences in how people interpret emotions from facial expressions, focusing on the eyes and mouth. In a lab experiment, 95 Japanese and 118 American students were shown emoticons with different combinations of eyes and mouths (happy, neutral or sad) and rated how happy each looked on a scale of 1 (very sad) to 9 (very happy). Japanese students gave happier ratings to faces with happy eyes, even if the mouth was sad, whereas Americans gave happier ratings when the mouth was happy, even if the eyes were sad. Yuki concluded there are cultural differences in how people read facial expressions, which must be learned, perhaps because American people are brought up to express emotions more openly than Japanese people.",
  tdee:[
   ["One weakness of lab experiments is that they lack mundane realism.","This means the task used does not reflect tasks in everyday life.","For example, Yuki used emoticons instead of real human faces.","This is a weakness because lab experiments often give a simplified understanding of psychological concepts, making it difficult to apply them to the real world."],
   ["However, one strength of lab experiments is that they have high control over extraneous variables.","This means all conditions are kept the same for participants, except for the independent variable.","For example, Yuki made sure all participants were shown the same emoticons under the same conditions.","This is a strength because it increases internal validity, so researchers can be more confident about cause and effect."],
   ["A final weakness of lab experiments is that they can lead to demand characteristics.","This means participants may guess the aim of the study and change their behaviour.","For example, in Yuki's study participants rated emoticons in a controlled setting and may have answered in the way they thought was expected.","This is a weakness because it lowers internal validity, making it harder to know if we measured what we intended to."]],
  ao:{AO1:["Aim: cultural differences in reading eyes vs mouths","Method: lab experiment; 95 Japanese and 118 American students rated emoticons from 1 to 9","Results: Japanese focused on the eyes, Americans on the mouth","Conclusion: reading facial expressions is learned (culture)"],
      AO3:["TDEE: lab experiments lack mundane realism (emoticons)","TDEE: high control of extraneous variables, so internal validity","TDEE: demand characteristics"]}},
 {id:"b1", t:"Brain & neuropsychology", kind:"study", q:"Describe and evaluate Penfield's study of the interpretive cortex.",
  desc:"Penfield aimed to investigate what happens when different areas of the brain are stimulated. During brain surgery on over 1,000 patients with epilepsy, he stimulated areas of the brain with a mild electrical current while the patients were awake, so they could report what they experienced. Stimulating the temporal lobe caused about 8% of patients to relive vivid memories, sounds or feelings. He concluded that there is an interpretive cortex in the temporal lobe, where memories or our interpretations of them are stored, which is evidence for localisation of function.",
  tdee:[
   ["One weakness of Penfield's study is that it lacks generalisability.","This means the results may not apply to the wider population.","For example, all the participants had epilepsy, and only about 8% of them had interpretive cortex responses.","This is a weakness because their brains may not be typical, so we can't be sure everyone's brain works this way."],
   ["Another weakness is that the study lacks ecological validity.","This means the situation is not like how the brain works in everyday life.","For example, electrical stimulation during surgery is not how the brain is normally stimulated.","This is a weakness because the memories produced may not reflect how we normally recall memories."],
   ["However, one strength is that the research has practical applications.","This means it has been used in the real world.","For example, it led to the Montreal Procedure, which is still used to treat epilepsy.","This is a strength because it has improved the lives of people with epilepsy."]],
  ao:{AO1:["Aim: what happens when brain areas are stimulated","Method: 1,000+ epilepsy patients, awake, mild electrical stimulation","Results: temporal lobe stimulation triggered vivid memories (about 8%)","Conclusion: interpretive cortex / localisation of function"],
      AO3:["TDEE: lacks generalisability (epilepsy, only about 8%)","TDEE: lacks ecological validity (artificial stimulation)","TDEE: practical application (Montreal Procedure)"]}},
 {id:"b2", t:"Brain & neuropsychology", kind:"theory", sc:"Leah is walking home in the dark when she hears footsteps behind her. Her heart pounds, her breathing speeds up and she starts to run. Only then does she realise she is terrified.",
  q:"Using your knowledge of the fight or flight response and the James-Lange theory of emotion, explain Leah's reaction. Evaluate the James-Lange theory.",
  desc:"The fight or flight response is an automatic physical reaction to a threat that prepares the body to fight or run away. It is controlled by the sympathetic nervous system, and adrenaline is released from the adrenal glands, increasing heart rate and breathing, dilating the pupils and slowing digestion. The James-Lange theory says physical arousal comes first and we then interpret it as an emotion. The stages are: event, physiological arousal, interpretation of the arousal, then emotion.",
  apply:"The footsteps are the event. Leah's sympathetic nervous system triggers fight or flight: adrenaline makes her heart pound and her breathing speed up, and she runs. According to James-Lange, she only feels terrified after interpreting her body's arousal, which matches her realising she is scared once she is already running.",
  tdee:[
   ["One weakness of the James-Lange theory is that there is contradictory evidence.","This means research has found results that go against the theory.","For example, people with paralysis and no bodily sensation still feel emotions.","This is a weakness because emotion can't depend on noticing physical arousal first, so the theory can't be completely right."],
   ["Another weakness is that there is an alternative theory.","This means a different theory may explain emotion better.","For example, Cannon argued that emotion and physical arousal happen at the same time.","This is a weakness because the order James-Lange describes may be wrong."],
   ["A further weakness is that the theory is reductionist.","This means it explains emotion using only physical arousal.","For example, Schachter and Singer's two-factor theory adds a cognitive element: we use social cues to decide what our arousal means.","This is a weakness because James-Lange ignores the role of thinking, so it is an incomplete explanation of emotion."]],
  ao:{AO1:["Sympathetic nervous system and adrenaline (adrenal glands)","Physiological changes (heart rate, breathing, pupils, digestion)","James-Lange: arousal comes before emotion","Stages: event, arousal, interpretation, emotion"],
      AO2:["Footsteps = event; pounding heart and running = arousal","Leah realises she is terrified after the arousal, as predicted"],
      AO3:["TDEE: contradictory evidence (paralysis)","TDEE: alternative theory (Cannon-Bard)","TDEE: reductionist (Schachter and Singer's cognitive element)"]}},
 {id:"b3", t:"Brain & neuropsychology", kind:"theory", q:"Describe and evaluate Hebb's theory of learning and neuronal growth.",
  desc:"Hebb's theory says the brain changes as we learn, because connections between neurons get stronger the more they are used. When we learn something, a memory trace called an engram is left in the brain, and it is strengthened through repeated practice and rehearsal. When one neuron repeatedly excites another, the synaptic knob grows (neuronal growth), and groups of neurons that fire together form cell assemblies, so skills become more efficient. This means the brain is not fixed and can change with learning (plasticity).",
  tdee:[
   ["One strength of Hebb's theory is that it has practical applications in education.","This means it can be used to improve learning in the real world.","For example, it suggests practice and revision strengthen learning, so students should revise regularly.","This is a strength because it gives students and teachers a clear, scientific reason to use repeated practice."],
   ["Another strength is that it has practical applications in rehabilitation.","This means it can help people recover after brain damage.","For example, if the brain can form new connections, people may regain skills after damage through practice.","This is a strength because it gives hope and a method for people recovering from brain injuries."],
   ["However, one weakness is that the theory is reductionist.","This means it explains learning using only its most basic parts.","For example, it explains all learning in terms of neuron connections and ignores motivation, environment and emotion.","This is a weakness because these factors also affect how well we learn, so the theory is an incomplete explanation."]],
  ao:{AO1:["Connections between neurons strengthen with use","Engram strengthened by repeated practice","Neuronal growth / cell assemblies","Plasticity: the brain is not fixed"],
      AO3:["TDEE: practical application (education / revision)","TDEE: practical application (rehabilitation)","TDEE: reductionist (ignores motivation, environment, emotion)"]}},
 // ---------- PSYCHOLOGICAL PROBLEMS ----------
 {id:"x1", t:"Psychological problems", kind:"theory", q:"Describe and evaluate the biological explanation of depression and the use of antidepressants to treat it.",
  desc:"The biological explanation says depression is caused by low levels of the neurotransmitter serotonin, which regulates mood, sleep, appetite and aggression. Low serotonin may be genetic (we inherit a poor ability to produce it) or environmental (not enough tryptophan, which the body needs to make serotonin, in the diet). Antidepressants such as SSRIs (selective serotonin reuptake inhibitors) block the reuptake of serotonin into the presynaptic neuron. This means more serotonin stays in the synapse and is passed on, improving mood, sleep and energy.",
  tdee:[
   ["One strength of SSRIs is that they are a practical treatment.","This means they are easy to use in the real world.","For example, they are cheap, quick and easy to take compared with therapy such as CBT.","This is a strength because many people can get treatment quickly without waiting for therapy."],
   ["One weakness of SSRIs is that they have side effects.","This means they cause unwanted effects as well as treating depression.","For example, side effects include insomnia, weight change, nausea, anxiety and sometimes suicidal thoughts.","This is a weakness because people may stop taking them, so the treatment may not work."],
   ["Another weakness is that the biological explanation is reductionist.","This means it explains depression using only brain chemistry.","For example, it ignores the negative thinking described by the cognitive explanation, and SSRIs raise serotonin straight away but take weeks to work, suggesting other factors (or a placebo effect) are involved.","This is a weakness because depression may have psychological causes too, so treating only brain chemistry may not be enough."]],
  ao:{AO1:["Low serotonin causes depression","Genetic and/or environmental (tryptophan) causes","SSRIs block reuptake","More serotonin stays in the synapse and improves mood"],
      AO3:["TDEE: practical (cheap, quick, easy)","TDEE: side effects","TDEE: reductionist (ignores cognitive factors / delay suggests placebo)"]}},
 {id:"x2", t:"Psychological problems", kind:"theory", sc:"After failing one test, Sam says: 'I'm useless at everything, nobody likes me, and I'll never pass anything.' He has felt low for several weeks.",
  q:"Using the cognitive explanation of depression, explain Sam's thinking. Evaluate CBT as a treatment for depression.",
  desc:"The cognitive explanation says depression is caused by negative, irrational thinking. A negative self-schema is a set of negative beliefs about yourself, often developed through negative experiences in childhood, which is used to interpret new information. Beck's negative triad is negative views about the self, the world and the future. CBT (cognitive behavioural therapy) aims to challenge and change irrational thoughts and behaviours, using disputing (the therapist asks 'Where is the evidence?') and thought diaries recording unpleasant emotions, the thoughts behind them and a rational response.",
  apply:"Sam shows Beck's negative triad: negative about himself ('I'm useless'), the world ('nobody likes me') and the future ('I'll never pass'). He also makes a global attribution, believing one failure applies to every area of his life, which fits a negative self-schema.",
  tdee:[
   ["One strength of CBT is that it is a long-term treatment.","This means its benefits can last after treatment has ended.","For example, clients learn skills such as disputing and thought diaries that they can use again whenever symptoms return.","This is a strength because Sam could use these skills to challenge negative thoughts in the future, reducing the chance of relapse."],
   ["Another strength is that CBT is holistic.","This means it treats the whole person rather than just one part.","For example, it targets both thoughts and behaviour, rather than only brain chemistry like antidepressants.","This is a strength because it tackles the negative thinking that the cognitive explanation says causes depression."],
   ["However, one weakness is that CBT takes time and effort.","This means clients must work hard over many sessions for it to succeed.","For example, keeping thought diaries and challenging thoughts is demanding, especially for someone with low energy and motivation.","This is a weakness because some clients may drop out before it helps them."]],
  ao:{AO1:["Negative, irrational thinking causes depression","Negative self-schema and Beck's negative triad","CBT described: disputing / thought diary"],
      AO2:["Sam shows the negative triad: self, world and future","Sam makes a global attribution from one failed test"],
      AO3:["TDEE: long-term (skills)","TDEE: holistic","TDEE: time and effort (possible drop-out)"]}},
 {id:"x3", t:"Psychological problems", kind:"theory", sc:"Jake's father and uncle both had alcohol problems. Jake started drinking at 15 with a group of older friends, and now at 19 he cannot stop, even though it is affecting his health.",
  q:"Using your knowledge of explanations of addiction, explain Jake's addiction. Evaluate the genetic explanation of addiction.",
  desc:"Addiction is being unable to stop or control using a substance or doing a behaviour. A genetic vulnerability is a biological predisposition, inherited in the genes, to develop a condition. Kaij studied 174 pairs of male twins in Sweden, where at least one twin was registered with the temperance board; MZ twins had a higher concordance rate than DZ twins, but not 100%. Peer influence is the effect that people similar to us have on our behaviour, and it is most powerful in adolescence. The diathesis-stress model says a disorder develops when a genetic vulnerability (diathesis) is triggered by stressful experiences, such as peer pressure.",
  apply:"Jake's father and uncle had alcohol problems, suggesting he has inherited a genetic vulnerability. He started drinking at 15 with older friends, so peer influence during adolescence acted as the trigger. This fits the diathesis-stress model.",
  tdee:[
   ["One strength of the genetic explanation is that it has supporting research.","This means studies have found evidence that addiction runs in families because of genes.","For example, Kendler et al. (1997) found MZ twins had a 48% chance and DZ twins a 33% chance of a co-twin also being addicted to alcohol.","This is a strength because the higher MZ concordance suggests genes play a role, increasing the validity of the explanation."],
   ["One weakness is that Kaij's research used a biased sample.","This means the participants didn't represent the target population.","For example, Kaij only studied male Swedish twins, and people only got onto the temperance board after public problems.","This is a weakness because the findings may not apply to women or to people whose addiction stays private."],
   ["Another weakness is that the genetic explanation is reductionist.","This means it explains addiction using only genes.","For example, MZ concordance is not 100%, so environmental factors such as peer influence must also play a role.","This is a weakness because it ignores the environment; the diathesis-stress model, which combines genes and environment, is a more complete explanation."]],
  ao:{AO1:["Genetic vulnerability; Kaij's twin study (174 male twin pairs, Sweden)","MZ concordance higher than DZ but not 100%","Peer influence (strongest in adolescence)","Diathesis-stress model"],
      AO2:["Father/uncle with alcohol problems suggests genetic vulnerability","Drinking at 15 with older friends shows peer influence as the trigger","Combines both through diathesis-stress"],
      AO3:["TDEE: supporting research (Kendler 48% vs 33%)","TDEE: biased sample (Kaij: male, Swedish, temperance board)","TDEE: reductionist (not 100%; diathesis-stress is better)"]}},
];

// GRAVE (studies) / SPACER (theories) letter for each TDEE paragraph, in order
const EXT_TAGS = {m1:"CRC", m2:"CPC", m3:"VGR", p1:"CCR", p2:"CCC", p3:"VGR", d1:"CSP", d2:"CPC", d3:"SPP",
  s1:"REG", s2:"VEV", s3:"RVG", l1:"CCA", l2:"AVV", l3:"VAG", l4:"VVV", b1:"GVA", b2:"CAR", b3:"PPR", x1:"PER", x2:"PRP", x3:"CCR"};
const GRAVE_N = {G:"Generalisability", R:"Reliability", A:"Application", V:"Validity", E:"Ethics"};
const SPACER_N = {S:"Scientific", P:"Practical applications", A:"Alternative theories", C:"Credibility", E:"Ethical issues", R:"Reductionism"};
EXT.find(x=>x.id==="l3").kind="study";
EXT.forEach(x=>{ if(!x.model) x.model=[x.desc, x.apply||"", ...(x.tdee||[]).map(p=>p.join(" "))].filter(Boolean).join("\n\n"); });


/* ================= 9-MARK PRACTICE (UI) ================= */
const EXT_LEVELS = [
  [1,"Level 1 (1–3 marks)","Some basic, relevant knowledge, but little or no evaluation, or evaluation points that are just listed. May be brief, unclear or contain errors."],
  [2,"Level 2 (4–6 marks)","Mostly accurate description with some evaluation, but fewer than three TDEE paragraphs, or parts of TDEE missing (often Define or Explain)."],
  [3,"Level 3 (7–9 marks)","Accurate, detailed description (four key points / aim, method, results, conclusion), applied to the scenario if there is one, and three full TDEE paragraphs."],
];
const ext = {phase:"list", filter: mockPeriod() ? "mock" : "all", cur:null, timer:null, end:0, ticks:new Set(), level:0};
G.ext = G.ext || {done:{}, drafts:{}};
/* ---- Essay plan builder: drag (or tap) idea cards into a 9-mark frame, or type your own notes, then compare with the model plan ---- */
const PL_PARTS=[["T","Term","One strength / weakness is…"],["D","Define","This means that…"],["E","Evidence","For example…"],["X","Explain","This is a strength / weakness because…"]];
const plCan = x => !!(x && x.tdee && x.tdee.length>=2);
function plSlots(x){ const S=[], a1=(x.ao&&x.ao.AO1)||[];
  a1.forEach((_,i)=>S.push({id:"d"+i, sec:"d", lab:`Point ${i+1}`}));
  if(x.sc && x.ao && x.ao.AO2 && x.ao.AO2.length) S.push({id:"a0", sec:"a", lab:"Link to the scenario"});
  x.tdee.forEach((p,i)=>PL_PARTS.forEach((pt,j)=>S.push({id:`t${i}${j}`, sec:"t", p:i, j, lab:pt[1], hint:pt[2]})));
  return S; }
function plCards(x){ if(x._plc) return x._plc; const C=[], a1=(x.ao&&x.ao.AO1)||[];
  a1.forEach((s,i)=>C.push({k:"d", i, txt:s}));
  if(x.sc && x.ao && x.ao.AO2) x.ao.AO2.slice(0,1).forEach((s,i)=>C.push({k:"a", i, txt:s}));
  x.tdee.forEach((p,i)=>p.forEach((s,j)=>C.push({k:"t", p:i, j, txt:s})));
  // two decoys from another topic: they don't belong in this answer
  const others=EXT.filter(o=>o.t!==x.t && o.tdee && o.tdee.length), r=seeded(x.id.split("").reduce((a,c)=>a*31+c.charCodeAt(0),7));
  for(let n=0;n<2 && others.length;n++){ const o=others.splice(Math.floor(r()*others.length),1)[0]; const usesAO1=n===0 && o.ao && o.ao.AO1 && o.ao.AO1.length; C.push({k:"x", from:o.t, txt: usesAO1 ? o.ao.AO1[0] : o.tdee[0][0]}); }
  C.forEach((c,i)=>c.n=i); const order=C.map(c=>c.n); for(let i=order.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; }
  return x._plc={cards:C, order}; }
function seeded(s){ let a=s>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
function plState(x){ G.ext.plans=G.ext.plans||{}; return G.ext.plans[x.id]=G.ext.plans[x.id]||{}; }
let plPick=null;   // card number picked by tapping, waiting for a gap
function plSlotHTML(x, s, st, cmp){ const v=st[s.id], C=plCards(x).cards;
  let body;
  if(v && v.c!==undefined){ const c=C[v.c]; body=`<div class="pl-card placed" data-pc="${c.n}"><span>${esc(c.txt)}</span>${cmp?"":`<button class="pl-x" data-unplace="${s.id}" aria-label="Take this card out">✕</button>`}</div>`; }
  else body=`<textarea class="pl-note" data-note="${s.id}" rows="1" placeholder="${esc(s.hint||"Type a note, or drop a card here")}" ${cmp?"readonly":""}>${esc(v&&v.t||"")}</textarea>`;
  let fb="";
  if(cmp){ const r=plJudge(x, s, st); fb=`<div class="pl-fb pf-${r[0]}">${r[1]}</div>`; }
  return `<div class="pl-slot ${v&&v.c!==undefined?"full":""}" data-slot="${s.id}"><span class="pl-lab">${esc(s.lab)}</span>${body}${fb}</div>`; }
function plJudge(x, s, st){ const v=st[s.id], C=plCards(x).cards;
  if(!v || (v.c===undefined && !(v.t||"").trim())) return ["empty","Empty. "+plModelFor(x,s)];
  if(v.c===undefined) return ["own","✍️ Your own note: check it against the model. "+plModelFor(x,s)];
  const c=C[v.c];
  if(c.k==="x") return ["no",`✗ This is about ${esc(TMAP[c.from].name)}, not this question. `+plModelFor(x,s)];
  if(s.sec==="d") return c.k==="d" ? ["ok","✓ A describe (AO1) point."] : ["no","✗ This isn't a describe point. "+plModelFor(x,s)];
  if(s.sec==="a") return c.k==="a" ? ["ok","✓ Applied to the scenario."] : ["no","✗ This doesn't link to the scenario. "+plModelFor(x,s)];
  if(c.k!=="t") return ["no",`✗ This belongs in the describe section, not the ${PL_PARTS[s.j][1]} step.`];
  if(c.j!==s.j) return ["no",`✗ Wrong step: this is the ${PL_PARTS[c.j][1]} sentence.`];
  const T=st[`t${s.p}0`], first = T && T.c!==undefined ? C[T.c] : null;
  if(s.j>0 && first && first.k==="t" && first.j===0 && first.p!==c.p) return ["half","◐ Right step, but it's from a different paragraph to your Term sentence."];
  return ["ok",`✓ ${PL_PARTS[s.j][1]}.`]; }
function plModelFor(x,s){ if(s.sec==="d"){ return `<span class="muted">Model point: ${esc(x.ao.AO1[+s.id.slice(1)]||x.ao.AO1[0])}</span>`; }
  if(s.sec==="a") return `<span class="muted">Model: ${esc(x.ao.AO2[0])}</span>`;
  return `<span class="muted">Model: ${esc(x.tdee[s.p][s.j])}</span>`; }
function renderEssayPlan(area, head, x){
  const st=plState(x), S=plSlots(x), cmp=ext.planCmp, {cards, order}=plCards(x);
  const used=new Set(Object.values(st).filter(v=>v.c!==undefined).map(v=>v.c));
  const sec=(k,h,sub)=>{ const L=S.filter(s=>s.sec===k); if(!L.length) return "";
    if(k!=="t") return `<div class="pl-sec"><h4>${h} <small>${sub}</small></h4>${L.map(s=>plSlotHTML(x,s,st,cmp)).join("")}</div>`;
    return `<div class="pl-sec"><h4>${h} <small>${sub}</small></h4>${x.tdee.map((_,p)=>`<div class="pl-para"><b>Paragraph ${p+1}</b>${L.filter(s=>s.p===p).map(s=>plSlotHTML(x,s,st,cmp)).join("")}</div>`).join("")}</div>`; };
  let score="";
  if(cmp){ const R=S.map(s=>plJudge(x,s,st)[0]); const ok=R.filter(r=>r==="ok").length, own=R.filter(r=>r==="own").length;
    score=`<div class="pl-score"><b>${ok}/${S.length}</b> cards in the right place${own?` · ${own} note${own>1?"s":""} of your own to check`:""}. ${ok===S.length?"Perfect plan! 🎉":"Read the model under each gap, then fix your plan or write it up."}</div>`; }
  area.innerHTML=head+`
    <div class="pl-intro"><b>🧩 Plan it first.</b> Drag idea cards into the gaps (or tap a card, then tap a gap). You can type your own notes in any gap instead. Watch out: two cards don't belong in this answer.</div>
    ${score}
    <div class="pl-wrap ${cmp?"cmp":""}">
      <div class="pl-frame">${sec("d","Describe (AO1)","4 marks: key points")}${sec("a","Apply (AO2)","use the scenario")}${sec("t","Evaluate (AO3)","TDEE: Term, Define, Evidence, Explain")}</div>
      ${cmp?"":`<div class="pl-bank"><h4>Idea cards <small>${cards.length-used.size} left</small></h4><div class="pl-cards">${order.filter(n=>!used.has(n)).map(n=>`<div class="pl-card ${plPick===n?"picked":""}" data-card="${n}" tabindex="0" role="button" aria-pressed="${plPick===n}">${esc(cards[n].txt)}</div>`).join("")||'<p class="muted">All cards used.</p>'}</div></div>`}
    </div>
    <div class="card-actions"><button class="btn ghost" id="plBack">← Back to the question</button>${cmp?`<button class="btn ghost" id="plFix">✏️ Fix my plan</button>`:`<button class="btn ghost" id="plClear">Clear plan</button><button class="btn" id="plCmp">Compare with the model plan</button>`}${cmp?`<button class="btn" id="plWrite">Write it up →</button>`:""}</div></div>`;
  const place=(n, slotId)=>{ Object.keys(st).forEach(k=>{ if(st[k].c===n) delete st[k]; }); st[slotId]={c:n}; plPick=null; save(); sfx("tick"); renderExt(); };
  area.querySelectorAll("[data-note]").forEach(t=>{ const fit=()=>{ t.style.height="auto"; t.style.height=t.scrollHeight+"px"; }; fit();
    t.oninput=()=>{ fit(); const v=t.value; if(v.trim()) st[t.dataset.note]={t:v}; else delete st[t.dataset.note]; clearTimeout(t._s); t._s=setTimeout(save,400); };
    t.onfocus=()=>{ if(plPick!==null){ place(plPick, t.dataset.note); } }; });
  area.querySelectorAll("[data-unplace]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); delete st[b.dataset.unplace]; save(); renderExt(); });
  area.querySelectorAll("[data-slot]").forEach(s=>s.addEventListener("click",()=>{ if(plPick!==null && !cmp) place(plPick, s.dataset.slot); }));
  area.querySelectorAll("[data-card]").forEach(el=>{ const n=+el.dataset.card;
    el.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); plPick = plPick===n?null:n; renderExt(); const f=area.querySelector(`[data-card="${n}"]`); if(f) f.focus(); } };
    el.onpointerdown=e=>{ if(e.button>0) return; const sx=e.clientX, sy=e.clientY; let ghost=null, over=null;
      const mv=ev=>{ if(!ghost && Math.hypot(ev.clientX-sx, ev.clientY-sy)<7) return; ev.preventDefault();
        if(!ghost){ ghost=el.cloneNode(true); ghost.classList.add("pl-ghost"); ghost.style.width=el.offsetWidth+"px"; document.body.appendChild(ghost); el.classList.add("dragging"); }
        ghost.style.left=ev.clientX+"px"; ghost.style.top=ev.clientY+"px";
        ghost.hidden=true; const u=document.elementFromPoint(ev.clientX, ev.clientY); ghost.hidden=false;
        const sl=u && u.closest(".pl-slot"); if(over && over!==sl) over.classList.remove("over"); if(sl) sl.classList.add("over"); over=sl;
        if(ev.clientY<60) scrollBy(0,-12); else if(ev.clientY>innerHeight-60) scrollBy(0,12); };
      const up=ev=>{ removeEventListener("pointermove",mv); removeEventListener("pointerup",up); removeEventListener("pointercancel",up);
        if(ghost){ ghost.remove(); el.classList.remove("dragging"); if(over){ over.classList.remove("over"); place(n, over.dataset.slot); } }
        else { plPick = plPick===n?null:n; renderExt(); } };
      addEventListener("pointermove",mv,{passive:false}); addEventListener("pointerup",up); addEventListener("pointercancel",up); };
    el.style.touchAction="none"; });
  $("#plBack").onclick=()=>{ plPick=null; ext.phase="write"; ext.planCmp=false; renderExt(); };
  const c=$("#plCmp"); if(c) c.onclick=()=>{ plPick=null; ext.planCmp=true; track("plan_compare", x.id); renderExt(); area.scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
  const fx=$("#plFix"); if(fx) fx.onclick=()=>{ ext.planCmp=false; renderExt(); };
  const cl=$("#plClear"); if(cl) cl.onclick=()=>{ if(!Object.keys(st).length || confirm("Clear your whole plan?")){ G.ext.plans[x.id]={}; plPick=null; save(); renderExt(); } };
  const w=$("#plWrite"); if(w) w.onclick=()=>{ ext.phase="write"; ext.planCmp=false; renderExt(); const ta=$("#extAns"); if(ta) ta.focus({preventScroll:true}); };
}
/** Your plan as a short list, shown above the answer box while you write */
function plSummaryHTML(x){ if(!plCan(x)) return ""; const st=(G.ext.plans||{})[x.id]; if(!st || !Object.keys(st).length) return "";
  const C=plCards(x).cards, S=plSlots(x), line=s=>{ const v=st[s.id]; if(!v) return ""; const t=v.c!==undefined?C[v.c].txt:v.t; return t&&t.trim()?`<li><b>${esc(s.sec==="t"?`P${s.p+1} ${s.lab}`:s.lab)}:</b> ${esc(t)}</li>`:""; };
  return `<details class="pl-sum" open><summary>📋 Your plan</summary><ul>${S.map(line).join("")}</ul></details>`; }

function extList(){ return EXT.filter(x=> ext.filter==="all" ? true : ext.filter==="mock" ? MOCK_TOPICS.includes(x.t) : x.t===ext.filter); }
function renderExt(){
  const area=$("#extArea"); clearInterval(ext.timer);
  if(ext.phase==="list"){
    const list=extList(), done=Object.keys(G.ext.done).length;
    const chip=(k,label,c)=>`<button class="extf" style="--c:${c||"var(--ink)"}" aria-pressed="${ext.filter===k}" data-ef="${esc(k)}">${label}</button>`;
    area.innerHTML=`<div class="ext-intro"><div><h3>✍️ 9-mark practice <span class="sticky" aria-label="Double XP">2× XP<small>every answer!</small></span></h3><p class="muted">Describe for 4 marks (a study: aim, method, results, conclusion; a theory: four key points), then write three TDEE paragraphs for 5 marks: Term, Define, Evidence, Explain. Use GRAVE for a study and SPACER for a theory. Then mark it yourself against the model answer. New: tap 🧩 Plan it first on a question to build a plan from idea cards. ${done}/${EXT.length} done.</p></div>
      <button class="btn" id="extRand" ${list.length?"":"disabled"}>🎲 Random question</button></div>
      <div class="ext-filters">${chip("mock","🎯 Mock topics")}${chip("all","All")}${TOPICS.filter(t=>EXT.some(x=>x.t===t.key)).map(t=>chip(t.key,esc(t.name),t.c)).join("")}</div>
      <div class="ext-list">${list.map(x=>{ const t=TMAP[x.t], d=G.ext.done[x.id], dr=G.ext.drafts[x.id];
        return `<button class="ext-item" style="--c:${t.c}" data-ex="${x.id}"><span class="tag">${esc(t.name)}${x.sc?' · <span class="muted">Scenario</span>':""}</span><b>${esc(x.q)}</b><span class="ext-st">${d?`✅ Done · you said Level ${d.lvl}`:dr?"✏️ Draft saved":"9 marks"}</span></button>`; }).join("")}</div>`;
    area.querySelectorAll("[data-ef]").forEach(b=>b.onclick=()=>{ ext.filter=b.dataset.ef; renderExt(); });
    area.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>extOpen(b.dataset.ex));
    $("#extRand").onclick=()=>{ const l=extList(), fresh=l.filter(x=>!G.ext.done[x.id]); const p=(fresh.length?fresh:l); extOpen(p[Math.floor(Math.random()*p.length)].id); };
    return;
  }
  const x=ext.cur, t=TMAP[x.t];
  const head=`<div class="quiz-q ext-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">9 marks · ${x.kind==="study"?"study: use GRAVE":x.kind==="theory"?"theory: use SPACER":"about 12 minutes"}</span></div>${x.sc?`<div class="sc">${esc(x.sc)}</div>`:""}<div class="q has-sc">${esc(x.q)}</div>`;
  if(ext.phase==="plan"){ renderEssayPlan(area, head, x); return; }
  if(ext.phase==="write"){
    const draft=G.ext.drafts[x.id]||"";
    area.innerHTML=head+`
      <div class="ext-tools">${plCan(x)?`<button class="btn ghost" id="extPlan">🧩 ${(G.ext.plans||{})[x.id]&&Object.keys(G.ext.plans[x.id]).length?"Edit my plan":"Plan it first"}</button>`:""}<button class="btn ghost" id="extTimer">⏱️ Start 12-minute timer</button><span class="ext-time" id="extTime" aria-live="off"></span><span class="spacer"></span><span class="muted" id="extWc"></span></div>
      ${plSummaryHTML(x)}
      <label for="extAns" class="muted" style="display:block;margin:4px 0 6px;font-size:15px">Your answer (saved in this browser as you type)</label>
      <textarea id="extAns" class="ext-ans" placeholder="1. Describe (4 marks): ${x.kind==="study"?"aim, method, results, conclusion":x.kind==="design"?"hypothesis, IV/DV, design, sample, controls":"four separate key points"}.${x.sc?" Then apply it to the scenario.":""}${x.tdee?` 2. Three TDEE paragraphs (5 marks): Term, Define ('This means that…'), Evidence ('For example…'), Explain ('This is a strength/weakness because…'). Use ${x.kind==="study"?"GRAVE":"SPACER"} to pick your points.`:""}">${esc(draft)}</textarea>
      <div class="card-actions"><button class="btn ghost" id="extBack">← All questions</button><button class="btn" id="extReveal">Reveal model answer and mark scheme</button></div></div>`;
    const ta=$("#extAns"), wc=()=>{ const n=(ta.value.trim().match(/\S+/g)||[]).length; $("#extWc").textContent=`${n} word${n===1?"":"s"}`; };
    let st; ta.oninput=()=>{ wc(); clearTimeout(st); st=setTimeout(()=>{ if(ta.value.trim()) G.ext.drafts[x.id]=ta.value; else delete G.ext.drafts[x.id]; save(); },400); };
    wc();
    $("#extTimer").onclick=()=>{ ext.end=Date.now()+12*60000; clearInterval(ext.timer); ext.timer=setInterval(extTick,500); extTick(); $("#extTimer").textContent="↺ Restart timer"; };
    $("#extBack").onclick=()=>{ ext.phase="list"; renderExt(); };
    const pb=$("#extPlan"); if(pb) pb.onclick=()=>{ G.ext.drafts[x.id]=ta.value; if(!ta.value.trim()) delete G.ext.drafts[x.id]; save(); clearInterval(ext.timer); ext.phase="plan"; ext.planCmp=false; anPlay("plan"); renderExt(); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    $("#extReveal").onclick=()=>{ G.ext.drafts[x.id]=ta.value; save(); ext.phase="review"; ext.ticks=new Set(); ext.level=0; renderExt(); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  // review
  const mine=(G.ext.drafts[x.id]||"").trim(); let n=0;
  const aoGroups=Object.entries(x.ao);
  if(x.tdee) aoGroups.push(["TDEE", [x.kind==="study"?"Description covers aim, method, results and conclusion":"Description has four separate key points", ...(x.sc?["Applied your knowledge to the scenario"]:[]), `${x.tdee.length===3?"Three":x.tdee.length} separate evaluation paragraphs`, "Every evaluation paragraph has a Term, Define, Evidence and Explain (or PEE if there's no term to define)", `Chose your points using ${x.kind==="study"?"GRAVE":"SPACER"}`]]);
  const groups=aoGroups.map(([ao,pts])=>`<div class="ext-ao"><h4>${ao==="TDEE"?"Structure":ao} <span class="muted">${{AO1:"Knowledge and understanding",AO2:"Application",AO3:"Analysis and evaluation",TDEE:"Department structure: describe + three TDEE"}[ao]}</span></h4>${pts.map(p=>{ const i=n++; return `<label class="ext-pt"><input type="checkbox" data-pt="${i}" ${ext.ticks.has(i)?"checked":""}><span>${esc(p)}</span></label>`; }).join("")}</div>`).join("");
  area.innerHTML=head+`</div>
    <div class="compare ext-compare"><div><h4>Your answer</h4>${mine?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">You didn\'t write anything. Try writing your own answer before reading the model next time.</span>'}</div>
      <div class="model" style="--c:${t.c}"><h4>Model answer</h4>${extModelHTML(x)}</div></div>
    <div class="box ext-mark"><h3>Mark it yourself <small>Tick each point your answer includes</small></h3>${groups}
      <h4 style="margin:16px 0 8px">Which level do you think you reached?</h4>
      <div class="ext-levels">${EXT_LEVELS.map(([v,l,dsc])=>`<button class="ext-lvl" aria-pressed="${ext.level===v}" data-lv="${v}"><b>${l}</b><span>${dsc}</span></button>`).join("")}</div>
      <p class="muted" style="font-size:14px">This is self-marked practice: be honest, and ask your teacher if you're not sure.</p>
      <div class="card-actions"><button class="btn ghost" id="extEdit">← Keep editing</button><button class="btn good" id="extDone" ${ext.level?"":"disabled"}>Finish and claim XP</button></div></div>`;
  area.querySelectorAll("[data-pt]").forEach(c=>c.onchange=()=>{ const i=+c.dataset.pt; c.checked?ext.ticks.add(i):ext.ticks.delete(i); });
  area.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{ ext.level=+b.dataset.lv; area.querySelectorAll("[data-lv]").forEach(z=>z.setAttribute("aria-pressed", +z.dataset.lv===ext.level)); $("#extDone").disabled=false; });
  $("#extEdit").onclick=()=>{ ext.phase="write"; renderExt(); };
  $("#extDone").onclick=()=>{
    const prevE=G.ext.done[x.id], first=!prevE, words=String(G.ext.drafts[x.id]||"").trim().split(/\s+/).filter(Boolean).length;
    const xp = words<30 ? 0 : (first ? Math.min(30+5*ext.ticks.size, 80) : prevE.d===today() ? 0 : 10) * 2;   // 9-mark answers earn double XP; needs a real attempt, and repeats pay once a day
    G.ext.done[x.id]={lvl:ext.level, ticks:ext.ticks.size, d:today()}; delete G.ext.drafts[x.id]; track("nine_mark_done", `${x.id}: level ${ext.level}`);
    G.st.ext=(G.st.ext||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
    if(xp) addXP(xp, $("#extDone"), `+${xp} XP`); sfx("badge"); if(ext.level===3) confetti(120);
    toast("✍️", `Extended answer done!${xp?` +${xp} XP`:""}`, words<30?"Write at least 30 words to earn XP for a 9-mark answer.":!xp?"You've already had XP for this one today.":first?`${ext.ticks.size} creditworthy point${ext.ticks.size===1?"":"s"} ticked.`:"Repeat answers earn a smaller bonus.");
    checkBadges(); save(); ext.phase="list"; renderExt();
  };
}
function extModelHTML(x){
  if(!x.tdee) return x.model.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("");
  const lab=["T","D","E","E"], cls=["td-t","td-d","td-e","td-x"];
  return `<p class="ext-sec">Description <span>(AO1)</span></p><p>${esc(x.desc)}</p>`
    + (x.apply?`<p class="ext-sec">Application <span>(AO2)</span></p><p>${esc(x.apply)}</p>`:"")
    + `<p class="ext-sec">Evaluation <span>(AO3) · three TDEE paragraphs</span></p>`
    + x.tdee.map((par,pi)=>{ const L=(EXT_TAGS[x.id]||"")[pi], fw=x.kind==="study"?"GRAVE":"SPACER", nm=L&&(x.kind==="study"?GRAVE_N:SPACER_N)[L];
        return (nm?`<span class="fw-tag">${fw}: <b>${L}</b> · ${nm}</span>`:"")+`<p class="tdeep">${par.map((s,i)=>`<span class="${cls[i]}"><b class="tdl">${lab[i]}</b>${esc(s)}</span>`).join(" ")}</p>`; }).join("")
    + `<p class="td-key"><span class="td-t"><b class="tdl">T</b>Term</span> <span class="td-d"><b class="tdl">D</b>Define</span> <span class="td-e"><b class="tdl">E</b>Evidence</span> <span class="td-x"><b class="tdl">E</b>Explain</span></p>`;
}
function extOpen(id){ anPlay("9-mark"); ext.cur=EXT.find(x=>x.id===id); ext.phase="write"; renderExt(); const ta=$("#extAns"); if(ta) ta.focus({preventScroll:true}); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); }
function extTick(){ const el=$("#extTime"); if(!el){ clearInterval(ext.timer); return; } const left=ext.end-Date.now();
  if(left<=0){ clearInterval(ext.timer); el.textContent="⏰ Time's up! Finish your sentence."; el.classList.add("low"); sfx("no"); return; }
  const s=Math.ceil(left/1000); el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} left`; el.classList.toggle("low", left<120000); }
document.querySelectorAll("[data-qm]").forEach(b=>b.onclick=()=>setQuizMode(b.dataset.qm));

const SKILLS = window.FOUNT_SKILLS;   // from content.js

/* ================= EXAM SKILLS (Skills strand workbook + homework booklet) ================= */
G.skills = G.skills || {done:{}, drafts:{}};
const sk = {cur:null, idx:0, rev:{}, marks:{}};
const skItemMax = it => it.parts.reduce((a,p)=>a+p.m,0);
function skStimHTML(blocks){
  return (blocks||[]).map(b=>{
    if(b.p) return `<p>${esc(b.p)}</p>`;
    const w=Math.max(...b.table.map(r=>r.length));
    return `<div class="sk-tw"><table class="sk-t">${b.table.map((r,i)=>{ const row=Array(w-r.length).fill("").concat(r);
      return `<tr>${row.map((c,j)=>i===0||j===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`; }).join("")}</table></div>`;
  }).join("");
}
function skProgress(s){ const its=s.items, d=its.filter(it=>G.skills.done[it.id]);
  const got=d.reduce((a,it)=>a+G.skills.done[it.id].m,0), of=d.reduce((a,it)=>a+G.skills.done[it.id].of,0);
  return {n:d.length, tot:its.length, pct: of? Math.round(got/of*100) : null}; }
function renderSkills(){
  const area=$("#skillArea");
  if(!sk.cur){
    const all=SKILLS.flatMap(s=>s.items), done=all.filter(it=>G.skills.done[it.id]).length;
    area.innerHTML=`<div class="ext-intro"><div><h3>🧩 Exam skills <span class="sticky" aria-label="Double XP">2× XP<small>every question!</small></span></h3><p class="muted">One section for every type of exam question, from the skills strand workbook. Learn the method, try the practice questions, then mark yourself against the mark scheme. ${done}/${all.length} questions done.</p></div>
      <button class="btn" id="skDrill">📋 Drill exam-skills cards</button></div>
      <div class="sk-grid">${SKILLS.map(s=>{ const p=skProgress(s);
        return `<button class="sk-card" data-sk="${s.n}"><span class="sk-ic" aria-hidden="true">${s.icon}</span><span class="sk-tx"><span class="muted sk-no">Skill ${s.n}</span><b>${esc(s.title)}</b><span class="sk-tag">${esc(s.tag)}</span>
          <span class="sk-pr"><span class="bar"><i style="width:${p.n/p.tot*100}%"></i></span><span>${p.n}/${p.tot}${p.pct!==null?` · ${p.pct}%`:""}</span></span></span></button>`; }).join("")}</div>`;
    area.querySelectorAll("[data-sk]").forEach(b=>b.onclick=()=>{ sk.cur=SKILLS.find(s=>s.n===+b.dataset.sk); const f=sk.cur.items.findIndex(it=>!G.skills.done[it.id]); sk.idx=f<0?0:f; renderSkills(); $("#skillArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); });
    $("#skDrill").onclick=()=>{ $("#tab-arcade").click(); setTimeout(()=>startArc("exam"),0); };
    return;
  }
  const s=sk.cur;
  area.innerHTML=`<div class="card-actions" style="justify-content:flex-start;margin:0 0 10px"><button class="btn ghost" id="skBack">← All exam skills</button></div>
    <div class="box sk-method"><div class="muted sk-no">Skill ${s.n} · the method</div><h3>${s.icon} ${esc(s.title)}</h3><p class="sk-lead">${esc(s.tag)}</p>
      <ol class="sk-steps">${s.steps.map(([l,t])=>`<li><b>${esc(l)}</b><span>${esc(t)}</span></li>`).join("")}</ol>
      <p class="sk-watch"><b>⚠️ Watch out:</b> ${esc(s.watch)}</p>
      ${s.n===19?`<button class="btn" id="sk9">✍️ Go to 9-mark practice</button>`:""}</div>
    <h3 class="sk-h">Practice questions <span class="muted">write → reveal the mark scheme → mark yourself</span></h3>
    <div class="sk-nav"><button class="btn ghost" id="skPrev" ${sk.idx?"":"disabled"} aria-label="Previous question">◀</button>
      <div class="sk-dots">${s.items.map((it,ii)=>`<button class="sk-dot ${G.skills.done[it.id]?"done":""}" aria-current="${ii===sk.idx}" data-skgo="${ii}" aria-label="Question ${ii+1}${G.skills.done[it.id]?", done":""}">${ii+1}</button>`).join("")}</div>
      <button class="btn ghost" id="skNext" ${sk.idx<s.items.length-1?"":"disabled"} aria-label="Next question">▶</button><button class="btn ghost" id="skRand">🎲 Random</button></div>
    ${skItemHTML(s.items[sk.idx], sk.idx)}`;
  $("#skBack").onclick=()=>{ sk.cur=null; renderSkills(); };
  if($("#sk9")) $("#sk9").onclick=()=>setQuizMode("ext");
  renderSkillsBind(s.items[sk.idx].id);
  const go=i=>{ sk.idx=i; renderSkills(); document.querySelector(".sk-nav").scrollIntoView({behavior:reduced()?"auto":"smooth", block:"start"}); };
  $("#skPrev").onclick=()=>go(sk.idx-1); $("#skNext").onclick=()=>go(sk.idx+1);
  $("#skRand").onclick=()=>{ const fresh=s.items.map((it,i)=>i).filter(i=>!G.skills.done[s.items[i].id] && i!==sk.idx), pool=fresh.length?fresh:s.items.map((_,i)=>i).filter(i=>i!==sk.idx); if(pool.length) go(pool[Math.floor(Math.random()*pool.length)]); };
  area.querySelectorAll("[data-skgo]").forEach(b=>b.onclick=()=>go(+b.dataset.skgo));
}
function skRerender(id){ const s=sk.cur, ii=s.items.findIndex(it=>it.id===id), el=document.querySelector(`[data-ski="${id}"]`);
  const tmp=document.createElement("div"); tmp.innerHTML=skItemHTML(s.items[ii],ii); el.replaceWith(tmp.firstElementChild); renderSkillsBind(id); }
function renderSkillsBind(id){ // re-bind handlers inside one item
  const el=document.querySelector(`[data-ski="${id}"]`);
  el.querySelectorAll("textarea[data-skp]").forEach(ta=>{ let st; ta.oninput=()=>{ clearTimeout(st); st=setTimeout(()=>{ const no=ta.dataset.skp.split("|")[1]; const d=G.skills.drafts[id]=G.skills.drafts[id]||{}; if(ta.value.trim()) d[no]=ta.value; else delete d[no]; if(!Object.keys(d).length) delete G.skills.drafts[id]; save(); },400); }; });
  el.querySelectorAll("[data-skrev]").forEach(b=>b.onclick=()=>{ sk.rev[id]=true; sk.marks[id]={}; skRerender(id); });
  el.querySelectorAll("[data-skm]").forEach(b=>b.onclick=()=>{ const [,no,v]=b.dataset.skm.split("|"); sk.marks[id][no]=+v; skRerender(id); });
  el.querySelectorAll("[data-skdone]").forEach(b=>b.onclick=()=>skClaim(id, b));
  el.querySelectorAll("[data-sknext]").forEach(b=>b.onclick=()=>{ sk.idx++; renderSkills(); document.querySelector(".sk-nav").scrollIntoView({behavior:reduced()?"auto":"smooth", block:"start"}); });
}
function skItemHTML(it, ii){
  const max=skItemMax(it), d=G.skills.done[it.id], rev=sk.rev[it.id], mk=sk.marks[it.id]||{}, dr=G.skills.drafts[it.id]||{};
  const allMarked=it.parts.every(p=>mk[p.no]!==undefined), got=it.parts.reduce((a,p)=>a+(mk[p.no]||0),0);
  return `<div class="box sk-item" data-ski="${it.id}"><div class="sk-ih"><b>Question ${ii+1}</b><span class="muted">${max} mark${max===1?"":"s"}${it.src?` · ${esc(it.src)}`:""}</span>${d?`<span class="sk-done">✅ Best: ${d.m}/${d.of}</span>`:""}</div>
    ${it.stim&&it.stim.length?`<div class="sc sk-stim">${skStimHTML(it.stim)}</div>`:""}
    ${it.parts.map(p=>`<div class="sk-part"><p class="sk-q"><b>${esc(p.no)}</b> ${esc(p.q)} <span class="sk-m">[${p.m} mark${p.m===1?"":"s"}]</span></p>
      ${rev?`<div class="sk-mine">${dr[p.no]?esc(dr[p.no]).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div>
        ${p.ms.length?`<div class="sk-ms"><b>Mark scheme</b>${p.ms.map(m=>`<ul>${m.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>`:""}
        <div class="sk-give"><span>Your mark:</span>${Array.from({length:p.m+1},(_,v)=>`<button class="sk-mb" aria-pressed="${mk[p.no]===v}" data-skm="${it.id}|${p.no}|${v}">${v}</button>`).join("")}</div>`
      :`<textarea class="sk-ans" rows="${p.m>=4?6:p.m>=2?3:2}" data-skp="${it.id}|${p.no}" aria-label="Your answer to ${esc(p.no)}" placeholder="Your answer (saved as you type)">${esc(dr[p.no]||"")}</textarea>`}</div>`).join("")}
    ${rev&&it.gms&&it.gms.length?`<div class="sk-ms"><b>Mark scheme</b>${it.gms.map(m=>`<ul>${m.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>`:""}
    <div class="card-actions">${rev?`<span class="sk-tot">${allMarked?`${got}/${max}`:"Give yourself a mark for each part"}</span><button class="btn good" data-skdone="${it.id}" ${allMarked?"":"disabled"}>Claim XP</button>`
      :`${d&&ii<sk.cur.items.length-1?`<button class="btn ghost" data-sknext>Next question ▶</button>`:""}<button class="btn" data-skrev="${it.id}">Reveal mark scheme</button>`}</div></div>`;
}
function skClaim(id, btn){
  const it=sk.cur.items.find(x=>x.id===id), mk=sk.marks[id], max=skItemMax(it), got=it.parts.reduce((a,p)=>a+(mk[p.no]||0),0);
  const prev=G.skills.done[id], first=!prev, wrote=Object.values(G.skills.drafts[id]||{}).some(v=>String(v).trim().split(/\s+/).filter(Boolean).length>=2);
  const xp = !wrote ? 0 : (first ? 10+3*got : prev.d===today() ? 0 : 4) * 2;   // exam skills earn double XP; needs a written answer, repeats pay once a day
  if(!prev || got>=prev.m) G.skills.done[id]={m:got, of:max, d:today()};
  delete G.skills.drafts[id]; delete sk.rev[id]; delete sk.marks[id];
  G.st.skillsQ=(G.st.skillsQ||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
  if(xp) addXP(xp, btn, `+${xp} XP`); sfx(got===max?"badge":"ok"); if(got===max && max>=4) confetti(80);
  toast("🧩", `${got}/${max}${xp?` · +${xp} XP`:""}`, !wrote ? "Write your answer before revealing the mark scheme to earn XP." : !xp ? "You've already had XP for this one today." : first? (got===max?"Full marks! Examiner-proof.":"Check the mark scheme for what you missed, then try again later.") : "Repeat answers earn a smaller bonus.");
  checkBadges(); save(); renderSkills();
}


/* ================= MOCK PAPERS ================= */
// each section: [topic, short-answer item ids (from SKILLS), 9-marker (EXT id or SKILLS id) or null]
const MOCKS = [
 {id:"p1a", paper:1, name:"Paper 1 · Mock A", sub:"Cognition and behaviour", secs:[
   ["Memory",["v6-5","v8-1","v17-5"],"m1"], ["Perception",["v7-1","v11-5","v6-8","v17-7"],"p1"],
   ["Development",["v5-1","v11-8","v6-10"],"d2"], ["RM",["v3-1","v4-1","v13-5","v17-2"],null]]},
 {id:"p1b", paper:1, name:"Paper 1 · Mock B", sub:"Cognition and behaviour", secs:[
   ["Memory",["v5-2","v11-4","v6-6"],"v19-1"], ["Perception",["v7-4","v8-7","v17-8"],"p2"],
   ["Development",["v8-4","v6-9","v15-5"],"v19-7"], ["RM",["v3-6","v4-10","v17-4","v13-12","v13-6"],null]]},
 {id:"p2a", paper:2, name:"Paper 2 · Mock A", sub:"Social context and behaviour", secs:[
   ["Social influence",["v5-4","v11-1","v6-1"],"s3"], ["Language, thought & communication",["v5-14","v11-9","v17-9"],"l1"],
   ["Brain & neuropsychology",["v8-9","v6-13","v17-10","v11-12"],"b3"], ["Psychological problems",["v5-11","v11-13","v18-11"],"x2"]]},
 {id:"p2b", paper:2, name:"Paper 2 · Mock B", sub:"Social context and behaviour", secs:[
   ["Social influence",["v5-7","v8-6","v17-12","v13-8"],"v19-9"], ["Language, thought & communication",["v8-12","v15-12","v6-12","v17-11"],"v19-4"],
   ["Brain & neuropsychology",["v5-12","v11-11","v15-8"],"b2"], ["Psychological problems",["v18-2","v11-14","v15-13"],"x1"]]},
];
const SEC_MARKS=25, MOCK_MIN=105;
const SK_ITEM = Object.fromEntries(SKILLS.flatMap(s=>s.items.map(it=>[it.id,{...it, skill:s.n}])));
// approximate AO split by question type (skill number)
const SKILL_AO = {1:{AO3:1},2:{AO3:1},3:{AO2:1},4:{AO2:1},5:{AO1:.5,AO2:.5},6:{AO1:1},7:{AO1:.5,AO2:.5},8:{AO1:.5,AO2:.5},9:{AO3:1},10:{AO2:1},11:{AO1:1},12:{AO3:1},13:{AO3:1},14:{AO3:1},15:{AO1:1},16:{AO3:1},17:{AO1:1},18:{AO1:.34,AO2:.33,AO3:.33},19:{AO1:4/9,AO3:5/9}};
function mockBuild(m){
  return m.secs.map(([topic, shorts, nine], si)=>{
    const qs=[];
    const shortItems=shorts.map(id=>SK_ITEM[id]).filter(Boolean);
    const shortM=shortItems.reduce((a,it)=>a+it.parts.reduce((b,p)=>b+p.m,0),0);
    const nineObj = nine ? (EXT.find(x=>x.id===nine) ? {ext:EXT.find(x=>x.id===nine)} : SK_ITEM[nine] ? {item:SK_ITEM[nine]} : null) : null;
    const nMcq=Math.max(2, SEC_MARKS-shortM-(nineObj?9:0));
    const rng=rngFrom(`mock-${m.id}-${si}`);
    const pool=shuffleR(DATA.filter(d=>d.t===topic && d.id<5000 && d.a.length<120), rng).slice(0,nMcq);
    pool.forEach((d,k)=>{ const mc=mcFor(d, rngFrom(`mockq-${m.id}-${d.id}`)); qs.push({key:`${si}-m${k}`, type:"mcq", d, opts:mc.opts, correct:mc.correct, m:1, ao:{AO1:1}}); });
    shortItems.forEach((it,k)=>qs.push({key:`${si}-s${k}`, type:"item", it, m:it.parts.reduce((b,p)=>b+p.m,0), ao:SKILL_AO[it.skill]||{AO1:1}}));
    if(nineObj){ const x=nineObj.ext;
      qs.push(x ? {key:`${si}-9`, type:"ext", x, m:9, ao: x.sc ? {AO1:3/9,AO2:2/9,AO3:4/9} : x.kind==="design" ? {AO2:1} : {AO1:4/9,AO3:5/9}}
               : {key:`${si}-9`, type:"item", it:nineObj.item, m:9, ao:SKILL_AO[19]}); }
    return {topic, qs, of:qs.reduce((a,q)=>a+q.m,0)};
  });
}
G.mocks = G.mocks || {done:{}, cur:null};
const mkp = {phase:"list", built:null, sec:0, timer:null};
function mockCur(){ return G.mocks.cur; }
function mockDef(id){ return MOCKS.find(m=>m.id===id); }
function renderMocks(){
  const area=$("#mockArea"); clearInterval(mkp.timer);
  const cur=mockCur();
  if(mkp.phase==="results") return mockResultsHTML();
  if(!cur && (mkp.phase==="write"||mkp.phase==="mark")) mkp.phase="list";
  if(mkp.phase==="list"){
    const rm=cur&&mockDef(cur.id);
    area.innerHTML=`<div class="ext-intro"><div><h3>📝 Mock papers <span class="sticky" aria-label="Double XP">2× XP<small>full paper bonus</small></span></h3><p class="muted">Practice papers in the shape of the real exams: four sections of 25 marks, each with multiple choice, short answers and (except research methods) a 9-marker. Multiple choice is marked for you; you mark the rest against the mark scheme. Results break down by topic and AO.</p></div></div>
      ${rm?`<div class="box mock-resume"><b>✏️ ${esc(rm.name)} in progress</b> <span class="muted">${cur.phase==="mark"?"Marking":"Answers saved"}</span><span class="spacer"></span><button class="btn" id="mResume">Resume</button><button class="btn ghost" id="mAbandon">Abandon</button></div>`:""}
      <div class="mock-list">${MOCKS.map(m=>{ const d=G.mocks.done[m.id];
        return `<button class="ext-item mock-item" data-mock="${m.id}" style="--c:${m.paper===1?"#2C6BE0":"#C2410C"}"><span class="tag">Paper ${m.paper} · ${esc(m.sub)}</span><b>${esc(m.name)}</b>
          <span class="muted" style="font-size:14px">${m.secs.map(s=>esc(shortName(s[0]))).join(" · ")}</span><span class="ext-st">${d?`✅ Best: ${d.score}/${d.of} (${Math.round(d.score/d.of*100)}%)`:"Not tried yet"}</span></button>`; }).join("")}</div>
      <p class="muted" style="font-size:14px">The real papers are 1 hour 45 minutes for 100 marks. You can do just some sections, and your answers are saved as you go, so you can stop and come back.</p>`;
    area.querySelectorAll("[data-mock]").forEach(b=>b.onclick=()=>{ if(cur && cur.id===b.dataset.mock){ mkp.phase=cur.phase||"write"; mkp.sec=cur.secs[0]; return renderMocks(); } mkp.setup=b.dataset.mock; mkp.phase="setup"; renderMocks(); });
    if(rm){ $("#mResume").onclick=()=>{ mkp.phase=cur.phase||"write"; mkp.sec=cur.secs[0]; renderMocks(); };
      $("#mAbandon").onclick=()=>{ if(confirm("Abandon this paper? Your answers will be deleted.")){ G.mocks.cur=null; save(); renderMocks(); } }; }
    return;
  }
  if(mkp.phase==="setup"){
    const m=mockDef(mkp.setup), skip=k=>mockPeriod() && !MOCK_TOPICS.includes(k);
    area.innerHTML=`<div class="box"><h3 style="margin-top:0">${esc(m.name)}</h3><p class="muted">Choose the sections to sit. Each one is 25 marks (about 26 minutes).</p>
      ${m.secs.map((s,i)=>`<label class="ext-pt"><input type="checkbox" data-msec="${i}" ${skip(s[0])?"":"checked"}><span><b>Section ${"ABCD"[i]}:</b> ${esc(TMAP[s[0]]?TMAP[s[0]].name:s[0])}${skip(s[0])?' <span class="muted">(not in your December mock)</span>':""}</span></label>`).join("")}
      <label class="ext-pt"><input type="checkbox" id="mTimed" checked><span>⏱️ Timed (26 minutes per section)</span></label>
      <div class="card-actions"><button class="btn ghost" id="mBack">← Back</button><button class="btn" id="mGo">Start the paper</button></div></div>`;
    $("#mBack").onclick=()=>{ mkp.phase="list"; renderMocks(); };
    $("#mGo").onclick=()=>{ if(mockCur() && !confirm("You have another paper in progress. Start this one instead? The other one's answers will be deleted.")) return; const secs=[...area.querySelectorAll("[data-msec]")].filter(c=>c.checked).map(c=>+c.dataset.msec); if(!secs.length) return toast("📝","Pick at least one section","",true);
      const mins=Math.round(MOCK_MIN*secs.length/4);
      G.mocks.cur={id:m.id, secs, ans:{}, marks:{}, phase:"write", end: $("#mTimed").checked ? Date.now()+mins*60000 : 0, mins}; save(); mkp.sec=0; mkp.phase="write"; renderMocks(); $("#mockArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  const m=mockDef(cur.id), built=mockBuild(m), secs=cur.secs; mkp.built=built;
  if(mkp.phase==="write"){
    if(!secs.includes(mkp.sec)) mkp.sec=secs[0];
    const S=built[mkp.sec];
    area.innerHTML=`<div class="mock-bar"><b>${esc(m.name)}</b><span class="spacer"></span><span class="ext-time" id="mTime"></span></div>
      <div class="seg mock-tabs" role="group" aria-label="Sections">${secs.map(i=>`<button aria-pressed="${i===mkp.sec}" data-mtab="${i}">${"ABCD"[i]}: ${esc(shortName(built[i].topic))}</button>`).join("")}</div>
      <h3 class="sk-h">Section ${"ABCD"[mkp.sec]}: ${esc(TMAP[S.topic]?TMAP[S.topic].name:S.topic)} <span class="muted">${S.of} marks</span></h3>
      ${S.qs.map((q,qi)=>mockQHTML(q,qi,"write")).join("")}
      <div class="card-actions"><button class="btn ghost" id="mQuit">Save and leave</button>${secs.indexOf(mkp.sec)<secs.length-1?`<button class="btn ghost" id="mNextSec">Next section ▶</button>`:""}<button class="btn good" id="mFinish">Finish and mark</button></div>`;
    area.querySelectorAll("[data-mtab]").forEach(b=>b.onclick=()=>{ mkp.sec=+b.dataset.mtab; renderMocks(); $("#mockArea").scrollIntoView(); });
    area.querySelectorAll("[data-mopt]").forEach(b=>b.onclick=()=>{ const [k,i]=b.dataset.mopt.split("|"); cur.ans[k]=+i; save(); b.parentElement.querySelectorAll("[data-mopt]").forEach(z=>z.setAttribute("aria-pressed", z===b)); });
    area.querySelectorAll("textarea[data-mans]").forEach(ta=>{ let st; ta.oninput=()=>{ clearTimeout(st); st=setTimeout(()=>{ cur.ans[ta.dataset.mans]=ta.value; save(); },400); }; });
    $("#mQuit").onclick=()=>{ area.querySelectorAll("textarea[data-mans]").forEach(ta=>cur.ans[ta.dataset.mans]=ta.value); save(); mkp.phase="list"; renderMocks(); };
    const nx=$("#mNextSec"); if(nx) nx.onclick=()=>{ mkp.sec=secs[secs.indexOf(mkp.sec)+1]; renderMocks(); $("#mockArea").scrollIntoView(); };
    $("#mFinish").onclick=()=>{ area.querySelectorAll("textarea[data-mans]").forEach(ta=>cur.ans[ta.dataset.mans]=ta.value);
      const blank=secs.flatMap(i=>built[i].qs).filter(q=>cur.ans[q.key]===undefined && !(q.type==="item"&&q.it.parts.some(p=>cur.ans[q.key+"|"+p.no]))).length;
      if(!confirm(blank?`You have ${blank} unanswered question${blank===1?"":"s"}. Finish and mark anyway?`:"Finish the paper and start marking?")) return;
      cur.phase="mark"; mkp.phase="mark"; mkp.sec=secs[0]; save(); renderMocks(); $("#mockArea").scrollIntoView(); };
    if(cur.end){ mkp.timer=setInterval(mockTick,500); mockTick(); } else $("#mTime").textContent="Untimed";
    return;
  }
  if(mkp.phase==="mark"){
    const S=built[mkp.sec], all=secs.flatMap(i=>built[i].qs);
    const need=all.filter(q=>q.type!=="mcq").flatMap(q=>q.type==="item"?q.it.parts.map(p=>q.key+"|"+p.no):[q.key]);
    const left=need.filter(k=>cur.marks[k]===undefined).length;
    area.innerHTML=`<div class="mock-bar"><b>Marking: ${esc(m.name)}</b><span class="spacer"></span><span class="muted">${left?`${left} part${left===1?"":"s"} left to mark`:"All marked ✓"}</span></div>
      <div class="seg mock-tabs" role="group" aria-label="Sections">${secs.map(i=>`<button aria-pressed="${i===mkp.sec}" data-mtab="${i}">${"ABCD"[i]}: ${esc(shortName(built[i].topic))}</button>`).join("")}</div>
      <h3 class="sk-h">Section ${"ABCD"[mkp.sec]}: ${esc(TMAP[S.topic]?TMAP[S.topic].name:S.topic)}</h3>
      ${S.qs.map((q,qi)=>mockQHTML(q,qi,"mark")).join("")}
      <div class="card-actions">${secs.indexOf(mkp.sec)<secs.length-1?`<button class="btn ghost" id="mNextSec">Next section ▶</button>`:""}<button class="btn good" id="mResults" ${left?"disabled":""}>See my results</button></div>`;
    area.querySelectorAll("[data-mtab]").forEach(b=>b.onclick=()=>{ mkp.sec=+b.dataset.mtab; renderMocks(); $("#mockArea").scrollIntoView(); });
    area.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{ const [k,v]=b.dataset.mm.split("="); cur.marks[k]=+v; save(); const y=scrollY; renderMocks(); scrollTo(0,y); });
    const nx=$("#mNextSec"); if(nx) nx.onclick=()=>{ mkp.sec=secs[secs.indexOf(mkp.sec)+1]; renderMocks(); $("#mockArea").scrollIntoView(); };
    $("#mResults").onclick=()=>mockResults();
    return;
  }
}
function mockTick(){ const el=$("#mTime"), cur=mockCur(); if(!el||!cur){ clearInterval(mkp.timer); return; } const left=cur.end-Date.now();
  if(left<=0){ el.textContent="⏰ Time's up! Finish your answer, then mark it."; el.classList.add("low"); clearInterval(mkp.timer); return; }
  const s=Math.ceil(left/1000); el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} left`; el.classList.toggle("low", left<300000); }
function mockQHTML(q, qi, mode){
  const cur=mockCur(), no=qi+1;
  const markBtns=(key,max)=>`<div class="sk-give"><span>Your mark:</span>${Array.from({length:max+1},(_,v)=>`<button class="sk-mb" aria-pressed="${cur.marks[key]===v}" data-mm="${key}=${v}">${v}</button>`).join("")}</div>`;
  if(q.type==="mcq"){
    const a=cur.ans[q.key];
    return `<div class="box sk-item"><p class="sk-q"><b>${no}</b> ${esc(q.d.q)} <span class="sk-m">[1 mark]</span></p><div class="mock-opts">${q.opts.map((o,i)=>{
      const cls = mode==="mark" ? (i===q.correct?"right":i===a?"wrong":"dim") : "";
      return `<button class="opt ${cls}" ${mode==="mark"?"disabled":""} aria-pressed="${a===i}" data-mopt="${q.key}|${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`; }).join("")}</div>
      ${mode==="mark"?`<p class="muted" style="margin:6px 0 0">${a===q.correct?"✅ Correct: 1 mark":a===undefined?"Not answered: 0":"❌ 0 marks"}</p>`:""}</div>`;
  }
  if(q.type==="item"){
    const it=q.it;
    return `<div class="box sk-item"><div class="sk-ih"><b>Question ${no}</b><span class="muted">${q.m} marks</span></div>${it.stim&&it.stim.length?`<div class="sc sk-stim">${skStimHTML(it.stim)}</div>`:""}
      ${it.parts.map(p=>{ const key=q.key+"|"+p.no, mine=cur.ans[key]||"";
        return `<div class="sk-part"><p class="sk-q"><b>${esc(p.no)}</b> ${esc(p.q)} <span class="sk-m">[${p.m} mark${p.m===1?"":"s"}]</span></p>${mode==="write"
          ? `<textarea class="sk-ans" rows="${p.m>=6?10:p.m>=4?6:p.m>=2?3:2}" data-mans="${key}" aria-label="Your answer">${esc(mine)}</textarea>`
          : `<div class="sk-mine">${mine.trim()?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div><div class="sk-ms"><b>Mark scheme</b>${p.ms.map(s=>`<ul>${s.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>${markBtns(key,p.m)}`}</div>`; }).join("")}</div>`;
  }
  const x=q.x, mine=cur.ans[q.key]||"";
  return `<div class="box sk-item"><div class="sk-ih"><b>Question ${no}</b><span class="muted">9 marks · ${x.kind==="study"?"describe, then evaluate with GRAVE":x.kind==="theory"?"describe, then evaluate with SPACER":"extended answer"}</span></div>
    ${x.sc?`<div class="sc">${esc(x.sc)}</div>`:""}<p class="sk-q">${esc(x.q)} <span class="sk-m">[9 marks]</span></p>
    ${mode==="write" ? `<textarea class="sk-ans ext-ans" data-mans="${q.key}" aria-label="Your answer" placeholder="Describe (4 marks), then three TDEE paragraphs (5 marks).">${esc(mine)}</textarea>`
      : `<div class="sk-mine">${mine.trim()?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div>
        <details class="mock-model"><summary>Show the model answer</summary><div class="model" style="--c:#9A6324">${extModelHTML(x)}</div></details>
        <div class="sk-ms">${EXT_LEVELS.map(([,l,d])=>`<p style="margin:4px 0"><b>${l}:</b> ${esc(d)}</p>`).join("")}</div>${markBtns(q.key,9)}`}</div>`;
}
function mockScore(){
  const cur=mockCur(), built=mkp.built, res={score:0, of:0, secs:{}, ao:{AO1:[0,0],AO2:[0,0],AO3:[0,0]}};
  cur.secs.forEach(i=>{ const S=built[i]; let got=0;
    S.qs.forEach(q=>{ let g=0;
      if(q.type==="mcq") g = cur.ans[q.key]===q.correct ? 1 : 0;
      else if(q.type==="item") g = q.it.parts.reduce((a,p)=>a+(cur.marks[q.key+"|"+p.no]||0),0);
      else g = cur.marks[q.key]||0;
      got+=g; Object.entries(q.ao).forEach(([ao,f])=>{ res.ao[ao][0]+=g*f; res.ao[ao][1]+=q.m*f; });
    });
    res.secs[S.topic]=[got,S.of]; res.score+=got; res.of+=S.of; });
  return res;
}
function mockResults(){
  const cur=mockCur(), r=mockScore(), prev=G.mocks.done[cur.id], full=cur.secs.length===4;
  const xp=((r.score>0?(prev?20:40):0)+r.score)*(full?2:1);   // no base XP for a blank paper
  r.d=today(); r.secsDone=cur.secs.length;
  if(!prev || r.score/r.of >= prev.score/prev.of) G.mocks.done[cur.id]={score:r.score, of:r.of, d:r.d};
  G.mocks.topic=G.mocks.topic||{}; Object.entries(r.secs).forEach(([t,x])=>G.mocks.topic[t]=x);
  G.mocks.last={...r, id:cur.id, xp}; G.mocks.cur=null; G.st.mocks=(G.st.mocks||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
  addXP(xp,false); sfx("lvl"); if(r.score/r.of>=.7) confetti(200);
  checkBadges(); save(); mkp.phase="results"; renderMocks(); $("#mockArea").scrollIntoView({behavior:reduced()?"auto":"smooth"});
}
function mockResultsHTML(){
  const r=G.mocks.last, m=mockDef(r.id), pct=x=>x[1]?Math.round(x[0]/x[1]*100):0;
  const bar=(label,x,c)=>`<div class="mock-row"><span>${label}</span><span class="bar"><i style="width:${pct(x)}%;background:${c||"#9A6324"}"></i></span><b>${Math.round(x[0]*10)/10}/${Math.round(x[1]*10)/10}</b></div>`;
  const worst=Object.entries(r.secs).sort((a,b)=>pct(a[1])-pct(b[1]))[0];
  $("#mockArea").innerHTML=`<div class="empty"><h3>📝 ${esc(m.name)}: results</h3><p class="score">${r.score}/${r.of}</p><p class="muted">${pct([r.score,r.of])}%${r.secsDone<4?` · ${r.secsDone} of 4 sections`:""} · +${r.xp} XP${r.secsDone===4?" (2× for a full paper)":""}</p></div>
    <div class="box"><h4 style="margin-top:0">By topic</h4>${Object.entries(r.secs).map(([t,x])=>bar(esc(TMAP[t]?TMAP[t].name:t),x,TMAP[t]&&TMAP[t].c)).join("")}
      <h4>By assessment objective <span class="muted" style="font-weight:400;font-size:14px">(approximate)</span></h4>
      ${bar("AO1 Knowledge",r.ao.AO1,"#2C6BE0")}${r.ao.AO2[1]?bar("AO2 Application",r.ao.AO2,"#1C8A5E"):""}${bar("AO3 Evaluation",r.ao.AO3,"#C2410C")}
      ${worst?`<p class="sk-watch" style="margin-top:14px"><b>🎯 Work on next:</b> ${esc(TMAP[worst[0]]?TMAP[worst[0]].name:worst[0])} (${pct(worst[1])}%). ${r.ao.AO3[1]&&pct(r.ao.AO3)<pct(r.ao.AO1)?"Your evaluation marks were lower than your knowledge marks, so practise TDEE paragraphs in 🧩 Exam skills.":"Revise its flashcards and try its Boss Battle."}</p>`:""}
      <div class="card-actions"><button class="btn" id="mList">All mock papers</button></div></div>`;
  $("#mList").onclick=()=>{ mkp.phase="list"; renderMocks(); };
}


/* ================= PARENT MODE ================= */
const pm = {phase:"setup", items:[], i:0, shown:false, res:[], topics:null, n:10, kind:"mix"};
function pmPickTopics(){ const W=weakData().filter(w=>w.t.key!=="Exam skills" && taught(w.t.key)); const started=W.filter(w=>w.seen).sort((a,b)=>a.strength-b.strength); return (started.length?started:W).slice(0,3).map(w=>w.t.key); }
function pmBuild(){
  const topics=pm.topics, prio=d=>status(d.id)==="l"?0:G.mistakes[d.id]!==undefined?0:isDue(d.id)?1:status(d.id)===""?2:3;
  let qs=[];
  if(pm.kind!=="terms") qs=qs.concat(DATA.filter(d=>topics.includes(d.t) && d.id<5000 && d.a.length<=160).map(d=>({id:d.id, t:d.t, q:d.q, a:d.a, kind:"q"})));
  if(pm.kind!=="qs") qs=qs.concat(TERMS.filter(x=>topics.includes(x.t)).map(x=>({id:x.id, t:x.t, q:`What is the key term for this? “${x.def}”`, a:x.term, kind:"term"})));
  qs=shuffle(qs).sort((a,b)=>prio(a)-prio(b));
  const seen=new Set(); pm.items=qs.filter(x=>!seen.has(x.id) && seen.add(x.id)).slice(0,pm.n);
}
function renderParent(){
  const area=$("#parentArea");
  if(pm.phase==="setup"){
    if(!pm.topics) pm.topics=pmPickTopics();
    area.innerHTML=`<div class="box parent-box"><h3 style="margin-top:0">👪 Parent mode <small>Test your child, no psychology knowledge needed</small></h3>
      <ol class="parent-how"><li>Read each question out loud.</li><li>Let your child answer in their own words.</li><li>Tap <b>Show answer</b> and compare. Close enough counts: it doesn't need to be word for word.</li><li>Tap how they did. Their progress and XP update automatically.</li></ol>
      <h4>Topics <small class="muted">${!pm.topics.length?"Pick at least one":weakData().some(w=>w.seen)?"We've picked their weakest topics. Change them if you like.":"Pick the topics they're revising."}</small></h4>
      <div class="parent-topics">${TOPICS.filter(t=>t.key!=="Exam skills").map(t=>`<button class="extf" style="--c:${t.c}" aria-pressed="${pm.topics.includes(t.key)}" data-pt="${esc(t.key)}">${esc(t.name)}</button>`).join("")}</div>
      <h4>Type of question</h4>
      <div class="seg" role="group" aria-label="Type of question">${[["mix","A mix"],["qs","Questions"],["terms","Key terms"]].map(([k,l])=>`<button aria-pressed="${pm.kind===k}" data-pk="${k}">${l}</button>`).join("")}</div>
      <h4>How many?</h4>
      <div class="seg" role="group" aria-label="Number of questions">${[5,10,20].map(n=>`<button aria-pressed="${pm.n===n}" data-pn="${n}">${n} questions</button>`).join("")}</div>
      <div class="card-actions"><button class="btn" id="pmGo" ${pm.topics.length?"":"disabled"}>Start testing</button></div>
      <p class="muted" style="font-size:14px;margin:8px 0 0">Questions they find hardest come up first: ones they're still learning, have got wrong before, or are due to review. <a href="guide.html">Printable guide for parents</a>.</p></div>`;
    area.querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>{ const k=b.dataset.pt; pm.topics=pm.topics.includes(k)?pm.topics.filter(x=>x!==k):[...pm.topics,k]; renderParent(); });
    area.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{ pm.kind=b.dataset.pk; renderParent(); });
    area.querySelectorAll("[data-pn]").forEach(b=>b.onclick=()=>{ pm.n=+b.dataset.pn; renderParent(); });
    $("#pmGo").onclick=()=>{ pmBuild(); if(!pm.items.length) return toast("👪","No questions found for those topics","",true); pm.i=0; pm.res=[]; pm.shown=false; pm.phase="run"; resetCombo(); renderParent(); area.scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  if(pm.phase==="run"){
    const d=pm.items[pm.i], t=TMAP[d.t];
    area.innerHTML=`<div class="arc-top"><span class="big">👪 Parent mode</span><span class="spacer"></span><span class="big">${pm.i+1}/${pm.items.length}</span></div>
      <div class="progressline"><i style="width:${pm.i/pm.items.length*100}%"></i></div>
      <div class="quiz-q parent-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">${d.kind==="term"?"Key term":"Question"} · read it out loud</span></div>
        <div class="q">${esc(d.q)}</div>
        ${pm.shown?`<div class="parent-ans"><span class="muted">Answer</span><b>${esc(d.a)}</b>${whyHTML(BY_ID[d.id])}</div>
          <p class="muted" style="margin:6px 0 10px;font-size:15px">How did they do?</p>
          <div class="parent-rate"><button class="btn good" data-pr="k">✅ Got it</button><button class="btn ghost" data-pr="h">🤔 Partly</button><button class="btn ghost" data-pr="l">❌ Not yet</button></div>`
        :`<div class="card-actions"><button class="btn" id="pmShow">Show answer</button></div>`}</div>
      <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="pmStop">Finish early</button></p>`;
    const sh=$("#pmShow"); if(sh){ sh.onclick=()=>{ pm.shown=true; renderParent(); }; sh.focus({preventScroll:true}); }
    area.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>pmRate(b.dataset.pr, b));
    $("#pmStop").onclick=()=>{ pm.phase="done"; renderParent(); };
    return;
  }
  // done
  const got=pm.res.filter(r=>r.r==="k").length, part=pm.res.filter(r=>r.r==="h").length, n=pm.res.length;
  const revisit=pm.res.filter(r=>r.r!=="k");
  const msg = !n ? "No questions answered this time." : got/n>=.8 ? "Brilliant! They really know this." : got/n>=.5 ? "Good effort. A few to go over again." : "These topics need more practice. Little and often is best.";
  if(n && !pm.claimed){ pm.claimed=true; const bonus=n>=5 ? 10+got*3 : 0;   // at least 5 questions before the bonus, so start-and-stop pays nothing
    addXP(bonus,false); G.st.parent=(G.st.parent||0)+1; checkBadges(); save(); }
  area.innerHTML=`<div class="empty"><h3>👪 Parent quiz complete</h3><p class="score">${got}/${n}</p><p class="muted">${part?`${part} partly right · `:""}${msg}</p>
    <button class="btn" id="pmAgain">Test again</button> <button class="btn ghost" id="pmBack">Change topics</button></div>
    ${revisit.length?`<div class="box"><h3 style="margin-top:0">To go over together</h3><ul class="results">${revisit.map(r=>`<li class="no"><b>${esc(r.d.q)}</b><div class="ans">${esc(r.d.a)}</div>${whyHTML(BY_ID[r.d.id])}</li>`).join("")}</ul>
      <p class="muted" style="font-size:14px">These have been added to your child's "still learning" pile and their 🔧 Fix my mistakes list, so the site will bring them back.</p></div>`:""}`;
  $("#pmAgain").onclick=()=>{ pmBuild(); pm.i=0; pm.res=[]; pm.shown=false; pm.claimed=false; pm.phase="run"; renderParent(); };
  $("#pmBack").onclick=()=>{ pm.phase="setup"; pm.claimed=false; renderParent(); };
}
function pmRate(r, el){
  const d=pm.items[pm.i]; pm.res.push({d, r});
  const ok=r==="k";
  if(BY_ID[d.id]){ if(ok) mark(d.id,"k"); else if(status(d.id)!=="k" || r==="l") mark(d.id,"l"); trackMistake(d.id, ok); }
  answer({ok, el, mode:"cards", topic:d.t});
  pm.i++; pm.shown=false;
  if(pm.i>=pm.items.length){ pm.phase="done"; pm.claimed=false; }
  renderParent();
}


/* ================= MORE GAME CONTENT (Dec 2026) + less repetition ================= */
// Spot the Flaw items written flat ([scenario, flaw, w, w, w, fix, w, w, w, why]) → the nested shape the game uses
// Pick n items, preferring ones this student hasn't seen recently (remembers roughly the last three-quarters of the deck)
function freshTake(kind, arr, n, key, mark, cap){
  key = key || (x=>JSON.stringify(x)); const h=x=>rcHash(key(x)).toString(36);
  G.gseen=G.gseen||{}; const seen=G.gseen[kind]||[], rank=new Map(seen.map((k,i)=>[k,i]));
  const fresh=shuffle(arr.filter(x=>!rank.has(h(x)))), old=shuffle(arr.filter(x=>rank.has(h(x)))).sort((a,b)=>rank.get(h(a))-rank.get(h(b)));
  const out=fresh.concat(old).slice(0,n), keys=out.slice(0, mark===undefined?n:mark).map(h);
  G.gseen[kind]=seen.filter(k=>!keys.includes(k)).concat(keys).slice(-Math.max(n, cap||Math.floor(arr.length*.75)));
  try{ save(); }catch(e){}
  return out; }

SYNOPTIC.push(...[
 ["Memory","Clive Wearing can still play the piano but can't form new episodic memories","Brain & neuropsychology","The hippocampus plays a key role in memory","The virus damaged his hippocampus, linking a brain structure to the loss of new episodic memories."],
 ["Memory","Loftus and Pickrell planted a false 'lost in the mall' memory","RM","Ethics: deception and protection from harm","Participants were misled and might be upset by a false childhood memory, so a full debrief was essential."],
 ["Memory","Murdock: words in the middle of a list were recalled least","RM","Lab experiments: high control but low mundane realism","Learning lists of words in a lab is well controlled, but it isn't how we use memory in everyday life."],
 ["Memory","Godden and Baddeley: the learning context acts as a cue for recall","Development","Willingham: create useful cues when learning to help recall later","Both show that cues present at learning make information easier to retrieve later."],
 ["Memory","Long-term memory can store a huge amount for years","Brain & neuropsychology","Maguire: London taxi drivers had a larger posterior hippocampus","Learning the layout of London's streets changed brain structure, showing memory storage is physical."],
 ["Perception","Gregory: we use past experience to make sense of what we see","Development","Piaget: children build schemas through experience","Both are on the nurture side: knowledge built up from experience shapes how we understand the world."],
 ["Perception","Fantz: newborns looked longest at a face pattern","Language, thought & communication","Darwin: facial expressions are innate and universal","Both suggest we're born ready to process faces, an ability that helped our ancestors survive."],
 ["Perception","Bruner and Minturn: the same shape was seen as 13 or B depending on context","Memory","Bartlett: schemas changed how the story was recalled","Both are top-down processes: expectations from context or schemas change what we perceive or remember."],
 ["Perception","McGinnies: emotional words caused a bigger sweat response before being 'seen'","Brain & neuropsychology","The sympathetic nervous system causes sweating when we're aroused","McGinnies measured arousal through skin conductance, which comes from the sympathetic nervous system."],
 ["Perception","Hudson: culture affected whether people used depth cues in drawings","RM","Generalisability: one culture may not represent everyone","If perception differs across cultures, findings from Western samples may not apply everywhere."],
 ["Perception","Retinal disparity: each eye sees a slightly different image","Brain & neuropsychology","The occipital lobe processes visual information","The brain's visual area in the occipital lobe combines the two images to give us depth."],
 ["Development","Hughes: 90% of young children passed when the task made sense to them","RM","Mundane realism","Hiding a doll from a policeman made sense to children, unlike Piaget's mountains, so it gave a truer picture of their ability."],
 ["Development","Piaget developed his ideas by studying his own children","RM","Researcher bias and small samples","Watching his own children could bias what he noticed, and a few children may not represent everyone."],
 ["Development","Willingham: there is little evidence for learning styles","RM","Scientific research tests claims objectively","Learning styles are popular, but when tested properly the evidence doesn't support them."],
 ["Development","Early brain development: the cortex keeps developing through childhood","Brain & neuropsychology","The cortex is divided into lobes with different jobs","The frontal lobe, used for planning and decisions, is among the last areas to mature."],
 ["Social influence","Asch's confederates gave the wrong answer on purpose","RM","Deception","Participants were misled about the aim. This reduces demand characteristics but breaks ethical guidelines."],
 ["Social influence","Asch's participants were all male American students","RM","Generalisability","An all-male American sample from the 1950s may not represent women, other cultures or people today."],
 ["Social influence","Social loafing is more common in individualist cultures","Language, thought & communication","Yuki: Japanese and American students read emotions differently","Both show culture shapes behaviour and interpretation, e.g. collectivist Japan vs individualist USA."],
 ["Social influence","Milgram's participants sweated, trembled and laughed nervously","Brain & neuropsychology","The fight or flight response","Their stress showed the sympathetic nervous system's fight or flight response in action."],
 ["Social influence","Latané and Darley: two people in the smoke room were told to ignore it","RM","Confederates: actors working for the researcher","The passive people were confederates, used to create the same social situation for each participant."],
 ["Social influence","Piliavin's observers sat in the carriage recording who helped","RM","Covert observation","Passengers didn't know they were being watched, so their behaviour was natural."],
 ["Brain & neuropsychology","Penfield: stimulating the temporal lobe brought back vivid memories","Memory","Episodic memory: memories of personal experiences","Patients relived personal events, linking episodic memory to the temporal lobe."],
 ["Brain & neuropsychology","Penfield's patients all had severe epilepsy","RM","Generalisability","Brains affected by epilepsy may not work like other people's, so the findings may not generalise."],
 ["Brain & neuropsychology","Broca's area: speech production","Language, thought & communication","Human language is far more complex than animal communication","Human language relies on specialised brain areas such as Broca's and Wernicke's."],
 ["Brain & neuropsychology","James-Lange: the body's arousal comes before the emotion","Language, thought & communication","Darwin: facial expressions of emotion evolved","Both are biological explanations of emotion that focus on what the body does."],
 ["Brain & neuropsychology","fMRI scans show which brain areas are active","RM","Objective, scientific data","Brain scans measure activity directly rather than relying on what people say."],
 ["Brain & neuropsychology","Hebb: neurons that fire together wire together","Development","Dweck: with effort, ability can grow (growth mindset)","Both say ability isn't fixed: practice strengthens connections in the brain."],
 ["Psychological problems","Wiles: patients were randomly given usual care, or usual care plus CBT","RM","Random allocation to conditions","Random allocation spreads participant variables evenly, so the groups can be fairly compared."],
 ["Psychological problems","Beck: depressed people have negative schemas about themselves","Memory","Schemas shape how we process information","Negative schemas bias how events are interpreted, just as Bartlett's schemas biased recall."],
 ["Psychological problems","Aversion therapy can make patients feel very sick","RM","Ethics: protection from harm","Therapies and studies must weigh up distress to participants against the possible benefits."],
 ["Psychological problems","Diathesis-stress: genes plus a stressful environment can lead to addiction","Development","Nature and nurture work together","An interactionist view: neither genes nor experience explain behaviour on their own."],
 ["Language, thought & communication","Von Frisch watched bees in a glass hive for about 20 years","RM","Naturalistic observation","Observing bees in a natural (but visible) setting meant their behaviour was genuine."],
 ["Language, thought & communication","Brown and Lenneberg: Zuni speakers mixed up yellow and orange","Memory","Encoding: having a label helps us store information","Having a separate word for a colour helps encode it, so language affects what we remember."],
 ["Language, thought & communication","Fisher: a librarian's light touch made students rate the library more positively","RM","Field experiments in a real setting","Students in a real library didn't know they were in a study, so their reactions were natural."],
 ["Language, thought & communication","Yuki: participants rated emoticons on a numbered scale","RM","Quantitative data","Rating scales give numbers that are easy to compare between the Japanese and American groups."],
]);

STUDY_FACTS.push(...[
 ["Levine","To see whether people are more likely to help someone from their own group","Manchester United fans walked past a jogger who fell and seemed hurt, wearing a Man U shirt, a Liverpool shirt or a plain shirt","The jogger was helped far more often in a Man U shirt (about 92%) than in a Liverpool (30%) or plain shirt (33%)","We are more likely to help people we see as part of our own group"],
 ["Latané (social loafing)","To see whether people put in less effort when they're in a group","84 male students shouted or clapped as loudly as they could alone, in pairs or in groups of six","Each person made less noise as the group got bigger","People loaf in groups because their own effort can't be picked out"],
 ["Yuki","To see whether culture affects how people read emotion from the eyes and mouth","American and Japanese students rated how happy or sad faces and emoticons looked, with eyes and mouths mixed and matched","Japanese students focused on the eyes; American students focused on the mouth","Culture affects how we interpret facial expressions"],
 ["von Frisch","To find out how bees tell each other where food is","He watched marked bees in a glass hive after moving dishes of sugar water closer to or further from the hive","Bees did a round dance for nearby food and a waggle dance for food further away","Bees communicate the distance and direction of food through dance"],
 ["Fantz","To see whether babies are born with a preference for faces","Babies aged from a few days to 6 months were shown a face pattern, a scrambled face and a plain shape while their looking time was recorded","Babies of all ages looked longest at the real face pattern","Some face perception seems to be innate (nature), supporting Gibson"],
 ["Kendler","To see whether genes play a part in alcohol addiction","Alcohol problems were compared in thousands of pairs of male Swedish twins, both MZ and DZ","Concordance was 48% for MZ twins and 33% for DZ twins","Genes play a part in addiction, but they aren't the whole story"],
 ["Brown and Lenneberg","To see whether having words for colours affects how well we remember them","Zuni and English speakers were shown colours and later asked to pick them out again","Zuni speakers, who use one word for yellow and orange, mixed those colours up more","The words our language gives us affect how we remember what we see"],
 ["Fisher (touch)","To see whether a brief touch affects how people feel about someone","A university librarian lightly touched some students' hands, and not others', when handing back their library cards","Touched students rated the librarian and the library more positively, even if they didn't notice the touch","Touch is a powerful non-verbal signal"],
 ["Clive Wearing","To understand how brain damage affects different types of memory (a case study)","A musician whose hippocampus was damaged by a virus was studied over many years","He couldn't form new episodic memories but could still play the piano","There are separate types of long-term memory"],
 ["Yeager","To see whether a short growth mindset lesson can improve grades","Over 10,000 American secondary students did either a short online growth mindset lesson or a control lesson","Lower-achieving students who had the mindset lesson got better maths grades","Teaching a growth mindset can raise achievement"],
 ["Broca (Tan)","To find out why a patient could understand speech but couldn't speak","Broca studied a patient who could only say the word 'tan', then examined his brain after he died","There was damage to an area of the left frontal lobe","Speech production is localised in what is now called Broca's area"],
 ["Bahrick","To see how long memories of people from school can last","About 400 people aged 17 to 74 were tested on the names and faces of classmates from their high school yearbooks","Within 15 years of leaving, face recognition was about 90% accurate; after 48 years it was still 70–80%","Long-term memory can last for a lifetime"],
 ["Bruner and Goodman","To see whether how much we value something affects how we perceive it","Children from richer and poorer families estimated the size of coins by adjusting a patch of light","Poorer children overestimated the size of the coins more than richer children","Motivation and value affect perception"],
 ["Sanford","To see whether hunger affects how we interpret what we see","Participants who had gone different lengths of time without food described what they saw in ambiguous pictures","The longer people had gone without food, the more they interpreted pictures as food","Motivation (hunger) creates a perceptual set, supporting Gilchrist and Nesberg"],
 ["Ekman","To see whether facial expressions of emotion are universal","People from different cultures, including some with little contact with the West, were shown photos of faces and asked which emotion each showed","People everywhere recognised the same basic emotions, such as happiness, sadness, anger and fear","Basic facial expressions are universal, supporting Darwin's theory"],
]);

CLUESETS.push(...[
 ["Yuki",["Participants came from two different countries.","They rated faces and emoticons.","Eyes and mouths were mixed and matched.","One group focused on the eyes, the other on the mouth.","Japanese vs American students reading emotions."]],
 ["von Frisch",["He studied animals in their natural setting for about 20 years.","He used a glass-walled home so he could watch.","He moved a dish of sugar water.","Close food got one dance, distant food another.","The waggle dance of honeybees."]],
 ["Fantz",["The youngest participants were only a few days old.","They lay looking up at shapes held above them.","Looking time was recorded.","One shape was a jumbled-up version of another.","Babies preferred a face pattern."]],
 ["Kendler",["Thousands of pairs took part.","The participants were all from Sweden.","Two kinds of pair were compared.","The figures were 48% and 33%.","MZ and DZ twins and alcohol problems."]],
 ["Brown and Lenneberg",["It compared speakers of two languages.","Participants had to recognise things they'd seen earlier.","One language had a single word for two things.","Those two things got mixed up more.","The Zuni and the colours yellow and orange."]],
 ["Fisher (touch)",["It took place at a university.","Participants didn't know it was a study.","Something was handed back to them.","Some felt a light brush on the hand.","A librarian's touch made students rate the library higher."]],
 ["Yeager",["Over 10,000 secondary students took part.","It was done online, in school.","The lesson was short: under an hour.","Lower achievers improved most in maths.","A growth mindset lesson."]],
 ["Broca (Tan)",["It took place in 19th-century France.","The patient understood what people said to him.","He could only say one word.","His brain was examined after he died.","'Tan' and damage to the left frontal lobe."]],
 ["Hudson",["Participants came from different groups in South Africa.","They were shown drawings.","They were asked which animal was nearer the man.","Some groups didn't use depth cues in pictures.","An elephant, an antelope and a hunter with a spear."]],
 ["Maguire",["The participants all had the same job.","They had passed a famously hard test.","Their brains were scanned with MRI.","Part of the hippocampus was bigger.","London taxi drivers."]],
 ["Ekman",["People from many cultures took part.","Some had had very little contact with the West.","They were shown photographs.","They had to name the emotion.","The same basic facial expressions were recognised everywhere."]],
 ["Bahrick",["About 400 people took part, aged 17 to 74.","They were tested on people they had known.","Photos came from old school books.","Faces were recognised far better than names were recalled.","High school yearbooks and very long-term memory."]],
 ["Bruner and Goodman",["The participants were 10-year-old children.","They adjusted a patch of light to match the size of objects.","The children came from richer and poorer families.","Some children overestimated sizes more than others.","Poorer children saw coins as bigger."]],
 ["Sanford",["Participants were tested at different times.","Some had not eaten for hours.","They were shown pictures that could be seen in more than one way.","The hungrier they were, the more food they saw.","Hunger and interpreting ambiguous pictures."]],
]);

ORDERS.push(...[
 ["Bartlett's War of the Ghosts",["Participants read an unfamiliar Native American folk story","They retold it after a delay, several times","Details that didn't fit their culture were changed or dropped","The story got shorter and more like an English story","Bartlett concluded memory is reconstructed using schemas"]],
 ["Godden and Baddeley's procedure",["Divers were put into one of four conditions","They learned 36 unrelated words on land or underwater","They recalled the words on land or underwater","Recall was compared across the four conditions","Recall was best when the context matched"]],
 ["Loftus and Pickrell's 'lost in the mall' study",["Relatives provided three true childhood events","A false story about being lost in a shopping mall was added","Participants wrote what they remembered about each story","They were interviewed twice over the next few weeks","About a quarter 'remembered' the false event"]],
 ["Murdock's serial position procedure",["Participants heard a list of words read aloud","Words were read at a fixed rate","They recalled as many words as they could, in any order","Recall was plotted against position in the list","A U-shaped curve showed primacy and recency effects"]],
 ["Gibson and Walk's visual cliff",["A baby was placed on a central board","Glass covered a 'shallow' side and a 'deep' side","The baby's mother called from each side in turn","Researchers recorded which way the baby crawled","Most babies refused to crawl over the deep side"]],
 ["Asch's procedure",["A real participant joined a group of confederates","Everyone was shown a standard line and three comparison lines","Each person said out loud which line matched","On critical trials the confederates all gave the same wrong answer","The real participant answered near the end"]],
 ["Latané and Darley's smoke-filled room",["Participants were alone, with two passive confederates, or with two other participants","They sat filling in a questionnaire","Smoke started coming into the room through a vent","Researchers recorded whether and when they reported it","75% of people alone reported it, far fewer in groups"]],
 ["Penfield's procedure",["Patients with severe epilepsy needed brain surgery","They stayed awake under a local anaesthetic","A weak electrical current stimulated points on the cortex","Patients described what they experienced","Some relived memories when the temporal lobe was stimulated"]],
 ["The waggle dance",["A forager bee finds food over 100 m from the hive","It flies back to the hive","It dances a figure-of-eight on the honeycomb","The angle of the waggle run shows the direction compared with the sun","Other bees follow the dance and fly to the food"]],
 ["Wiles' CBT trial",["Patients with depression who hadn't improved on antidepressants were recruited","They were randomly allocated to one of two groups","One group had usual care, the other usual care plus CBT","Symptoms were measured after 6 and 12 months","The CBT group showed a bigger drop in symptoms"]],
 ["Kaij's twin study",["Male twins were found through Swedish records of alcohol problems","Each pair was checked to see if they were MZ or DZ","The co-twin was assessed for alcohol abuse","Concordance rates for MZ and DZ twins were compared","MZ concordance (about 54%) was higher than DZ (about 28%)"]],
 ["Piaget's three mountains task",["A child sat in front of a model of three mountains","A doll was placed at a different viewpoint","The child was shown pictures of the model from different angles","They picked the picture showing the doll's view","Children under 7 usually picked their own view (egocentrism)"]],
 ["Conservation of liquid",["A child agrees two identical glasses hold the same amount","Liquid from one is poured into a taller, thinner glass","The child is asked which glass has more","A pre-operational child says the tall glass","A concrete operational child knows they're still the same"]],
 ["Gregory explains the Müller-Lyer illusion",["We see a line with outward-pointing fins","From experience, it looks like the far corner of a room","So the brain assumes that line is further away","Size constancy makes us scale it up","So it looks longer than the other line"]],
 ["Bahrick's yearbook study",["About 400 people aged 17 to 74 took part","They were shown photos from their high school yearbooks","They matched faces and recalled names of classmates","Accuracy was compared for different times since leaving school","Face recognition stayed 70–80% accurate even after 48 years"]],
 ["Sensory memory to recall",["Information is picked up by the senses","It enters sensory memory for a moment","If we pay attention, it moves into STM","Rehearsal moves it into LTM","Later, retrieval brings it back to STM"]],
 ["Testing a hypothesis",["Write a hypothesis","Operationalise the IV and DV","Collect data using a standardised procedure","Analyse the results","Accept or reject the hypothesis"]],
]);

FLAWS.push(...[
 ["A researcher tested whether caffeine speeds up reactions. Participants knew whether their drink had caffeine in it.", ["Demand characteristics: knowing they had caffeine may change how they act", ["The sample was too large to analyse","Order effects: everyone did the test twice","Low mundane realism: people drink coffee every day"]], ["Give a placebo drink that looks and tastes the same, so they don't know", ["Tell participants the hypothesis","Use a bigger sample of coffee drinkers","Run it in a café instead"]], "If they know they've had caffeine, they might try harder, which could explain faster reactions."],
 ["Two observers counted aggressive acts in a playground but ended up with very different totals.", ["Low inter-observer reliability", ["The sample of children was too large","Order effects between the two observers","Demand characteristics: the observers were confederates"]], ["Agree clear behaviour categories and practise together before starting", ["Use only one observer","Tell the children they are being watched","Watch for a shorter time"]], "If observers can't agree, we can't trust that the counts are accurate."],
 ["To test a new revision method, students chose for themselves whether to use the new method or their usual one.", ["No random allocation: keener students may pick the new method", ["Order effects: the new method was always used second","The DV was not measured","Low mundane realism: students don't revise"]], ["Randomly allocate students to the two conditions", ["Let students swap halfway through","Only test students who chose the new method","Ask students which method they prefer"]], "If keen students choose the new method, any improvement could be due to them, not the method."],
 ["A questionnaire asked teenagers how much they smoke. They wrote their names on it and handed it to their form tutor.", ["Social desirability bias: they may under-report smoking", ["The questions were too open","Order effects: the questions were in a fixed order","The sample was too small"]], ["Make it anonymous and collect it in a sealed box", ["Ask the form tutor to read the answers aloud","Add more questions about smoking","Only give it to students who don't smoke"]], "People are less honest about behaviour they think others will disapprove of."],
 ["In a memory experiment, one condition was tested at 9am and the other at 3pm.", ["Confounding variable: time of day and tiredness could affect memory", ["The sample was too large","Participants were not debriefed","Low ecological validity: memory is never tested"]], ["Test both conditions at the same time of day", ["Test both conditions at different times","Use a bigger sample in the morning","Tell participants which condition they're in"]], "Tiredness in the afternoon, not the IV, might explain any difference in recall."],
 ["A researcher found gamers reported more angry feelings, and concluded that video games cause aggression.", ["Correlation doesn't show cause: angrier people may choose violent games", ["The sample was too large","It was a lab experiment so it lacks control","Order effects: gamers were asked first"]], ["Run an experiment that randomly allocates people to play violent or non-violent games", ["Ask more gamers the same question","Only study professional gamers","Remove the people who reported anger"]], "Without controlling the IV, we can't tell which came first: the games or the anger."],
 ["Researchers secretly watched shoppers in a private changing room to study how people choose clothes.", ["Ethics: invasion of privacy", ["The sample was too small","Order effects: shoppers saw clothes in a fixed order","The DV was not operationalised"]], ["Only observe people in public places where they'd expect to be seen", ["Use a hidden camera instead","Watch for longer","Use more observers"]], "People in a changing room have every right to expect privacy."],
 ["Halfway through a study, several participants said the instructions were confusing.", ["No pilot study was done to check the procedure first", ["The sample was too large","There was no IV","Demand characteristics: participants guessed the aim"]], ["Run a small pilot study first and improve the instructions", ["Carry on and ignore the comments","Give each participant different instructions","Make the instructions longer and more complicated"]], "A pilot study spots problems with materials and instructions before the real study."],
 ["Participants in a stress study were told they had to finish every task before they could leave.", ["Ethics: participants weren't given the right to withdraw", ["The sample was too small","Order effects: the tasks were in a fixed order","Low ecological validity: stress isn't real"]], ["Tell participants they can stop and leave at any time", ["Pay them more to stay","Make the tasks shorter","Tell them the aim afterwards only"]], "Participants must always know they can leave, whatever stage they've reached."],
 ["A study on sleep and memory had 20 participants in the 'sleep' group and only 3 in the 'no sleep' group.", ["The groups are unequal and one is far too small to compare fairly", ["Order effects: they slept first","The DV was not operationalised","Deception: they were lied to about sleep"]], ["Use equal, larger groups in each condition", ["Move everyone into the sleep group","Add more people to the sleep group only","Use the 3 people for both conditions"]], "With only 3 people, one unusual result could distort the whole group's average."],
 ["Memory was tested with a 5-word list and almost everyone scored 5 out of 5 in both conditions.", ["The task was too easy, so any difference between conditions can't show", ["The sample was biased","Order effects: the lists were the same","Demand characteristics: participants knew the aim"]], ["Use a longer or harder list so scores can spread out", ["Use a 3-word list","Give everyone the answers","Only count the people who scored 5"]], "If everyone gets full marks, the test can't detect whether the IV had any effect."],
 ["A researcher studied the effect of exercise on mood but measured mood by asking 'Do you feel good?' while smiling and nodding.", ["Investigator effects: the researcher's behaviour could lead participants' answers", ["The sample was too large","Order effects: mood was measured twice","Low mundane realism: exercise is artificial"]], ["Use a standardised mood questionnaire given in the same neutral way to everyone", ["Smile and nod more","Only ask people who exercise","Ask the question twice"]], "Smiling and nodding signals the answer the researcher wants, so mood scores may be inflated."],
]);

TDEE.push(...[
 ["Memory","Evaluate Bartlett's War of the Ghosts study",["One weakness of Bartlett's study is that it lacked control.","This means the procedure wasn't standardised for every participant.","For example, participants weren't given the same instructions or told to be as accurate as possible.","This is a weakness because some changes may have been guesses or deliberate, not genuine memory errors."],["Bartlett asked participants to read The War of the Ghosts.","This study is good because the story was interesting."]],
 ["Memory","Evaluate Godden and Baddeley's study",["One strength of Godden and Baddeley's study is that it took place in a natural setting.","This means the environment was real rather than an artificial lab.","For example, the divers learned and recalled words on a real beach and underwater.","This is a strength because the findings are more likely to apply to real life."],["The divers learned 36 words.","Everyone remembers more when they are underwater."]],
 ["Perception","Evaluate Gibson's direct theory of perception",["One strength of Gibson's theory is research support.","This means there is evidence that matches what the theory predicts.","For example, Gibson and Walk found most babies wouldn't crawl over the visual cliff, suggesting depth perception is innate.","This is a strength because it suggests we don't need past experience to perceive depth."],["Gibson said perception is direct.","This theory is better than every other theory."]],
 ["Development","Evaluate Dweck's mindset theory",["One strength of Dweck's theory is research support.","This means studies have found evidence that matches what the theory predicts.","For example, Yeager found a short growth mindset lesson improved lower achievers' maths grades.","This is a strength because it suggests mindset really does affect achievement."],["Dweck described fixed and growth mindsets.","Everyone should have a growth mindset because it is nice."]],
 ["Social influence","Evaluate Asch's study",["One weakness of Asch's study is that it lacks generalisability.","This means the findings may not apply to people outside the sample.","For example, the participants were all male American students tested in the 1950s.","This is a weakness because women, other cultures or people today might conform less or more."],["Asch used lines of different lengths.","75% of participants conformed at least once."]],
 ["Social influence","Evaluate Latané and Darley's smoke-filled room study",["One weakness of the smoke-filled room study is that it lacks mundane realism.","This means the situation is not like everyday life.","For example, sitting in a waiting room as it fills with smoke is very unusual.","This is a weakness because people might behave differently in real emergencies."],["Smoke came through a vent in the wall.","This study was carried out by two researchers."]],
 ["RM","Evaluate field experiments",["One weakness of field experiments is that there is less control over extraneous variables.","This means things other than the IV could affect the DV.","For example, in Piliavin's subway study the number of passengers in the carriage changed from trial to trial.","This is a weakness because we can be less sure that the IV caused the change in the DV."],["Field experiments take place in a natural setting.","Field experiments are always better than lab experiments."]],
 ["RM","Evaluate questionnaires",["One weakness of questionnaires is social desirability bias.","This means people may answer in a way that makes them look good.","For example, students might under-report how much time they spend on their phones.","This is a weakness because the answers may not be honest, which lowers validity."],["Questionnaires can have open and closed questions.","Questionnaires are a type of research method."]],
 ["Brain & neuropsychology","Evaluate Hebb's theory of learning",["One weakness of Hebb's theory is that it is reductionist.","This means it explains complex behaviour by breaking it down into simple parts.","For example, it explains learning only in terms of neurons, ignoring things like motivation and the environment.","This is a weakness because it may give an incomplete explanation of how we learn."],["Hebb said neurons that fire together wire together.","Hebb's theory is about the brain."]],
 ["Psychological problems","Evaluate twin studies of addiction",["One weakness of twin studies is that twins share an environment as well as genes.","This means we can't be sure the higher concordance is caused only by genes.","For example, MZ twins are often treated more alike than DZ twins, which could explain why they are more similar.","This is a weakness because environment, not genes, could explain some of the results."],["Kaij studied twins in Sweden.","Twins are interesting to study."]],
]);

EXAMINER.push(...[
 ["Memory","Explain what is meant by the recency effect.",2,["Words at the end of a list are recalled well (1)","Because they are still in STM when recall starts (1)"],"The recency effect is when you remember the last words in a list.",1,"Correct description, but doesn't explain why: the last words are still in short-term memory."],
 ["Memory","Describe what Godden and Baddeley found.",2,["Recall was better when learning and recall happened in the same context (1)","e.g. learned underwater and recalled underwater / on land and on land (1)"],"They found divers remembered more words when they learned and recalled in the same place, like learning underwater and recalling underwater too.",2,"Clear finding plus an accurate example of matching contexts: full marks."],
 ["Memory","Explain one way interference can cause forgetting.",2,["Names a type: proactive or retroactive (1)","Explains it: old information disrupts new / new disrupts old (1)"],"Interference is when memories get confused.",0,"Too vague: no type of interference is named and the explanation doesn't say how old or new information gets in the way."],
 ["Perception","Explain what is meant by perceptual set.",2,["A tendency to perceive things in a certain way (1)","Because of factors such as expectation, motivation, emotion or culture (1)"],"Perceptual set is when you are more likely to see something in a certain way because of what you expect to see.",2,"Defines perceptual set and links it to a factor (expectation): full marks."],
 ["Perception","Describe what Gibson and Walk found.",2,["Most babies would not crawl onto the 'deep' side (1)","Suggesting depth perception is innate / present early (1)"],"The babies didn't want to go over the deep side even when their mum called.",1,"Correct finding, but no conclusion about depth perception being innate."],
 ["Development","Explain what is meant by egocentrism.",2,["Seeing the world only from your own point of view (1)","e.g. three mountains task / pre-operational children (1)"],"Egocentrism means only being able to see things from your own point of view, like in the three mountains task where children picked their own view instead of the doll's.",2,"Accurate definition plus a relevant example: full marks."],
 ["Development","Explain one criticism of learning styles.",2,["There is little evidence that teaching to a learning style improves learning (1)","Teaching should suit the content, not the student's style (Willingham) (1)"],"Learning styles are bad because not everyone learns the same way.",0,"This actually supports learning styles rather than criticising them, and gives no evidence."],
 ["Social influence","Explain one situational factor that affects obedience.",2,["Names a factor, e.g. proximity, location, uniform (1)","Explains how it affects obedience, with an example (1)"],"Uniform. People obey more when someone wears a uniform because it makes them look like a legitimate authority, like a police officer.",2,"Factor identified and clearly explained: full marks."],
 ["Social influence","Describe what is meant by diffusion of responsibility.",2,["When others are present, each person feels less responsible for helping (1)","So people are less likely to help in a group (1)"],"It's when there are lots of people so nobody helps.",1,"Gets the outcome, but doesn't explain the key idea that each person feels less personal responsibility."],
 ["RM","Explain why a researcher might use counterbalancing.",2,["To reduce order effects (e.g. practice or fatigue) (1)","in a repeated measures design, by having half do condition A first and half condition B first (1)"],"To stop order effects like getting better from practice, half the participants do condition A then B, and half do B then A.",2,"Purpose and method both explained: full marks."],
 ["RM","Identify one ethical issue in a study where participants are not told the true aim, and explain how to deal with it.",2,["Identifies deception (1)","Explains a way to deal with it, e.g. a full debrief / right to withdraw their data (1)"],"Deception. They should be told the true aim at the end and allowed to withdraw their results.",2,"Issue identified and dealt with appropriately: full marks."],
 ["Brain & neuropsychology","Describe the function of Broca's area.",2,["Speech production (1)","Located in the left frontal lobe / damage causes slow, effortful speech (1)"],"Broca's area is for understanding language.",0,"Incorrect: understanding language is Wernicke's area. Broca's area is for producing speech."],
 ["Brain & neuropsychology","Outline the James-Lange theory of emotion.",3,["An event causes physical arousal (1)","We notice the arousal (1)","and label it as an emotion: arousal comes before emotion (1)"],"We see something scary, our heart races, and then we feel afraid because we notice our heart racing.",3,"Clear sequence from event to arousal to emotion: full marks."],
 ["Psychological problems","Describe one difference between unipolar depression and bipolar depression.",2,["Unipolar: only low mood/depression (1)","Bipolar: periods of depression and periods of mania (1)"],"Bipolar is worse than unipolar.",0,"Not a valid difference: it needs to say that bipolar includes episodes of mania as well as depression."],
]);

SWIPE.push(...[
 ["STM or LTM?","Short-term memory","Long-term memory",[
  ["Holds about 7 items",0,"STM has a limited capacity of around 5–9 items."],["Can last a lifetime",1,"LTM duration is potentially unlimited."],
  ["Lasts about 18–30 seconds without rehearsal",0,"Information in STM fades quickly unless it's rehearsed."],["Mainly semantic encoding (by meaning)",1,"LTM stores information mainly by meaning."],
  ["Mainly acoustic encoding (by sound)",0,"STM stores information mainly by how it sounds."],["Remembering your last birthday party",1,"An episodic memory, stored in LTM."],
  ["A phone number you just heard",0,"Held briefly in STM while you dial it."],["Knowing how to ride a bike",1,"A procedural memory, stored in LTM."],
  ["Information can be pushed out by new information (displacement)",0,"Displacement happens because STM's capacity is small."],["Unlimited capacity",1,"There's no known limit to what LTM can hold."]]],
 ["Episodic or semantic?","Episodic","Semantic",[
  ["Your first day at secondary school",0,"A personal event with a time and place."],["Paris is the capital of France",1,"A general fact you know."],
  ["What you had for breakfast today",0,"A personal experience from a specific time."],["The meaning of the word 'schema'",1,"Knowledge of meanings is semantic."],
  ["A holiday you went on last summer",0,"Your own experience: episodic."],["Knowing that 7 × 8 = 56",1,"A fact, not tied to when you learned it."],
  ["The time you scored a goal in a school match",0,"A personal memory with feelings attached."],["Knowing that dogs are mammals",1,"General knowledge about the world."],
  ["Remembering where you were when you heard some big news",0,"A specific personal event."],["Knowing what a neuron is",1,"Factual knowledge: semantic."]]],
 ["Top-down or bottom-up?","Top-down","Bottom-up",[
  ["Gregory's constructivist theory",0,"Uses past experience and expectations: top-down."],["Gibson's direct theory",1,"Perception comes straight from the senses: bottom-up."],
  ["Perceptual set",0,"Expectations shape what we see: top-down."],["Using motion parallax as you move",1,"Information picked up directly from the light: bottom-up."],
  ["Seeing 13 or B depending on the context",0,"Context creates an expectation: top-down."],["Babies avoiding the deep side of the visual cliff",1,"Supports innate, direct perception: bottom-up."],
  ["Misreading a word because you expected a different one",0,"Expectation overrides what's actually there."],["Texture gradient giving depth information",1,"A cue available directly in the environment."]]],
 ["Agentic or autonomous?","Agentic state","Autonomous state",[
  ["'I was only following orders'",0,"Responsibility is handed to the authority figure."],["Deciding for yourself to hand in a wallet you found",1,"Acting on your own conscience."],
  ["A soldier carrying out a command they disagree with",0,"Acting as an agent of someone else."],["Refusing to carry on in Milgram's study",1,"Taking back responsibility for your own actions."],
  ["Feeling the person in charge is responsible, not you",0,"The key feature of the agentic state."],["Choosing what to revise tonight",1,"Free to act by your own choice."],
  ["A worker cutting corners because the boss told them to",0,"Obeying and passing on responsibility."],["Feeling guilty about something you chose to do",1,"You see yourself as responsible: autonomous."]]],
]);

// normalise every Spot the Flaw item to [scenario, flaw, [wrong flaws], fix, [wrong fixes], why]
FLAWS.forEach((f,i)=>{ if(f.length===10 && typeof f[2]==="string") FLAWS[i]=[f[0], f[1], [f[2],f[3],f[4]], f[5], [f[6],f[7],f[8]], f[9]];
  else if(f.length===4 && Array.isArray(f[1])) FLAWS[i]=[f[0], f[1][0], f[1][1], f[2][0], f[2][1], f[3]]; });

// strip not-yet-taught material from the untagged game decks
(function(){
  const open = (...ks) => ks.every(k=>!k || taught(k));
  const strip=(arr,keep)=>{ for(let i=arr.length-1;i>=0;i--) if(!keep(arr[i])) arr.splice(i,1); };
  strip(STUDY_FACTS, s=>open(nameTopic(s[0])) && !heldItem(null, s.join(" "))); strip(CLUESETS, s=>open(nameTopic(s[0])) && !heldItem(null, JSON.stringify(s)));
  strip(ORDERS, o=>open(ideaTopic(o[0])) && !heldItem(null, JSON.stringify(o))); strip(FLAWS, f=>open("RM", nameTopic(f.join(" "))) && !heldItem(null, f.join(" ")));
  const DECK_TOPIC = {"Monocular or binocular?":"Perception","IV or DV?":"RM","Situational or dispositional?":"Social influence","Positive or negative correlation?":"RM","STM or LTM?":"Memory","Episodic or semantic?":"Memory","Top-down or bottom-up?":"Perception","Agentic or autonomous?":"Social influence"};
  SWIPE.forEach(d=>strip(d[3], it=>open(DECK_TOPIC[d[0]], ideaTopic(it[0]+" "+it[2])) && !heldItem(null, it.join(" "))));
})();
// which arcade games have enough content for this year group right now
const SWIPE_MIN = 6;
function modeLock(k){
  const nx=nextUnlocks()[0], when = nx ? ` More topics join on ${niceDate(nx[1])}.` : "";
  const rmWhen = unlockDate(YR,"RM") && !taught("RM") ? `Joins your games with Research methods on ${niceDate(unlockDate(YR,"RM"))}.` : "";
  if((k==="maths"||k==="flaw") && !taught("RM")) return rmWhen || "Not available yet.";
  if(k==="maths" && rmPartial()) return `RM maths joins your games on ${niceDate(RM_Y10_UNTIL)}, once you've been taught it.`;
  if(k==="flaw" && FLAWS.length<4) return "Needs a few more research methods first.";
  if(k==="match" && STUDY_FACTS.length<5) return "Needs a few more studies first."+when;
  if(k==="diag" && dgEligible().length<2) return "Needs a few more topics first."+when;
  if(k==="which" && CLUESETS.length<4) return "Needs a few more studies first."+when;
  if(k==="order" && ORDERS.length<3) return "Needs a few more topics first."+when;
  if(k==="swipe" && !SWIPE.some(d=>d[3].length>=SWIPE_MIN)) return "Needs a few more topics first."+when;
  if(k==="terms" && TERMS.filter(x=>taught(x.t)).length<10) return "Needs a few more topics first."+when;
  if(k==="hilo" && HILO.filter(f=>taught(f[0])).length<8) return "Needs a few more topics first."+when;
  if(k==="gap" && CLOZE.filter(c=>taught(c[0])).length<6) return "Needs a few more topics first."+when;
  if(k==="post" && POST.filter(p=>taught(p[0])).length<4) return "Needs a few more topics first."+when;
  if(k==="cafe" && CAFE.filter(c=>taught(c[0])).length<3) return "Needs a few more topics first."+when;
  if(k==="catch" && catchTerms().length<10) return "Needs a few more topics first."+when;
  if(k==="synoptic" && YR==="y10") return "A Year 11 game: synoptic links come up in the 9-mark questions.";
  if(k==="truths" && STUDY_FACTS.length<4) return "Needs a few more studies first."+when;
  if(k==="examiner" && EXAMINER.filter(e=>taught(e[0])).length<3) return "Needs a few more topics first."+when;
  if(k==="tdee" && TDEE.filter(e=>taught(e[0])).length<3) return "Needs a few more topics first."+when;
  if(k==="synoptic" && SYNOPTIC.filter(l=>taught(l[0])&&taught(l[2])).length<6) return "Needs a few more topics first."+when;
  if(k==="gaunt" && gtTopics().length<3) return "Needs at least 3 topics you've been taught."+when;
  if(k==="odd" && NX_BUILD.odd().length<4) return "Needs a few more topics first."+when;
  if(k==="evald" && EXT.filter(x=>x.tdee && EV_NAME[x.id] && taught(x.t)).length<4) return "Needs a few more topics first."+when;
  return "";
}

/* ---------- 🧱 Structure practice (writing frames) ---------- */
// All questions and model answers here are original, written for this site.
const FR_LINK=["\\bbecause\\b","\\bso\\b","therefore","which means","this means","\\bas\\b","shows","suggests"];
const FR_TYPES={
  w2:{name:"2-mark evaluate", short:"2-mark", icon:"✌️", marks:2, how:"Make one point, then explain why it matters. Two boxes, two marks.",
    boxes:[{l:"Point",s:"One weakness is…",min:5,tip:"Name the weakness in one short sentence."},
           {l:"Explain",s:"This is a problem because…",min:8,need:FR_LINK,needL:"Uses a link word (because, so, this means)",tip:"Say why it is a problem. Use 'because' or 'so'."}]},
  d4:{name:"4-mark describe", short:"4-mark", icon:"📋", marks:4, how:"Four separate points. For a study, that is aim, method, results and conclusion.",
    boxes:[{l:"Aim",s:"The aim was to…",min:6,need:["\\baim","to see","to find","to test","whether","investigat"],needL:"Says what they wanted to find out"},
           {l:"Method",s:"Participants were… They…",min:10,tip:"Who took part and what happened to them."},
           {l:"Results",s:"They found that…",min:8,need:["found","showed","\\bmost\\b","\\bmore\\b","\\bless\\b","fewer","%","\\bonly\\b"],needL:"Says what they found"},
           {l:"Conclusion",s:"This suggests that…",min:6,need:["suggest","show","conclu","\\bmeans?\\b","support"],needL:"Says what it tells us"}]},
  a6:{name:"6-mark apply", short:"6-mark", icon:"🎯", marks:6, how:"Three points from psychology, each linked to the scenario. Point, link, point, link, point, link.",
    boxes:[1,2,3].flatMap(n=>[{l:`Point ${n}`,s:n===1?"Psychologists say that…":n===2?"Another reason is…":"Also,…",min:6,tip:"Use a psychology term."},
           {l:`Link ${n}`,s:"In the scenario,…",min:6,scen:true,tip:"Use names or details from the scenario."}])},
  p4:{name:"TDEE paragraph", short:"TDEE", icon:"🧱", marks:4, how:"One evaluation paragraph: Term, Define, Evidence, Explain. Write three of these in a 9-mark answer.",
    boxes:[{l:"Term",s:"One strength / weakness is…",min:4,need:["strength","weakness"],needL:"Says strength or weakness",tip:"Name the point."},
           {l:"Define",s:"This means…",min:6,need:["\\bmeans?\\b","is when","refers","\\bso that\\b"],needL:"Says what the term means"},
           {l:"Evidence",s:"For example,…",min:8,need:["for example","e\\.g","such as","found","stud","research"],needL:"Gives an example or a study"},
           {l:"Explain",s:"This is a strength / weakness because…",min:6,need:FR_LINK,needL:"Uses a link word (because, so, this shows)"}]}
};
const FRAME=[
  // Memory
  {id:"fm1",t:"Memory",ty:"w2",q:"Give one weakness of the multi-store model of memory.",
    m:["One weakness is that it says short-term memory is just one store.","This is a problem because some people with brain damage lose their memory for sounds but can still remember pictures, which suggests STM has more than one part."]},
  {id:"fm2",t:"Memory",ty:"d4",q:"Describe Murdock's serial position study.",
    m:["The aim was to see whether the position of a word in a list affects how likely it is to be remembered.","Participants heard lists of words read out one at a time. Straight after each list they wrote down as many words as they could, in any order.","Words at the start and the end of the list were remembered best. Words in the middle were remembered least.","This suggests there are separate short-term and long-term stores: early words had been rehearsed into LTM and the last words were still in STM."]},
  {id:"fm3",t:"Memory",ty:"a6",sc:"Priya reads her history notes over and over in her bedroom. In the exam hall she can't remember much. Her friend Tom tested himself with flashcards and remembered far more.",
    q:"Use your knowledge of memory to explain Priya's and Tom's experiences.",kw:["Priya","Tom","notes","bedroom","exam hall","hall","flashcard","history","reads","rereading","tested"],
    m:["Psychologists say we recall more when we are in the same context as when we learned.","In the scenario, Priya revised in her bedroom but was tested in the exam hall, so there were no cues to help her remember.","Another reason is that information has to be processed and rehearsed to get into long-term memory.","In the scenario, Tom tested himself with flashcards, which makes him go over the information again and again, so more of it reached his LTM.","Also, long-term memory mostly stores things by their meaning (semantic encoding).","In the scenario, just rereading her notes means Priya may not have thought about what the history meant, so it was not encoded well."]},
  {id:"fm4",t:"Memory",ty:"p4",q:"Write one TDEE paragraph evaluating the theory of reconstructive memory.",
    m:["One strength is that there is research support for the theory.","This means studies have tested the idea and found results that match it.","For example, Bartlett found that when people retold an unfamiliar folk story, they changed details to fit their own culture, such as changing 'canoes' to 'boats'.","This is a strength because it shows we use our schemas to fill in memories, which is what the theory says."]},
  // Perception
  {id:"fp1",t:"Perception",ty:"w2",q:"Give one weakness of the constructivist theory of perception.",
    m:["One weakness is that it can't easily explain why perception is usually accurate.","This is a problem because if we were always guessing from past experience, we would make mistakes far more often than we do, so seeing may rely more on direct information."]},
  {id:"fp2",t:"Perception",ty:"d4",q:"Describe Gibson and Walk's visual cliff study.",
    m:["The aim was to find out whether depth perception is innate.","Babies aged 6 to 14 months were put on a glass table. A checked pattern was right under the glass on one side and far below it on the other side, so it looked like a drop. Their mothers called them from each side.","Most babies crawled over the shallow side but only a few would crawl onto the 'deep' side.","This suggests depth perception may be innate, although the babies could already crawl, so they might have learned it."]},
  {id:"fp3",t:"Perception",ty:"a6",sc:"Jake is starving on his walk home. He sees a blurry sign in the distance and reads it as 'Pizza'. Up close, it says 'Plaza'. His friend Ella, who has just eaten, read it correctly.",
    q:"Use your knowledge of perceptual set to explain what happened.",kw:["Jake","Ella","starving","hungry","sign","pizza","plaza","eaten","blurry","distance","food"],
    m:["Psychologists say perceptual set is being ready to see things in a certain way, and motivation can affect it.","In the scenario, Jake is starving, so he is motivated by food and sees the sign as 'Pizza'.","Another reason is that when information is unclear, we fill in the gaps with what we expect (top-down processing).","In the scenario, the sign was blurry and far away, so Jake's brain guessed from what he wanted rather than the real letters.","Also, people have different perceptual sets because their motivation is different.","In the scenario, Ella had just eaten, so she wasn't thinking about food and read 'Plaza' correctly."]},
  {id:"fp4",t:"Perception",ty:"p4",q:"Write one TDEE paragraph evaluating Gibson's direct theory of perception.",
    m:["One strength is that it explains how we can perceive so quickly.","This means it accounts for how we react to the world almost instantly, without stopping to think.","For example, Gibson studied pilots landing planes, who use optic flow to judge their speed and distance from the runway straight away.","This is a strength because it shows perception can happen from the sensory information alone, without needing past experience."]},
  // Research methods
  {id:"fr1",t:"RM",ty:"w2",q:"Give one weakness of a laboratory experiment.",
    m:["One weakness is that it can have low ecological validity.","This is a problem because the setting is artificial, so people may not act as they would in real life and the results may not apply outside the lab."]},
  {id:"fr2",t:"RM",ty:"d4",q:"Describe what a pilot study is and why a researcher might use one.",lab:["Point 1","Point 2","Point 3","Point 4"],st:["A pilot study is…","It uses…","It lets the researcher…","This means…"],noNeed:1,
    m:["A pilot study is a small trial run of the research before the main study.","It uses a few participants who are similar to the target population.","It lets the researcher check that the instructions are clear and the timings work.","This means problems, like confusing questions, can be fixed before time and money are spent on the full study."]},
  {id:"fr3",t:"RM",ty:"a6",sc:"A researcher wants to know if music affects how many words students remember. 30 Year 9 students are split into two groups. One group learns a word list in silence. The other learns it with music playing.",
    q:"Explain three things the researcher should do to make this a fair test.",kw:["music","silence","word","list","group","students","Year 9","30","room","volume"],
    m:["Psychologists say a fair test uses standardised procedures, so everyone has the same experience.","In the scenario, both groups should get the same word list, the same instructions and the same time to learn it, so the only difference is the music.","Another way is to control extraneous variables.","In the scenario, the room, the time of day and the volume of the music should be kept the same, or noise could change how many words the students remember.","Also, participants should be randomly allocated to the conditions.","In the scenario, the 30 students' names could be drawn from a hat to decide who is in the silence group and who is in the music group."]},
  {id:"fr4",t:"RM",ty:"p4",q:"Write one TDEE paragraph evaluating questionnaires.",
    m:["One weakness is social desirability bias.","This means people may give answers that make them look good rather than true answers.","For example, on a questionnaire about revision, students may say they revise for more hours than they really do.","This is a weakness because the data may not be valid, so any conclusions could be wrong."]},
  // Social influence
  {id:"fs1",t:"Social influence",ty:"w2",q:"Give one weakness of Asch's study of conformity.",
    m:["One weakness is that the task was artificial.","This is a problem because judging the length of lines is not like the real situations where people conform, so the results may lack ecological validity."]},
  {id:"fs2",t:"Social influence",ty:"d4",q:"Describe Piliavin's subway study.",
    m:["The aim was to see whether the type of victim affects how often people help in an emergency.","In a field experiment on underground trains, a man pretended to collapse. Sometimes he carried a walking cane and seemed ill; other times he smelled of alcohol and carried a bottle. Observers recorded who helped and how quickly.","The 'ill' victim was helped in almost every trial, but the 'drunk' victim was helped in only about half.","This suggests people weigh up the costs and rewards of helping, and helping a drunk person seems to cost more."]},
  {id:"fs3",t:"Social influence",ty:"a6",sc:"Lily's class is on a trip to a busy city. A man drops his shopping and nobody stops to help. Lily assumes someone else will. Later, the teacher, wearing a hi-vis jacket, tells everyone to stay together and they obey straight away.",
    q:"Use your knowledge of social influence to explain the behaviour in this scenario.",kw:["Lily","man","shopping","busy","crowd","teacher","hi-vis","jacket","class","trip","city","nobody"],
    m:["Psychologists say diffusion of responsibility means the more people there are, the less responsible each person feels.","In the scenario, the city is busy, so Lily thinks someone else will help the man with his shopping.","Another reason is that bystanders look at what others do to decide if help is needed.","In the scenario, nobody else stops, so Lily may decide the man doesn't need help.","Also, people are more likely to obey someone they see as a legitimate authority, especially in a uniform.","In the scenario, the teacher is an authority figure and the hi-vis jacket acts like a uniform, so the class obeys straight away."]},
  {id:"fs4",t:"Social influence",ty:"p4",q:"Write one TDEE paragraph evaluating the authoritarian personality as an explanation of obedience.",
    m:["One weakness is that it ignores the situation.","This means it only looks at personality and not at the setting someone is in.","For example, in Milgram's research, obedience dropped when the setting was moved from a university to a run-down office, even though people's personalities would not have changed.","This is a weakness because it shows obedience can't be explained by personality alone."]},
  // Brain
  {id:"fb1",t:"Brain & neuropsychology",ty:"w2",q:"Give one weakness of using brain scans to study the brain.",
    m:["One weakness is that scans only show that an area is active during a task.","This is a problem because activity does not prove that area causes the behaviour, so we can't be sure what the area actually does."]},
  {id:"fb2",t:"Brain & neuropsychology",ty:"d4",q:"Describe Tulving's 'gold' memory study.",
    m:["The aim was to see whether different types of long-term memory use different parts of the brain.","Six volunteers were injected with a small radioactive dose and had PET scans while they thought about personal events (episodic) or general facts (semantic).","Episodic memories showed more activity towards the front of the brain, and semantic memories showed more towards the back.","This suggests episodic and semantic memories are stored in different areas, so they are different types of LTM."]},
  {id:"fb3",t:"Brain & neuropsychology",ty:"a6",sc:"After a bike accident, Owen has damage to the left side of his brain. He finds it hard to move his right hand. He can understand what people say, but struggles to find the words to reply.",
    q:"Use your knowledge of the brain to explain Owen's problems.",kw:["Owen","bike","accident","left","right hand","hand","words","understand","reply","speak","talking"],
    m:["Psychologists say the motor cortex controls voluntary movement.","In the scenario, Owen finds it hard to move his hand, so his motor area may have been damaged.","Another point is that each side of the brain controls the opposite side of the body.","In the scenario, the damage is on the left, which is why Owen's right hand is affected.","Also, Broca's area in the left frontal lobe is linked to producing speech.","In the scenario, Owen understands speech but can't find the words, which suggests damage to Broca's area rather than Wernicke's area."]},
  {id:"fb4",t:"Brain & neuropsychology",ty:"p4",q:"Write one TDEE paragraph evaluating the idea that brain functions are localised.",
    m:["One strength is support from case studies of brain damage.","This means that when one area is damaged, one specific ability is lost.","For example, people with damage to Broca's area can understand language but struggle to speak fluently.","This is a strength because it shows specific abilities are linked to specific areas of the brain."]},
  // Psychological problems
  {id:"fq1",t:"Psychological problems",ty:"w2",q:"Give one weakness of using antidepressants to treat depression.",
    m:["One weakness is that they can have side effects.","This is a problem because side effects like feeling sick may make people stop taking them, so the treatment doesn't work."]},
  {id:"fq2",t:"Psychological problems",ty:"d4",q:"Describe Kendler et al.'s twin study of depression.",
    m:["The aim was to find out how much genes contribute to depression, and whether this is different for men and women.","A very large sample of twins from a national register in Sweden were interviewed about symptoms of depression. Identical and non-identical twins were compared.","Depression was found to be around 38% heritable, and higher for women than for men.","This suggests genes play a part in depression, especially for women, but the environment matters more."]},
  {id:"fq3",t:"Psychological problems",ty:"a6",sc:"Kai started smoking at 15 because all his friends did. His dad also smokes heavily. Now Kai feels anxious and irritable if he goes a few hours without a cigarette.",
    q:"Use your knowledge of addiction to explain Kai's behaviour.",kw:["Kai","friends","dad","smok","cigarette","anxious","irritable","15","hours"],
    m:["Psychologists say peer influence can lead people to start using a substance to fit in.","In the scenario, Kai started because all his friends smoked, so he may have wanted to be part of the group.","Another reason is that addiction can run in families because of genes.","In the scenario, Kai's dad smokes heavily, so Kai may have inherited a vulnerability to addiction.","Also, withdrawal is when unpleasant symptoms appear after a substance is stopped.","In the scenario, Kai feels anxious and irritable after a few hours without a cigarette, which are withdrawal symptoms."]},
  {id:"fq4",t:"Psychological problems",ty:"p4",q:"Write one TDEE paragraph evaluating CBT as a treatment for depression.",
    m:["One strength is that there is research support for CBT.","This means studies have found that it helps people with depression.","For example, a trial found that people given CBT as well as antidepressants improved more than people given antidepressants alone.","This is a strength because it shows CBT is an effective treatment, especially when combined with drugs."]},
  // Language
  {id:"fl1",t:"Language, thought & communication",ty:"w2",q:"Give one weakness of the Sapir-Whorf hypothesis.",
    m:["One weakness is that the strong version isn't supported by evidence.","This is a problem because people can still think about and tell apart things they have no word for, such as colours, so language can't fully decide thought."]},
  {id:"fl2",t:"Language, thought & communication",ty:"d4",q:"Describe von Frisch's study of bee communication.",
    m:["The aim was to find out how bees tell other bees where to find food.","He used hives with glass walls, put food at different distances, marked bees and watched how they moved when they got back to the hive.","Bees did a round dance when food was close and a waggle dance when it was further away. The angle and speed of the waggle showed the direction and distance.","This suggests bees communicate using dances, but only about food, so it is not the same as human language."]},
  {id:"fl3",t:"Language, thought & communication",ty:"a6",sc:"Maya's dog barks at the front door whenever the postman arrives. Maya tells her friend a funny story about something that happened at school last week.",
    q:"Use your knowledge of communication to explain differences between Maya and her dog.",kw:["Maya","dog","bark","postman","door","friend","story","school","last week","funny"],
    m:["Psychologists say animal communication is mainly about survival, such as warnings and territory.","In the scenario, the dog barks to warn about the postman, who it sees as coming into its territory.","Another difference is that human language has displacement: we can talk about things that are not here and now.","In the scenario, Maya talks about something that happened last week, which the dog couldn't do.","Also, human language is creative, so we can make up sentences we have never heard before.","In the scenario, Maya tells her funny story in her own new words, while the dog's bark is the same fixed signal each time."]},
  {id:"fl4",t:"Language, thought & communication",ty:"p4",q:"Write one TDEE paragraph evaluating the Sapir-Whorf hypothesis.",
    m:["One strength is that there is support for the weak version.","This means language may affect how easily we think about things, even if it doesn't decide our thoughts.","For example, research has found that people whose language has separate words for two shades of a colour can tell those shades apart more quickly.","This is a strength because it suggests language does influence thought."]},
  // Development
  {id:"fd1",t:"Development",ty:"w2",q:"Give one weakness of Piaget's stage theory.",
    m:["One weakness is that it underestimates what young children can do.","This is a problem because later studies, like 'naughty teddy', showed children could conserve at a younger age when the task made sense to them."]},
  {id:"fd2",t:"Development",ty:"d4",q:"Describe McGarrigle and Donaldson's 'naughty teddy' study.",
    m:["The aim was to see whether children fail conservation tasks because an adult changes the display on purpose.","Children aged 4 to 6 saw two equal rows of counters. Sometimes the researcher spread one row out; other times a 'naughty teddy' puppet messed it up by 'accident'. Then the children were asked if the rows had the same number.","Far more children conserved when naughty teddy changed the row (about 62%) than when the adult did (about 16%).","This suggests young children can conserve earlier than Piaget thought, and the original task confused them."]},
  {id:"fd3",t:"Development",ty:"a6",sc:"Ruby gets a low mark in a maths test and says, \"I'm just not a maths person.\" Her brother Leo also gets a low mark but says, \"I need to practise fractions more.\"",
    q:"Use your knowledge of mindset theory to explain Ruby's and Leo's reactions.",kw:["Ruby","Leo","maths","test","mark","fractions","practise","practice","maths person"],
    m:["Psychologists say people with a fixed mindset believe their ability can't change.","In the scenario, Ruby says she is 'not a maths person', which shows a fixed mindset.","Another idea is that people with a growth mindset believe ability grows with effort.","In the scenario, Leo plans to practise fractions, which shows a growth mindset.","Also, praising effort rather than intelligence can help build a growth mindset.","In the scenario, Ruby's teacher could praise her effort in maths so she sees that she can improve."]},
  {id:"fd4",t:"Development",ty:"p4",q:"Write one TDEE paragraph evaluating the learning styles theory.",
    m:["One weakness is a lack of evidence.","This means studies have not found that teaching to a student's preferred style helps them learn more.","For example, Willingham argues that lessons should match the content, such as using maps in geography, rather than a student's learning style.","This is a weakness because teachers may waste time matching styles when it doesn't improve learning."]}
];
const fr={cur:null, ty:"all", rev:false, got:{}};
function frState(){ G.frame=G.frame||{done:{},drafts:{}}; G.frame.done=G.frame.done||{}; G.frame.drafts=G.frame.drafts||{}; return G.frame; }
function frBoxes(x){ const T=FR_TYPES[x.ty]; return T.boxes.map((b,i)=>Object.assign({},b, x.lab?{l:x.lab[i]}:{}, x.st?{s:x.st[i]}:{}, x.noNeed?{need:null}:{})); }
const frWords = s => String(s||"").trim().split(/\s+/).filter(Boolean).length;
function frChecks(x, i, txt){
  const b=frBoxes(x)[i], low=String(txt||"").toLowerCase(), out=[];
  out.push({ok:frWords(txt)>=b.min, l:`At least ${b.min} words`});
  if(b.need) out.push({ok:b.need.some(r=>new RegExp(r,"i").test(low)), l:b.needL||"Uses a link word"});
  if(b.scen) out.push({ok:(x.kw||[]).some(k=>low.includes(k.toLowerCase())), l:"Mentions the scenario"});
  return out;
}
function frList(){ return FRAME.filter(x=>taught(x.t)); }
function renderFrame(){
  const area=$("#frameArea"), S=frState();
  if(!fr.cur){
    const all=frList(), list=all.filter(x=>fr.ty==="all"||x.ty===fr.ty), done=all.filter(x=>S.done[x.id]).length;
    area.innerHTML=`<div class="ext-intro"><div><h3>🧱 Structure practice</h3><p class="muted">Knowing the stuff is half of it. The other half is laying it out the way examiners look for. Pick a question, fill in one box at a time, and the checklist ticks as you go. Then compare with a model answer. ${done}/${all.length} done.</p></div>
      <button class="btn ghost" id="fr9">✍️ Full 9-mark practice</button></div>
      <div class="fr-types">${Object.entries(FR_TYPES).map(([k,T])=>`<div class="fr-type"><b>${T.icon} ${esc(T.name)}</b><span>${esc(T.how)}</span><span class="fr-shape">${T.boxes.map(b=>`<i>${esc(b.l.replace(/ \d$/,""))}</i>`).join("")}</span></div>`).join("")}</div>
      <div class="ext-filters" role="group" aria-label="Question type"><button class="chip" aria-pressed="${fr.ty==="all"}" data-frty="all">All</button>${Object.entries(FR_TYPES).map(([k,T])=>`<button class="chip" aria-pressed="${fr.ty===k}" data-frty="${k}">${T.icon} ${esc(T.short)}</button>`).join("")}</div>
      ${list.length?`<div class="ext-list">${list.map(x=>{ const T=FR_TYPES[x.ty], d=S.done[x.id], dr=S.drafts[x.id];
        return `<button class="ext-item" style="--c:${(TMAP[x.t]||{}).c||"#888"}" data-fr="${x.id}"><span class="tag">${esc((TMAP[x.t]||{name:x.t}).name)} · ${T.icon} ${esc(T.short)}</span><b>${esc(x.q)}</b><span class="ext-st">${d?`✅ Done · ${d.m}/${d.of} parts`:dr?"✏️ Started":"Not tried yet"}</span></button>`; }).join("")}</div>`
        :`<p class="muted">No questions of this type for the topics you've studied yet.</p>`}`;
    area.querySelectorAll("[data-frty]").forEach(b=>b.onclick=()=>{ fr.ty=b.dataset.frty; renderFrame(); });
    area.querySelectorAll("[data-fr]").forEach(b=>b.onclick=()=>{ fr.cur=FRAME.find(x=>x.id===b.dataset.fr); fr.rev=false; fr.got={}; renderFrame(); area.scrollIntoView({behavior:reduced()?"auto":"smooth"}); track("frame_open", fr.cur.id); });
    $("#fr9").onclick=()=>setQuizMode("ext");
    return;
  }
  const x=fr.cur, T=FR_TYPES[x.ty], B=frBoxes(x), dr=S.drafts[x.id]||[], pair=x.ty==="a6";
  const head=`<div class="card-actions" style="justify-content:flex-start;margin:0 0 10px"><button class="btn ghost" id="frBack">← All questions</button></div>
    <div class="box fr-q" style="--c:${(TMAP[x.t]||{}).c||"#888"}"><div class="muted sk-no">${esc((TMAP[x.t]||{name:x.t}).name)} · ${T.icon} ${esc(T.name)}</div>
      ${x.sc?`<p class="sc fr-sc">${esc(x.sc)}</p>`:""}<p class="fr-qq"><b>${esc(x.q)}</b> <span class="sk-m">[${T.marks} marks]</span></p><p class="muted fr-how">${esc(T.how)}</p></div>`;
  if(!fr.rev){
    area.innerHTML=head+`<div class="fr-boxes ${pair?"pairs":""}">${B.map((b,i)=>`<div class="fr-box ${b.scen?"link":""}"><label for="frb${i}"><b>${esc(b.l)}</b>${b.tip?` <span class="muted">${esc(b.tip)}</span>`:""}</label>
        <div class="fr-ta"><textarea id="frb${i}" data-frb="${i}" rows="${b.min>=10?4:3}" placeholder="${esc(b.s)}">${esc(dr[i]||"")}</textarea>${dr[i]?"":`<button class="fr-st" data-frst="${i}" title="Start with this">+ ${esc(b.s)}</button>`}</div>
        <div class="fr-chk" data-frc="${i}"></div></div>`).join("")}</div>
      <div class="fr-sum box"><span id="frSum"></span><span class="spacer"></span><button class="btn" id="frRev">👀 Compare with a model answer</button></div>`;
    const upd=()=>{ let ok=0, tot=0; B.forEach((b,i)=>{ const c=frChecks(x,i,$(`#frb${i}`).value); tot+=c.length; ok+=c.filter(z=>z.ok).length;
        area.querySelector(`[data-frc="${i}"]`).innerHTML=c.map(z=>`<span class="${z.ok?"ok":""}">${z.ok?"✅":"⬜"} ${esc(z.l)}</span>`).join(""); });
      $("#frSum").innerHTML=`<b>${ok}/${tot}</b> checks ticked${ok===tot?" · looking well structured 👏":""}`; };
    let st; area.querySelectorAll("[data-frb]").forEach(ta=>ta.oninput=()=>{ upd(); clearTimeout(st); st=setTimeout(()=>{ const a=B.map((_,i)=>$(`#frb${i}`).value); if(a.some(v=>v.trim())) S.drafts[x.id]=a; else delete S.drafts[x.id]; save(); },400);
      const s=area.querySelector(`[data-frst="${ta.dataset.frb}"]`); if(s && ta.value) s.remove(); });
    area.querySelectorAll("[data-frst]").forEach(b=>b.onclick=()=>{ const ta=$(`#frb${b.dataset.frst}`); const s0=B[+b.dataset.frst].s; ta.value=(s0.includes(" / ")?s0.split(" strength")[0]:s0.replace(/…$/,""))+" "; ta.focus(); ta.setSelectionRange(ta.value.length,ta.value.length); ta.oninput(); });
    upd();
    $("#frRev").onclick=()=>{ const a=B.map((_,i)=>$(`#frb${i}`).value); if(a.some(v=>v.trim())) S.drafts[x.id]=a; save(); fr.rev=true; fr.got={}; renderFrame(); $("#frameArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
  } else {
    const prev=S.done[x.id];
    area.innerHTML=head+`<p class="muted">Your answer is on the left and a model answer on the right. Tick each part where you made the same kind of point. It doesn't need the same words.</p>
      <div class="fr-cmp">${B.map((b,i)=>`<div class="fr-row"><div class="fr-lab"><b>${esc(b.l)}</b></div>
        <div class="fr-mine">${dr[i]&&dr[i].trim()?esc(dr[i]).replace(/\n/g,"<br>"):'<span class="muted">Nothing written.</span>'}</div>
        <div class="fr-model">${esc(x.m[i])}</div>
        <button class="sk-mb fr-got" aria-pressed="${!!fr.got[i]}" data-frgot="${i}">${fr.got[i]?"✅ Got it":"Got it?"}</button></div>`).join("")}</div>
      <div class="fr-sum box"><span><b id="frGot">${Object.values(fr.got).filter(Boolean).length}/${B.length}</b> parts${prev?` · best before ${prev.m}/${prev.of}`:""}</span><span class="spacer"></span>
        <button class="btn ghost" id="frEdit">✏️ Keep editing</button><button class="btn ghost" id="frPrint">🖨️ Print</button><button class="btn" id="frSave">✅ Save my mark</button></div>`;
    area.querySelectorAll("[data-frgot]").forEach(b=>b.onclick=()=>{ const i=+b.dataset.frgot; fr.got[i]=!fr.got[i]; b.setAttribute("aria-pressed",fr.got[i]); b.textContent=fr.got[i]?"✅ Got it":"Got it?"; $("#frGot").textContent=`${Object.values(fr.got).filter(Boolean).length}/${B.length}`; sfx("tick"); });
    $("#frEdit").onclick=()=>{ fr.rev=false; renderFrame(); };
    $("#frPrint").onclick=()=>frPrint(x);
    $("#frSave").onclick=e=>frClaim(x, e.currentTarget);
  }
  $("#frBack").onclick=()=>{ fr.cur=null; fr.rev=false; renderFrame(); };
}
function frClaim(x, btn){
  const S=frState(), B=frBoxes(x), dr=S.drafts[x.id]||[], got=B.filter((_,i)=>fr.got[i]).length, prev=S.done[x.id];
  const wrote=B.every((b,i)=>frWords(dr[i])>=Math.min(3,b.min));
  const xp=!wrote?0:!prev?4+2*got:prev.d===today()?0:3;
  if(!prev || got>=prev.m) S.done[x.id]={m:got, of:B.length, d:today()};
  delete S.drafts[x.id]; G.st.frames=(G.st.frames||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
  if(xp) addXP(xp, btn, `+${xp} XP`);
  save(); sfx(got===B.length?"lvl":"ok"); track("frame_done", x.ty, got);
  toast(T_ICON(x), got===B.length?"Spot on structure!":"Saved", !wrote?"Fill in every box next time to earn XP.":`${got}/${B.length} parts. ${got<B.length?"Try another question of the same type.":"Try a different type next."}`);
  fr.cur=null; fr.rev=false; renderFrame();
}
function T_ICON(x){ return FR_TYPES[x.ty].icon; }
function frPrint(x){
  const S=frState(), B=frBoxes(x), dr=S.drafts[x.id]||[], T=FR_TYPES[x.ty];
  const el=document.createElement("div"); el.className="fr-print";
  el.innerHTML=`<h2>${T.icon} ${esc(T.name)} <small>${esc((TMAP[x.t]||{name:x.t}).name)}</small></h2>${x.sc?`<p class="fr-psc">${esc(x.sc)}</p>`:""}<p><b>${esc(x.q)}</b> [${T.marks} marks]</p>
    <table><thead><tr><th>Part</th><th>My answer</th><th>Model answer</th><th>✓</th></tr></thead><tbody>${B.map((b,i)=>`<tr><td><b>${esc(b.l)}</b></td><td>${dr[i]&&dr[i].trim()?esc(dr[i]).replace(/\n/g,"<br>"):"&nbsp;<br>&nbsp;<br>&nbsp;"}</td><td>${esc(x.m[i])}</td><td>${fr.got[i]?"✅":"☐"}</td></tr>`).join("")}</tbody></table>`;
  document.body.appendChild(el); document.body.classList.add("printing-fr"); track("frame_print", x.id);
  window.print(); setTimeout(()=>{ document.body.classList.remove("printing-fr"); el.remove(); },500);
}

/* =====================================================================================
   NEW FUN: Study Showdown, Weekly Crossword, Study on Trial, Psych in the News,
   Diagram Jigsaw and The Case Files. All content written for this site.
   ===================================================================================== */
const funMenu = () => { arc.phase="menu"; renderArcade(); arcToTop(); };
const funQuit = (label="Back to the arcade") => `<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">${label}</button></p>`;
const funWireQuit = fn => { const q=$("#arcQuit"); if(q) q.onclick=fn||funMenu; const m=$("#arcMenu"); if(m) m.onclick=funMenu; };
const weekKey = (d=today()) => { const x=new Date(d+"T12:00:00"); x.setDate(x.getDate()-((x.getDay()+6)%7)); return ymd(x); };   // the Monday of this week

/* ---------- 🃏 Study Showdown: pick a stat, beat Squeaks' card ----------
   [study, topic, year, sample (people), ethics /10, real life /10, one-line fact]. Ethics and real-life scores are Squeaks' own ratings. */
const SD_CARDS = [
 ["Bartlett","Memory",1932,20,9,6,"Students retold a Native American folk tale; it got shorter and more 'English' each time."],
 ["Godden and Baddeley","Memory",1975,18,7,5,"Divers recalled more words when they learned and recalled in the same place (land or underwater)."],
 ["Loftus and Pickrell","Memory",1995,24,4,6,"25% came to 'remember' a false story about being lost in a shopping mall."],
 ["Bahrick et al.","Memory",1975,400,9,9,"People recognised old classmates' faces 90% of the time within 15 years of leaving school."],
 ["Bruner and Minturn","Perception",1955,24,9,2,"An ambiguous figure looked like a B after letters, and 13 after numbers."],
 ["McGinnies","Perception",1949,16,4,2,"Students took longer to recognise taboo words, and their skin response rose."],
 ["Gilchrist and Nesberg","Perception",1952,26,5,3,"Hungry participants saw pictures of food as brighter."],
 ["Gibson and Walk","Perception",1960,36,6,4,"Most babies would not crawl over the 'drop' of the visual cliff."],
 ["Hughes","Development",1975,30,8,8,"90% of children aged 3½–5 could hide a doll from two policemen."],
 ["McGarrigle and Donaldson","Development",1974,80,8,7,"62% conserved when naughty teddy messed up the row, but only 16% when an adult did."],
 ["Milgram","Social influence",1963,40,1,3,"65% of men gave what they thought was a 450-volt shock when told to."],
 ["Piliavin","Social influence",1969,4450,3,10,"On a New York subway, a victim with a cane was helped 95% of the time."],
 ["Latané","Social influence",1979,84,9,3,"Students shouted less loudly per person as the group got bigger (social loafing)."],
 ["Yuki","Language, thought & communication",2007,213,9,4,"Japanese students judged emoticons by the eyes, American students by the mouth."],
 ["Penfield","Brain & neuropsychology",1963,1000,5,2,"Stimulating the temporal lobe during surgery brought back vivid memories in about 8% of patients."],
 ["Tulving","Brain & neuropsychology",1989,6,4,2,"PET scans showed episodic memories at the front of the brain and semantic ones at the back."],
 ["Wiles et al.","Psychological problems",2013,469,8,9,"Adding CBT to antidepressants more than doubled the number who got much better."],
 ["Kaij","Psychological problems",1960,348,7,8,"MZ twins had much higher concordance for alcohol abuse (54.2%) than DZ twins (28.3%)."],
];
const SD_STATS = [["year","📅 Year","the newer study wins",2],["n","👥 Sample size","the bigger sample wins",3],["eth","⚖️ Ethics","Squeaks' ethics rating out of 10",4],["real","🌍 Real life","Squeaks' rating for how like real life it is, out of 10",5]];
const sd = {deck:[], cpu:[], i:0, win:0, lose:0, draw:0, pick:null};
function sdStart(){ anPlay("showdown"); clearInterval(arc.timer); arc.phase="sd"; arc.mode="showdown";
  const ok=SD_CARDS.filter(c=>taught(c[1])), all=shuffle(ok.length>=10?ok:SD_CARDS.slice());
  Object.assign(sd,{deck:all.slice(0,8), cpu:shuffle(SD_CARDS.slice()).filter(c=>!all.slice(0,8).includes(c)).concat(shuffle(all)).slice(0,8), i:0, win:0, lose:0, draw:0, pick:null});
  // Squeaks' cards are dealt from the rest of the pack, so you meet studies you haven't got
  sdRender(); arcToTop(); }
function sdCard(c, hide, pick, cls){ const t=TMAP[c[1]]||{c:"#666",name:c[1]};
  return `<div class="sd-card ${cls||""} ${hide?"back":""}" style="--c:${t.c}">${hide?`<div class="sd-backface">🐀<b>?</b></div>`:`
    <div class="sd-head"><b>${esc(c[0])}</b><span>${esc(shortName(c[1]))}</span></div>
    <p class="sd-fact">${esc(c[6])}</p>
    <div class="sd-stats">${SD_STATS.map(([k,l,,ix])=>`<button class="sd-stat ${pick===k?"on":""}" data-sd="${k}" ${pick?"disabled":""}><span>${l}</span><b>${ix===3?c[ix].toLocaleString("en-GB"):c[ix]}${ix>=4?"/10":""}</b></button>`).join("")}</div>`}</div>`; }
function sdRender(){
  if(sd.i>=sd.deck.length) return sdEnd();
  const me=sd.deck[sd.i], cpu=sd.cpu[sd.i];
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🃏 Study Showdown</span><span class="spacer"></span><span>You <b class="big">${sd.win}</b></span><span>Squeaks <b class="big">${sd.lose}</b></span><span class="big">${sd.i+1}/${sd.deck.length}</span></div>
    <p class="arc-note" style="margin:0 0 8px">Pick the stat you think beats Squeaks' hidden card. Newer year, bigger sample, higher ethics or more like real life wins.</p>
    <div class="sd-table">${sdCard(me,false,sd.pick,"mine")}<div class="sd-vs">VS</div>${sdCard(cpu,!sd.pick,sd.pick,"cpu "+(sd.pick?"flip":""))}</div>
    <div id="sdFb" class="gapfb" aria-live="polite"></div>${funQuit("End game")}`;
  document.querySelectorAll(".mine [data-sd]").forEach(b=>b.onclick=()=>sdPick(b.dataset.sd, b));
  funWireQuit(()=>sdEnd(true)); }
function sdPick(k, el){ if(sd.pick) return; sd.pick=k;
  const me=sd.deck[sd.i], cpu=sd.cpu[sd.i], st=SD_STATS.find(s=>s[0]===k), a=me[st[3]], b=cpu[st[3]];
  const res=a>b?1:a<b?-1:0; if(res>0) sd.win++; else if(res<0) sd.lose++; else sd.draw++;
  answer({ok:res>=0, el, mode:"arcade", topic:me[1]}); sdRender();
  const f=v=>st[3]===3?v.toLocaleString("en-GB"):v+(st[3]>=4?"/10":"");
  $("#sdFb").innerHTML=`<b style="color:${res>0?"var(--good)":res<0?"var(--warn)":"inherit"}">${res>0?"🏆 You win the round!":res<0?"🐀 Squeaks wins this one.":"🤝 A draw!"}</b> <span class="muted">${esc(me[0])}: ${f(a)} vs ${esc(cpu[0])}: ${f(b)} (${esc(st[2])}).</span>
    <div class="card-actions" style="margin-top:8px"><button class="btn" id="sdNext">${sd.i+1>=sd.deck.length?"See results":"Next round →"}</button></div>`;
  if(res>0) sfx("ok"); else if(res<0) sfx("no");
  $("#sdNext").onclick=()=>{ sd.i++; sd.pick=null; sdRender(); }; $("#sdNext").focus({preventScroll:true}); }
function sdEnd(quit){ if(arc.phase!=="sd") return; arc.phase="sddone"; track("game_finish",`showdown: ${sd.win}-${sd.lose}`);
  const best=sd.win>(G.st.sdBest||0); if(best) G.st.sdBest=sd.win; const xp=(quit?0:10)+sd.win*3; addXP(xp,false); if(!quit && sd.win>sd.lose) addCoins(5); save();
  $("#arcArea").innerHTML=`<div class="empty">${best&&sd.win?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>🃏 ${sd.win>sd.lose?"You beat Squeaks!":sd.win<sd.lose?"Squeaks wins the showdown":"A draw!"}</h3><p class="score">${sd.win}–${sd.lose}</p><p class="muted">+${xp} XP${!quit&&sd.win>sd.lose?" · +5 Squeaks Bucks":""}</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button></div>`;
  $("#arcAgain").onclick=sdStart; funWireQuit(); }

/* ---------- 🧩 Weekly Crossword: built from the official key terms, a new grid every Monday ---------- */
const cw = {g:null};
function cwWords(){ const seen=new Set();
  return TERMS.filter(x=>BY_ID[x.id] && /^Key term: /.test(BY_ID[x.id].q) && /^[A-Za-z][A-Za-z \-]*[A-Za-z]$/.test(x.term))
    .map(x=>({x, w:x.term.toUpperCase().replace(/[^A-Z]/g,""), en:x.term.split(/[ \-]+/).map(p=>p.length).join(",")}))
    .filter(o=>o.w.length>=4 && o.w.length<=13 && x2(o.en))
    .filter(o=>{ if(seen.has(o.w)) return false; seen.add(o.w); return true; })
    .filter((o,i,a)=>a.filter(z=>taught(BY_ID[z.x.id].t)).length<60 || taught(BY_ID[o.x.id].t));
  function x2(en){ return en.split(",").length<=3; } }
/* Lays the words on a 13 × 13 grid. Each word goes where it crosses the most letters already down; the
   whole thing is tried 40 times and the most tightly woven grid wins. */
function cwBuild(seed){ const N=13, all=cwWords(); let best=null;
  for(let attempt=0; attempt<CW_TRIES; attempt++){ const rng=rngFrom("cw-"+seed+"-"+attempt), G2=Array.from({length:N},()=>Array(N).fill("")), placed=[];
    const inb=(r,c)=>r>=0&&c>=0&&r<N&&c<N, get=(r,c)=>inb(r,c)?G2[r][c]:"";
    const fits=(w,r,c,d)=>{ const dr=d?1:0, dc=d?0:1;
      if(get(r-dr,c-dc) || get(r+dr*w.length,c+dc*w.length)) return -1;
      let cross=0; for(let i=0;i<w.length;i++){ const rr=r+dr*i, cc=c+dc*i; if(!inb(rr,cc)) return -1; const v=G2[rr][cc];
        if(v){ if(v!==w[i]) return -1; if(placed.some(p=>p.d===d && (d? p.c===cc && rr>=p.r && rr<p.r+p.w.length : p.r===rr && cc>=p.c && cc<p.c+p.w.length))) return -1; cross++; }
        else if(get(rr+dc,cc+dr) || get(rr-dc,cc-dr)) return -1; }
      return cross<w.length ? cross : -1; };
    const put=(o,r,c,d)=>{ for(let i=0;i<o.w.length;i++) G2[r+(d?i:0)][c+(d?0:i)]=o.w[i]; placed.push({x:o.x, w:o.w, en:o.en, r, c, d}); };
    const words=shuffleR(all, rng), first=words.find(o=>o.w.length>=8 && o.w.length<=N) || words[0];
    put(first, Math.floor(N/2), Math.floor((N-first.w.length)/2), 0);
    for(let pass=0; pass<2; pass++) for(const o of words){ if(placed.length>=24) break; if(placed.some(p=>p.w===o.w)) continue;
      let top=null; for(const p of placed) for(let i=0;i<p.w.length;i++) for(let j=0;j<o.w.length;j++) if(p.w[i]===o.w[j]){
        const d=p.d?0:1, r=p.r+(p.d?i:0)-(d?j:0), c=p.c+(p.d?0:i)-(d?0:j), k=fits(o.w,r,c,d);
        if(k>0 && (!top || k>top.k || (k===top.k && rng()<.5))) top={r,c,d,k}; }
      if(top && (pass===1 || top.k>1 || o.w.length<=8)) put(o, top.r, top.c, top.d); }
    let cross=0, cells=0; G2.forEach((row,r)=>row.forEach((v,c)=>{ if(!v) return; cells++; if((get(r,c-1)||get(r,c+1)) && (get(r-1,c)||get(r+1,c))) cross++; }));
    const score=placed.length*10 + cross*4 + cells;
    if(!best || score>best.score) best={score, G2, placed}; }
  const {G2, placed}=best;
  let r0=N,c0=N,r1=0,c1=0; placed.forEach(p=>{ r0=Math.min(r0,p.r); c0=Math.min(c0,p.c); r1=Math.max(r1,p.r+(p.d?p.w.length-1:0)); c1=Math.max(c1,p.c+(p.d?0:p.w.length-1)); });
  placed.forEach(p=>{ p.r-=r0; p.c-=c0; });
  const rows=r1-r0+1, cols=c1-c0+1, num={}; let n=0;
  placed.slice().sort((a,b)=>a.r-b.r||a.c-b.c).forEach(p=>{ const k=p.r+","+p.c; if(!num[k]) num[k]=++n; p.n=num[k]; });
  const sol=Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>G2[r+r0][c+c0]));
  // 🔎 the mystery word: circle squares whose letters can be unscrambled into one more key term
  const hr=rngFrom("cwh-"+seed), cells=[]; sol.forEach((row,r)=>row.forEach((v,c)=>{ if(v) cells.push([r,c,v]); }));
  let hidden=null;
  for(const o of shuffleR(all.filter(o=>!/,/.test(o.en) && o.w.length>=5 && o.w.length<=7 && !placed.some(p=>p.w===o.w)), hr)){
    const used=new Set(), pick=[]; for(const ch of o.w){ const opts=shuffleR(cells.filter(([r,c,v])=>v===ch && !used.has(r+","+c)), hr); if(!opts.length) break; used.add(opts[0][0]+","+opts[0][1]); pick.push(opts[0][0]+","+opts[0][1]); }
    if(pick.length===o.w.length){ hidden={w:o.w, x:o.x, en:o.en, cells:pick}; break; } }
  return {rows, cols, sol, words:placed, num, hidden}; }
var CW_TRIES=40;
const cwClue = p => { let d=p.x.def.replace(/\.$/,""); p.x.term.split(/[ \-]+/).filter(w=>w.length>3).forEach(w=>{ d=d.replace(new RegExp("\\b"+w.replace(/[^a-z]/gi,"")+"(s|es)?\\b","gi"),"_____"); }); return d; };
function cwState(){ const wk=weekKey()+"/2"; G.cw=G.cw&&G.cw.wk===wk?G.cw:{wk, f:{}, done:false, hints:0}; return G.cw; }
function cwStart(){ anPlay("crossword"); clearInterval(arc.timer); arc.phase="cw"; arc.mode="crossword"; cw.g=cwBuild(weekKey()); cw.dir=0; cw.cur=null; cwRender(); arcToTop(); }
function cwRender(){ const g=cw.g, S=cwState(), cell=Math.max(22,Math.min(36,Math.floor((Math.min(window.innerWidth,760)-60)/g.cols)));
  const clue=d=>g.words.filter(p=>p.d===d).sort((a,b)=>a.n-b.n).map(p=>`<li data-cwc="${p.r},${p.c},${p.d}" class="${cwSolved(p)?"ok":""}"><b>${p.n}</b> ${esc(cwClue(p))} <span class="muted">(${p.en})</span></li>`).join("");
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🧩 Weekly Crossword</span><span class="spacer"></span><span class="pill">${S.done?"✅ Solved":"Week of "+esc(niceDate(S.wk.slice(0,10)))}</span></div>
    <p class="arc-note" style="margin:0 0 8px">Every answer is an official key term. Tap a square and type. A new crossword every Monday${S.done?"":"; finish it for 30 Squeaks Bucks"}.</p>
    <div class="cw-wrap"><div class="cw-grid" style="--n:${g.cols};--cs:${cell}px">${g.sol.map((row,r)=>row.map((v,c)=>v?`<label class="cw-cell ${g.hidden&&g.hidden.cells.includes(r+","+c)?"shade":""}"><input data-cw="${r},${c}" maxlength="1" autocomplete="off" autocapitalize="characters" aria-label="Row ${r+1}, column ${c+1}" value="${esc(S.f[r+","+c]||"")}" ${S.done?"disabled":""}>${g.num[r+","+c]?`<i>${g.num[r+","+c]}</i>`:""}</label>`:`<span class="cw-x"></span>`).join("")).join("")}</div>
      <div class="cw-clues"><h4>Across</h4><ol>${clue(0)}</ol><h4>Down</h4><ol>${clue(1)}</ol></div></div>
    ${g.hidden?`<div class="cw-mystery ${S.hw?"ok":""}"><b>🔎 Mystery word</b> The ${g.hidden.w.length} circled squares unscramble to one more key term: <i>${esc(cwClue({x:g.hidden.x}))}</i> <span class="muted">(${g.hidden.en})</span>
      ${S.hw?`<p class="cw-ok">✅ ${esc(g.hidden.x.term)}</p>`:`<div class="cw-hw"><input id="cwHw" maxlength="14" autocomplete="off" aria-label="Mystery word" placeholder="Type it here"><button class="btn ghost" id="cwHwGo">Check</button></div><div id="cwHwFb" class="muted"></div>`}</div>`:""}
    ${S.done?`<div class="who-end"><p class="score" style="font-size:28px">✅ Crossword solved!</p><p class="muted">Come back on Monday for a new one.</p><button class="btn" id="arcMenu">Arcade menu</button></div>`
      :`<div class="card-actions"><button class="btn ghost" id="cwCheck">✔️ Check</button><button class="btn ghost" id="cwHint">💡 Reveal a letter</button><button class="btn ghost" id="cwGive">🏳️ Show the answers</button></div><div id="cwFb" class="gapfb" aria-live="polite"></div>`}
    ${funQuit()}`;
  document.querySelectorAll("[data-cw]").forEach(inp=>{
    inp.onfocus=()=>{ const [r,c]=inp.dataset.cw.split(",").map(Number); if(cw.cur && cw.cur[0]===r && cw.cur[1]===c) {} else { cw.cur=[r,c]; const a=cwHas(r,c,0), d=cwHas(r,c,1); if(!(cw.dir?d:a)) cw.dir=a?0:1; } cwHi(); };
    inp.onclick=()=>{ const [r,c]=inp.dataset.cw.split(",").map(Number); if(cwHas(r,c,0)&&cwHas(r,c,1)&&cw.cur&&cw.cur[0]===r&&cw.cur[1]===c){ cw.dir=1-cw.dir; cwHi(); } };
    inp.oninput=()=>{ const v=(inp.value||"").replace(/[^a-z]/gi,"").slice(-1).toUpperCase(); inp.value=v; S.f[inp.dataset.cw]=v; inp.classList.remove("bad"); save(); if(v) cwMove(1); cwDone(); };
    inp.onkeydown=e=>{ if(e.key==="Backspace" && !inp.value){ cwMove(-1); e.preventDefault(); } else if(/^Arrow/.test(e.key)){ const [r,c]=cw.cur||[0,0], m={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key]; cw.dir=m[0]?1:0; cwFocus(r+m[0],c+m[1]); e.preventDefault(); } };
  });
  document.querySelectorAll("[data-cwc]").forEach(li=>li.onclick=()=>{ const [r,c,d]=li.dataset.cwc.split(",").map(Number); cw.dir=d; cwFocus(r,c); });
  const hw=$("#cwHwGo"); if(hw) hw.onclick=()=>{ const v=($("#cwHw").value||"").toUpperCase().replace(/[^A-Z]/g,"");
    if(v===g.hidden.w){ S.hw=1; addCoins(10); addXP(15,false); sfx("badge"); save(); cwRender(); toast("🔎","Mystery word solved! +10 Squeaks Bucks",g.hidden.x.term); }
    else { $("#cwHwFb").textContent=v?"Not quite. Use only the circled letters.":"Type the word first."; sfx("no"); } };
  if($("#cwHw")) $("#cwHw").onkeydown=e=>{ if(e.key==="Enter") hw.click(); };
  const ck=$("#cwCheck"); if(ck) ck.onclick=()=>{ let bad=0; document.querySelectorAll("[data-cw]").forEach(i=>{ const [r,c]=i.dataset.cw.split(",").map(Number); if(i.value && i.value!==g.sol[r][c]){ i.classList.add("bad"); bad++; } }); $("#cwFb").innerHTML=bad?`<span style="color:var(--warn)">${bad} letter${bad===1?" is":"s are"} wrong (in red).</span>`:`<span style="color:var(--good)">No wrong letters so far ✓</span>`; };
  const hn=$("#cwHint"); if(hn) hn.onclick=()=>{ const empty=[...document.querySelectorAll("[data-cw]")].filter(i=>{ const [r,c]=i.dataset.cw.split(",").map(Number); return i.value!==g.sol[r][c]; });
    const pick=(cw.cur && empty.find(i=>i.dataset.cw===cw.cur.join(",")))||empty[0]; if(!pick) return; const [r,c]=pick.dataset.cw.split(",").map(Number); pick.value=g.sol[r][c]; S.f[pick.dataset.cw]=g.sol[r][c]; S.hints++; pick.classList.add("hinted"); save(); cwDone(); };
  const gv=$("#cwGive"); if(gv) gv.onclick=()=>{ g.sol.forEach((row,r)=>row.forEach((v,c)=>{ if(v) S.f[r+","+c]=v; })); S.done=true; S.gave=true; save(); arc.phase="cwdone"; cwRender(); };
  funWireQuit(); }
function cwHas(r,c,d){ return cw.g.words.some(p=>p.d===d && (d? p.c===c && r>=p.r && r<p.r+p.w.length : p.r===r && c>=p.c && c<p.c+p.w.length)); }
function cwFocus(r,c){ const i=document.querySelector(`[data-cw="${r},${c}"]`); if(i){ cw.cur=[r,c]; i.focus(); i.select&&i.select(); cwHi(); } }
function cwMove(s){ if(!cw.cur) return; const [r,c]=cw.cur; cwFocus(r+(cw.dir?s:0), c+(cw.dir?0:s)); }
function cwHi(){ document.querySelectorAll(".cw-cell.hi").forEach(x=>x.classList.remove("hi")); if(!cw.cur) return; const [r,c]=cw.cur;
  const p=cw.g.words.find(p=>p.d===cw.dir && (cw.dir? p.c===c && r>=p.r && r<p.r+p.w.length : p.r===r && c>=p.c && c<p.c+p.w.length)); if(!p) return;
  for(let i=0;i<p.w.length;i++){ const x=document.querySelector(`[data-cw="${p.r+(p.d?i:0)},${p.c+(p.d?0:i)}"]`); if(x) x.parentNode.classList.add("hi"); }
  document.querySelectorAll("[data-cwc]").forEach(li=>li.classList.toggle("on", li.dataset.cwc===`${p.r},${p.c},${p.d}`)); }
function cwSolved(p){ const S=cwState(); for(let i=0;i<p.w.length;i++) if((S.f[(p.r+(p.d?i:0))+","+(p.c+(p.d?0:i))]||"")!==p.w[i]) return false; return true; }
function cwDone(){ const S=cwState(); document.querySelectorAll("[data-cwc]").forEach(li=>{ const [r,c,d]=li.dataset.cwc.split(",").map(Number); li.classList.toggle("ok", cwSolved(cw.g.words.find(p=>p.r===r&&p.c===c&&p.d===d))); });
  if(S.done || !cw.g.words.every(cwSolved)) return; S.done=true; arc.phase="cwdone"; addCoins(30); addXP(40,false); G.st.cwDone=(G.st.cwDone||0)+1; save(); sfx("lvl"); track("game_finish","crossword solved"); cwRender(); toast("🧩","Crossword solved! +30 Squeaks Bucks","A new one appears every Monday.",true); }

/* ---------- ⚖️ Study on Trial: argue for (strengths) or against (weaknesses) a study ---------- */
const TR_KEYS=["Milgram","Asch","Piliavin","Latané","Bartlett","Godden","Loftus","McGeoch","Bruner","McGinnies","Gilchrist","Hudson","Hughes","McGarrigle","Piaget","Dweck","Willingham","von Frisch","Yuki","Penfield","Tulving","Gibson"];
const TR_NAME={Godden:"Godden and Baddeley",Loftus:"Loftus and Pickrell",McGeoch:"McGeoch and McDonald",Bruner:"Bruner and Minturn",Gilchrist:"Gilchrist and Nesberg",McGarrigle:"McGarrigle and Donaldson",Gibson:"Gibson's direct theory",Piaget:"Piaget's theory",Dweck:"Dweck's mindset theory",Willingham:"Willingham's ideas",Latané:"Latané's research"};
let TR_CASES=null;
function trCases(){ if(TR_CASES) return TR_CASES; TR_CASES=[];
  for(const k of TR_KEYS){ const has=c=>c.id<5000 && c.q.includes(k);
    const S=DATA.filter(c=>has(c)&&/^Give (a|one) strength/i.test(c.q)), W=DATA.filter(c=>has(c)&&/^(Give (a|an|one) (weakness|ethical issue)|Why (might|is|does) .*(lack|not|biased|problem|criticis|unreliable|reductionist|too rigid|ethnocentric))/i.test(c.q)),
      D=DATA.filter(c=>has(c)&&/^(Describe|What did|What was the aim)/i.test(c.q));
    if(S.length && W.length && D.length) TR_CASES.push({k, name:TR_NAME[k]||k, t:(S[0]||W[0]).t, S:S.map(c=>c.a), W:W.map(c=>c.a), D:D.map(c=>c.a)}); }
  return TR_CASES; }
const tr={list:[], i:0, side:0, ev:[], sel:new Set(), done:false, score:0, max:0, won:0};
function trStart(){ anPlay("trial"); clearInterval(arc.timer); arc.phase="trial"; arc.mode="trial";
  const ok=trCases().filter(c=>taught(c.t)); Object.assign(tr,{list:shuffle(ok.length>=3?ok:trCases()).slice(0,5), i:0, score:0, max:0, won:0}); trNew(); arcToTop(); }
function trNew(){ const c=tr.list[tr.i]; tr.side=c.S.length>c.W.length?0:c.W.length>c.S.length?1:Math.random()<.5?0:1;
  const mine=shuffle(tr.side?c.W:c.S).slice(0,3), theirs=shuffle(tr.side?c.S:c.W).slice(0,2), desc=shuffle(c.D).slice(0,1);
  tr.ev=shuffle([...mine.map(a=>({a,k:"mine"})), ...theirs.map(a=>({a,k:"theirs"})), ...desc.map(a=>({a,k:"desc"}))]); tr.sel=new Set(); tr.done=false; trRender(); }
function trRender(){ const c=tr.list[tr.i], t=TMAP[c.t]||{c:"#666",name:c.t}, side=tr.side?"the prosecution":"the defence";
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">⚖️ Study on Trial</span><span class="spacer"></span><span>Points</span><span class="big">${tr.score}</span><span class="big">${tr.i+1}/${tr.list.length}</span></div>
    <div class="quiz-q tr-court" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">Judge Squeaks presiding</span></div>
      <div class="tr-dock"><span class="tr-gavel ${tr.done?"bang":""}">🔨</span><div><div class="q">The court will now hear the case of <b>${esc(c.name)}</b>.</div>
      <p class="tr-brief">You are <b class="${tr.side?"tr-pros":"tr-def"}">${tr.side?"⚔️ for the prosecution":"🛡️ for the defence"}</b>. Pick every piece of evidence that ${tr.side?"<b>attacks</b> the study (weaknesses)":"<b>supports</b> the study (strengths)"}. Watch out: evidence that just <i>describes</i> the study doesn't count, and evidence for the other side will be used against you!</p></div></div>
      <div class="tr-ev">${tr.ev.map((e,j)=>{ const on=tr.sel.has(j), res=tr.done?(e.k==="mine"?(on?"ok":"missed"):(on?"bad":"fine")):""; return `<button class="tr-card ${on?"on":""} ${res}" data-tr="${j}" aria-pressed="${on}" ${tr.done?"disabled":""}><span class="tr-tag">${tr.done?(e.k==="mine"?(tr.side?"Weakness":"Strength"):e.k==="theirs"?(tr.side?"Strength":"Weakness"):"Just describes"):"Exhibit "+"ABCDEF"[j]}</span>${esc(e.a)}</button>`; }).join("")}</div>
      <div id="trFb" class="gapfb" aria-live="polite"></div>
      ${tr.done?"":`<div class="card-actions"><button class="btn" id="trRest">🔨 I rest my case</button></div>`}</div>${funQuit("End game")}`;
  document.querySelectorAll("[data-tr]").forEach(b=>b.onclick=()=>{ const j=+b.dataset.tr; tr.sel.has(j)?tr.sel.delete(j):tr.sel.add(j); sfx("tick"); trRender(); });
  const r=$("#trRest"); if(r) r.onclick=trRest; funWireQuit(()=>trEnd(true)); }
function trRest(){ if(tr.done) return; tr.done=true; const c=tr.list[tr.i];
  const right=tr.ev.filter((e,j)=>e.k==="mine"&&tr.sel.has(j)).length, wrong=tr.ev.filter((e,j)=>e.k!=="mine"&&tr.sel.has(j)).length, need=tr.ev.filter(e=>e.k==="mine").length;
  const pts=Math.max(0,right-wrong), win=right===need&&!wrong; tr.score+=pts; tr.max+=need; if(win) tr.won++;
  answer({ok:win, el:$("#trRest"), mode:"arcade", topic:"Exam skills"}); sfx(win?"badge":pts?"ok":"no"); trRender();
  $("#trFb").innerHTML=`<p class="tr-verdict ${win?"won":""}">${win?`🔨 <b>Case won!</b> The jury agrees with ${tr.side?"the prosecution":"the defence"}.`:pts?`🔨 <b>Hung jury.</b> Some good evidence, but ${wrong?"you handed the other side some ammunition":"you missed some"}.`:`🔨 <b>Case lost!</b>`} <span class="muted">${right}/${need} right${wrong?`, ${wrong} for the wrong side`:""}: +${pts}</span></p>
    <p class="muted" style="margin:6px 0 0">Remember: in the exam, a description of a study (AO1) never counts as evaluation (AO3).</p>
    <div class="card-actions" style="margin-top:8px"><button class="btn" id="trNext">${tr.i+1>=tr.list.length?"See results":"Next case →"}</button></div>`;
  $("#trNext").onclick=()=>{ tr.i++; if(tr.i>=tr.list.length) trEnd(); else trNew(); }; $("#trNext").focus({preventScroll:true}); }
function trEnd(quit){ if(arc.phase!=="trial") return; arc.phase="trialdone"; track("game_finish",`trial: ${tr.score}/${tr.max}`);
  const best=tr.score>(G.st.trialBest||0); if(best) G.st.trialBest=tr.score; const xp=((quit?0:10)+tr.score*3)*2; addXP(xp,false); save();
  $("#arcArea").innerHTML=`<div class="empty">${best&&tr.score?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>⚖️ Court is adjourned</h3><p class="score">${tr.won}/${tr.list.length} cases won</p><p class="muted">${tr.score} points · +${xp} XP (evaluation practice earns double)</p>
    <button class="btn" id="arcAgain">More cases</button> <button class="btn ghost" id="arcMenu">Arcade menu</button></div>`;
  $("#arcAgain").onclick=trStart; funWireQuit(); }

/* ---------- 🗞️ Psych in the News: a daily front page. Which concept explains each story? ----------
   [topic, headline, standfirst, answer, [3 wrong], why]. All made up for this site. */
const NEWS = [
 ["Memory","DIVER FORGETS SHOPPING LIST ON DRY LAND","Scuba fan remembers every item the moment he's back in the sea","Context-dependent recall",["Retroactive interference","The primacy effect","Maintenance rehearsal"],"He learned the list underwater, so being back in the same context gives him the cues to recall it."],
 ["Memory","WOMAN WRITES OLD ADDRESS ON EVERY FORM","Three months after moving, the old postcode keeps popping out","Proactive interference",["Retroactive interference","Chunking","Context-dependent recall"],"Old learning (the old address) is getting in the way of new learning: proactive interference."],
 ["Memory","QUIZ CHAMP REMEMBERS ONLY FIRST AND LAST ROUNDS","'The middle is a total blur,' says the winner","The serial position effect",["Reconstructive memory","Proactive interference","Context-dependent recall"],"The first items reach LTM through rehearsal (primacy) and the last are still in STM (recency)."],
 ["Memory","'IT WAS DEFINITELY A BOAT,' SAYS STORYTELLER","Folk tale changes a little every time it is passed on","Reconstructive memory",["Context-dependent recall","Proactive interference","The recency effect"],"Each retelling fills gaps with familiar details from our schemas, just as Bartlett found."],
 ["Memory","PHONE NUMBER SPLIT INTO THREE, NEVER FORGOTTEN","Pupil swears by grouping the digits","Chunking",["Retroactive interference","Semantic encoding","The recency effect"],"Grouping digits into chunks lets more information fit into STM's limited capacity."],
 ["Perception","HUNGRY SHOPPERS 'SEE' MORE FOOD ADVERTS","Survey finds people walk past the same adverts after lunch","Motivation affecting perceptual set",["Size constancy","Linear perspective","Retinal disparity"],"Being hungry makes us more likely to notice food: motivation shapes perceptual set (Gilchrist and Nesberg)."],
 ["Perception","ROAD 'SHRINKS' INTO THE DISTANCE, SAY TOURISTS","But nobody thinks it really gets narrower","Linear perspective",["Height in plane","Motion parallax","Occlusion"],"Parallel lines seem to meet in the distance: a monocular depth cue."],
 ["Perception","FRIEND 'DID NOT SHRINK' WHILE WALKING AWAY","Scientists confirm she was the same size all along","Size constancy",["Linear perspective","Ambiguity","Fiction"],"The image on the retina gets smaller, but we know her real size, so we don't see her shrink."],
 ["Perception","VASE OR TWO FACES? NEW LOGO SPLITS SCHOOL","Pupils argue over what the picture shows","Ambiguity",["Fiction","Size constancy","Misinterpreted depth cues"],"The same image can be seen in two ways, so the brain flips between them."],
 ["Perception","'B' OR '13'? SIGN CONFUSES DRIVERS","Drivers who had just passed a row of numbers read it as 13","Expectation affecting perceptual set",["Motivation","Emotion","Culture"],"What we've just seen sets up what we expect, as in Bruner and Minturn's study."],
 ["Development","TODDLER CALLS EVERY ANIMAL 'DOGGY'","Even the cat. And a cow.","Assimilation",["Accommodation","Conservation","Object permanence"],"New animals are fitted into the existing 'dog' schema: assimilation."],
 ["Development","BABY LOSES INTEREST WHEN TOY GOES UNDER BLANKET","Parents: 'It's like the toy stopped existing'","No object permanence yet",["Egocentrism","Conservation","Symbolic thinking"],"Before about 8 months, babies don't understand that objects still exist when they're out of sight."],
 ["Development","FIVE-YEAR-OLD SAYS TALL GLASS HAS 'MORE JUICE'","Same amount was poured from a short, wide glass","Not yet able to conserve",["Object permanence","Hypothetical thinking","Accommodation"],"Pre-operational children judge by how things look, so they can't yet conserve."],
 ["Development","'I'M JUST NOT A MATHS PERSON,' SAYS PUPIL","Teacher vows to change her mind","A fixed mindset",["A growth mindset","High self-efficacy","Discovery learning"],"Believing your ability can't change is a fixed mindset (Dweck)."],
 ["Development","PUPILS LEARN ABOUT FLOATING BY... FLOATING THINGS","Science lesson swaps the textbook for a water tray","Discovery learning",["Readiness","Learning styles","Retrieval practice"],"Children finding things out for themselves is Piaget's discovery learning."],
 ["Social influence","CROWD WALKS PAST MAN WHO FELL","Dozens saw him; nobody stopped","Diffusion of responsibility",["Deindividuation","Social loafing","Obedience"],"The more people there are, the less responsible each one feels to help."],
 ["Social influence","MATCHING MASKS, MATCHING MISCHIEF","Fans in identical costumes cause chaos at match","Deindividuation",["Conformity","Pluralistic ignorance","Social loafing"],"Being anonymous in a group lowers personal responsibility, so antisocial behaviour rises."],
 ["Social influence","GROUP PROJECT: ONE PERSON DOES ALL THE WORK","The other four 'were definitely helping'","Social loafing",["Diffusion of responsibility","Obedience","Informational social influence"],"People put in less effort in a group when their own effort can't be identified."],
 ["Social influence","SHOPPERS OBEY 'GUARD' IN FANCY DRESS","The uniform alone did the trick","A uniform making authority look legitimate",["Social loafing","Proximity to the victim","Locus of control"],"A uniform is a symbol of authority, so obedience goes up."],
 ["Social influence","NEW GIRL FOLLOWS CROWD TO WRONG CLASSROOM","'I assumed they knew where they were going'","Informational social influence",["Normative social influence","Deindividuation","Obedience"],"She conformed because she thought the group had the right answer."],
 ["Language, thought & communication","BEES GIVE DIRECTIONS WITH A DANCE","Figure-of-eight wiggle points the way to flowers","Animal communication about food",["Territory","Reproduction","Displacement"],"The waggle dance tells other bees where food is (von Frisch)."],
 ["Language, thought & communication","VISITOR STANDS 'TOO CLOSE' IN QUEUE","Locals edge away from friendly holidaymaker","Cultural differences in personal space",["Postural echo","Open posture","Eye contact regulating conversation"],"People from contact cultures stand closer than people from non-contact cultures."],
 ["Language, thought & communication","INTERVIEWER COPIES CANDIDATE'S POSE","'We just clicked,' says the new employee","Postural echo",["Closed posture","Paralinguistics","Displacement"],"Mirroring someone's body position shows liking and builds rapport."],
 ["Language, thought & communication","SPEAKER LOOKS AWAY, THEN BACK: 'YOUR TURN'","The silent signal that keeps a chat flowing","Eye contact regulating conversation",["Signalling attraction","Expressing emotion","Personal space"],"Looking back at the listener signals it's their turn to speak (Kendon)."],
 ["Language, thought & communication","SEPARATE WORD FOR LIGHT BLUE 'SHARPENS EYES'","Speakers spot shades of blue faster","The weak version of the Sapir-Whorf hypothesis",["Piaget's theory of language","The strong version of Sapir-Whorf","Elaborated code"],"Having the words makes some thinking easier, without completely limiting it."],
 ["Brain & neuropsychology","HEARTS RACE IN SPORTS HALL BEFORE EXAM","Dry mouths and sweaty palms all round","Fight or flight (sympathetic nervous system)",["The parasympathetic nervous system","The somatic nervous system","Localisation of function"],"The sympathetic nervous system and adrenaline prepare the body for a threat."],
 ["Brain & neuropsychology","HAND OFF HOT OVEN 'BEFORE IT HURT'","Cook amazed by own reaction speed","A reflex arc",["The James-Lange theory","The interpretive cortex","Neuronal growth"],"Reflexes go through the spinal cord without waiting for the brain."],
 ["Brain & neuropsychology","AFTER STROKE, MAN UNDERSTANDS BUT CAN'T SPEAK","'The words are stuck,' says his wife","Damage to Broca's area",["Damage to Wernicke's area","Damage to the occipital lobe","Damage to the cerebellum"],"Broca's area in the left frontal lobe is needed to produce speech."],
 ["Brain & neuropsychology","GUITARIST'S PRACTICE 'REWIRES BRAIN'","Daily practice makes chords automatic","Hebb's theory of learning",["Localisation of function","Fight or flight","The James-Lange theory"],"Repeated practice strengthens the connections between neurons (cell assemblies)."],
 ["Brain & neuropsychology","'I'M SCARED BECAUSE MY HEART IS POUNDING'","Woman explains her fear of spiders","The James-Lange theory",["Hebb's theory","Localisation of function","Neuronal growth"],"The arousal comes first, then we interpret it as an emotion."],
 ["Psychological problems","TEEN STARTS VAPING 'BECAUSE ALL MY FRIENDS DO'","Head teacher warns of copycat habits","Peer influence",["Genetic vulnerability","Aversion therapy","Tolerance"],"We copy what seems normal in our friendship group (social learning and social norms)."],
 ["Psychological problems","DRINKER NEEDS 'MORE AND MORE' TO FEEL ANYTHING","Doctor explains why the same amount stopped working","Tolerance",["Withdrawal","Peer influence","Behavioural activation"],"Needing more of a substance to get the same effect is tolerance."],
 ["Psychological problems","'I FAILED ONE TEST, SO I'M USELESS AT EVERYTHING'","Student's thinking tackled in therapy","A negative attributional style",["High self-efficacy","Behavioural activation","Tolerance"],"Internal, stable and global explanations of failure are linked to depression."],
 ["Psychological problems","THERAPIST PRESCRIBES... A WALK WITH A FRIEND","Planned daily activities help to lift mood","Behavioural activation",["Aversion therapy","Disputing","SSRIs"],"Planning pleasant activities each day is a CBT technique called behavioural activation."],
 ["Psychological problems","IDENTICAL TWINS MORE ALIKE IN DRINKING HABITS","Researchers point to genes","Genetic vulnerability (twin concordance)",["Peer influence","Tolerance","Behavioural activation"],"Higher concordance in MZ than DZ twins suggests a genetic part, as Kaij found."],
 ["RM","GYM SURVEY FINDS 'EVERYONE EXERCISES DAILY'","Only people at the gym were asked","A biased opportunity sample",["A random sample","A stratified sample","Inter-observer reliability"],"Asking only people at the gym is an opportunity sample that doesn't represent everyone."],
 ["RM","PUPILS DO BETTER ON A TEST THEY'D ALREADY SEEN","Researcher used the same students twice","Order effects (practice)",["Participant variables","Observer bias","Social desirability bias"],"In repeated measures, doing a task twice can improve scores through practice."],
 ["RM","OBSERVERS DISAGREE ABOUT 'AGGRESSIVE' PLAY","Playground study called into question","Low inter-observer reliability",["High ecological validity","A matched pairs design","A natural experiment"],"If observers don't agree on what they recorded, the data aren't reliable."],
 ["RM","ICE-CREAM SALES AND SUNBURN RISE TOGETHER","But ice cream doesn't cause sunburn","Correlation doesn't show causation",["Independent groups design","The mode","A pilot study"],"Both rise with hot weather: a correlation can't show cause and effect."],
 ["RM","RESEARCHER REVEALS TRUE AIM AFTER STUDY","Everyone leaves happy and fully informed","Debriefing",["Informed consent","Confidentiality","Right to withdraw"],"Explaining the real aim at the end and checking people are OK is a debrief."],
];
const nw={items:[], i:0, score:0, locked:false};
function nwToday(){ const rng=rngFrom("news-"+today()), ok=NEWS.filter(n=>taught(n[0])); return shuffleR(ok.length>=5?ok:NEWS,rng).slice(0,5).map(n=>{ const opts=shuffleR([n[3],...n[4]],rng); return {n, opts, correct:opts.indexOf(n[3])}; }); }
function nwStart(){ anPlay("news"); clearInterval(arc.timer); arc.phase="news"; arc.mode="news"; Object.assign(nw,{items:nwToday(), i:0, score:0, locked:false}); nwRender(); arcToTop(); }
function nwRender(){ if(nw.i>=nw.items.length) return nwEnd(); const it=nw.items[nw.i], n=it.n, t=TMAP[n[0]]||{c:"#333",name:n[0]}, d=new Date(today()+"T12:00:00");
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🗞️ Psych in the News</span><span class="spacer"></span><span>Points</span><span class="big">${nw.score}</span><span class="big">${nw.i+1}/${nw.items.length}</span></div>
    <article class="nw-paper"><header class="nw-mast"><span>No. ${dayNum(today())%1000}</span><b>The Daily Squeak</b><span>${d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</span></header>
      <div class="nw-kick">${esc(t.name.toUpperCase())}</div><h2 class="nw-head">${esc(n[1])}</h2><p class="nw-stand">${esc(n[2])}</p>
      <div class="nw-photo" aria-hidden="true">${["📸","🗞️","📰","🔍","🎥"][nw.i%5]}</div>
      <p class="nw-ask">Squeaks, our science editor, needs the psychology. Which concept explains this story?</p>
      <div class="opts">${it.opts.map((o,i)=>`<button class="opt" data-nw="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div id="nwFb" class="gapfb" aria-live="polite"></div></article>${funQuit("End game")}`;
  document.querySelectorAll("[data-nw]").forEach(b=>b.onclick=()=>nwPick(+b.dataset.nw,b)); funWireQuit(()=>nwEnd(true)); }
function nwPick(i, el){ if(nw.locked) return; nw.locked=true; const it=nw.items[nw.i], ok=i===it.correct; if(ok) nw.score++;
  document.querySelectorAll("[data-nw]").forEach((b,j)=>{ b.disabled=true; b.classList.add(j===it.correct?"right":j===i?"wrong":"dim"); });
  answer({ok, el, mode:"arcade", topic:it.n[0]});
  $("#nwFb").innerHTML=`${ok?`<b style="color:var(--good)">✓ Hold the front page!</b>`:`<b style="color:var(--warn)">Correction:</b> it's <b>${esc(it.n[3])}</b>.`} <span class="muted">${esc(it.n[5])}</span><div class="card-actions" style="margin-top:8px"><button class="btn" id="nwNext">${nw.i+1>=nw.items.length?"See results":"Next story →"}</button></div>`;
  $("#nwNext").onclick=()=>{ nw.locked=false; nw.i++; nwRender(); }; $("#nwNext").focus({preventScroll:true}); }
function nwEnd(quit){ if(arc.phase!=="news") return; arc.phase="newsdone"; G.news=G.news||{}; const first=!quit && !G.news[today()]; if(!quit) G.news[today()]=Math.max(G.news[today()]||0, nw.score);
  for(const k of Object.keys(G.news)) if(k<plusDays(today(),-30)) delete G.news[k];
  const xp=(quit?0:10)+nw.score*3; addXP(xp,false); if(first) addCoins(10); track("game_finish",`news: ${nw.score}/5`); save();
  $("#arcArea").innerHTML=`<div class="empty"><h3>🗞️ That's today's paper</h3><p class="score">${nw.score}/${nw.items.length}</p><p class="muted">+${xp} XP${first?" · +10 Squeaks Bucks (first read today)":""} · a new front page every day</p>
    <button class="btn" id="arcAgain">Read it again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button></div>`;
  $("#arcAgain").onclick=nwStart; funWireQuit(); }

/* ---------- 🧩 Diagram Jigsaw: right answers turn the pieces over, then label the picture ---------- */
const JG_TILES=9;
const jg={x:null, flipped:[], pool:[], cur:null, asked:0, right:0, stage:"q", li:0, lopts:null, lscore:0, locked:false};
function jgStart(){ anPlay("jigsaw"); clearInterval(arc.timer); arc.phase="jig"; arc.mode="jigsaw";
  const ds=DIAGRAMS.filter(d=>taught(d.t)), x=shuffle(ds.length?ds:DIAGRAMS.slice())[0];
  const pool=shuffle(DATA.filter(d=>d.t===x.t && d.id<5000 && !heldItem(d.t,d.q+" "+d.a)));
  Object.assign(jg,{x, flipped:[], pool, asked:0, right:0, stage:"q", li:0, lscore:0, locked:false, order:shuffle([...Array(JG_TILES).keys()])}); jgNextQ(); arcToTop(); }
function jgNextQ(){ const d=jg.pool[jg.asked % Math.max(1,jg.pool.length)]; jg.cur=d?{d, ...mcFor(d)}:null; jg.locked=false;
  if(!jg.cur || jg.flipped.length>=JG_TILES || jg.asked>=16){ jg.stage="label"; jg.li=0; jgLabelOpts(); } jgRender(); }
function jgLabelOpts(){ const x=jg.x, p=x.pts[jg.li]; if(!p) return; const others=shuffle(x.pts.map(q=>q[2]).concat(x.d||[]).filter(l=>l!==p[2])).slice(0,3); jg.lopts=shuffle([p[2],...others]); }
function jgRender(){ const x=jg.x, t=TMAP[x.t], cols=3, w=420/cols, h=260/cols, lab=jg.stage!=="q";
  const tiles=[...Array(JG_TILES).keys()].map(k=>{ const f=lab||jg.flipped.includes(k), r=Math.floor(k/cols), c=k%cols; return `<g class="jg-tile ${f?"gone":""}" style="transform-origin:${c*w+w/2}px ${r*h+h/2}px"><rect x="${c*w}" y="${r*h}" width="${w}" height="${h}"/><text x="${c*w+w/2}" y="${r*h+h/2+8}" text-anchor="middle">🧩</text></g>`; }).join("");
  const marks=x.pts.map((p,i)=>`<g class="dg-mk ${lab&&i<jg.li?"ok":""} ${lab&&i===jg.li?"on":""}"><circle cx="${p[0]}" cy="${p[1]}" r="12"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle">${lab&&i<jg.li?"✓":i+1}</text></g>`).join("");
  let body="";
  if(jg.stage==="q" && jg.cur) body=`<div class="tag">${esc(t.name)} <span class="muted">${jg.flipped.length}/${JG_TILES} pieces turned · every right answer turns one over</span></div><div class="q">${esc(jg.cur.d.q)}</div><div class="opts">${jg.cur.opts.map((o,i)=>`<button class="opt" data-jg="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  else if(jg.stage==="label" && x.pts[jg.li]) body=`<div class="tag">${esc(x.n)} <span class="muted">Now label it: ${jg.li+1} of ${x.pts.length}</span></div><div class="q">What goes at number <b>${jg.li+1}</b>?</div><div class="opts">${jg.lopts.map((o,i)=>`<button class="opt" data-jl="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🧩 Diagram Jigsaw</span><span class="spacer"></span><span>Points</span><span class="big">${jg.right+jg.lscore}</span></div>
    <div class="quiz-q" style="--c:${t.c}"><div class="dg-wrap jg-wrap"><svg class="dg-svg" viewBox="0 0 420 260" role="img" aria-label="${lab?"Diagram: "+esc(x.n):"A hidden diagram, partly uncovered"}">${DG_DEFS}${x.svg}${marks}${tiles}</svg></div>${body}<div id="jgFb" class="gapfb" aria-live="polite"></div></div>${funQuit("End game")}`;
  document.querySelectorAll("[data-jg]").forEach(b=>b.onclick=()=>jgPick(+b.dataset.jg,b));
  document.querySelectorAll("[data-jl]").forEach(b=>b.onclick=()=>jgLabel(+b.dataset.jl,b));
  if(jg.stage==="done") return jgEnd(); funWireQuit(()=>jgEnd(true)); }
function jgPick(i, el){ if(jg.locked) return; jg.locked=true; const ok=i===jg.cur.correct; jg.asked++;
  document.querySelectorAll("[data-jg]").forEach((b,j)=>{ b.disabled=true; b.classList.add(j===jg.cur.correct?"right":j===i?"wrong":"dim"); });
  answer({ok, el, mode:"arcade", topic:jg.x.t});
  if(ok){ jg.right++; const k=jg.order[jg.flipped.length]; jg.flipped.push(k); const tl=document.querySelectorAll(".jg-tile")[k]; if(tl) tl.classList.add("gone"); }
  $("#jgFb").innerHTML=`${ok?`<b style="color:var(--good)">✓ A piece turns over!</b>`:`<b style="color:var(--warn)">Not quite:</b> ${esc(jg.cur.opts[jg.cur.correct])}`}<div class="card-actions" style="margin-top:8px"><button class="btn" id="jgNext">${jg.flipped.length>=JG_TILES?"Label the diagram →":"Next →"}</button></div>`;
  $("#jgNext").onclick=jgNextQ; $("#jgNext").focus({preventScroll:true}); }
function jgLabel(i, el){ if(jg.locked) return; jg.locked=true; const p=jg.x.pts[jg.li], ok=jg.lopts[i]===p[2]; if(ok) jg.lscore++;
  document.querySelectorAll("[data-jl]").forEach((b,j)=>{ b.disabled=true; b.classList.add(jg.lopts[j]===p[2]?"right":j===i?"wrong":"dim"); });
  answer({ok, el, mode:"arcade", topic:jg.x.t}); sfx(ok?"ok":"no");
  setTimeout(()=>{ jg.locked=false; jg.li++; if(jg.li>=jg.x.pts.length){ jg.stage="done"; } else jgLabelOpts(); jgRender(); }, 900); }
function jgEnd(quit){ if(arc.phase!=="jig") return; arc.phase="jigdone"; const pts=jg.right+jg.lscore, max=JG_TILES+jg.x.pts.length; track("game_finish",`jigsaw: ${pts}`);
  const best=pts>(G.st.jigBest||0); if(best) G.st.jigBest=pts; const xp=(quit?0:10)+pts*2; addXP(xp,false); save();
  $("#arcArea").innerHTML=`<div class="empty">${best&&pts?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>🧩 ${esc(jg.x.n)}</h3><div class="dg-wrap jg-final"><svg class="dg-svg" viewBox="0 0 420 260" role="img" aria-label="${esc(jg.x.n)}">${DG_DEFS}${jg.x.svg}${jg.x.pts.map((p,i)=>`<g class="dg-mk ok"><circle cx="${p[0]}" cy="${p[1]}" r="12"/><text x="${p[0]}" y="${p[1]+5}" text-anchor="middle">${i+1}</text></g>`).join("")}</svg></div>
    <ol class="jg-key">${jg.x.pts.map(p=>`<li>${esc(p[2])}</li>`).join("")}</ol><p class="score">${pts}/${max}</p><p class="muted">+${xp} XP</p>
    <button class="btn" id="arcAgain">Another jigsaw</button> <button class="btn ghost" id="arcMenu">Arcade menu</button></div>`;
  $("#arcAgain").onclick=jgStart; funWireQuit(); }

/* ---------- 🕵️ The Case Files: a week-long mystery. Each day you answer 10 questions unlocks a clue ----------
   Every clue comes with a psychology question that explains why it matters. Accuse a suspect once all five clues are in, or from Friday. */
const CASES = [
 {title:"The Vanishing Cheddar", intro:"The prize cheese for the Cheddar Bay Fair has vanished from a locked store overnight. The door was still locked in the morning.",
  sus:[["🦡","Barnaby Badger","the night-shift baker"],["🦔","Hettie Hedgehog","the town librarian"],["🦊","Fennel Fox","a stage magician"],["🐭","Mabel Mole","the tunnel engineer"]], who:3,
  clues:[
   ["Owl told the constable she saw 'a tall thief in a red cape'. But the constable had asked her: 'Did you see the tall thief in the red cape?'","Why should Squeaks be careful with Owl's description?","The question was leading, so it may have changed her memory",["Owl has a fixed mindset","Owl was social loafing","Owl's long-term memory is full"],"Leading questions can change what a witness remembers (reconstructive memory). The red cape may never have existed, which makes Fennel the magician look guilty for no good reason."],
   ["Hettie Hedgehog says she 'just knew' it was Barnaby: 'Bakers are always sneaking about at night.'","What is shaping Hettie's story?","Her schema (expectations) about bakers",["Size constancy","Tolerance","Retinal disparity"],"Our schemas and expectations shape what we think we saw. Hettie's evidence is about her beliefs, not facts."],
   ["Twenty neighbours heard scraping UNDER the floor at midnight. Each one thought somebody else would go and check.","Why did nobody check?","Diffusion of responsibility",["Obedience to authority","Context-dependent recall","Proactive interference"],"With lots of people around, each one feels less responsible to act. But notice where the noise came from: under the floor."],
   ["Barnaby can't remember when he left work. Back in the bakery, the smell of bread brings it all back: 2am, with the ovens still on. His floury timecard agrees.","Why did Barnaby remember once he was back in the bakery?","Context-dependent recall",["The recency effect","Maintenance rehearsal","Deindividuation"],"Being back in the same place gives cues that help recall. Barnaby has an alibi."],
   ["There's a fresh hole in the store floor, ringed with neat digging-claw marks. Squeaks measures them with a ruler instead of guessing.","Measuring instead of guessing makes the evidence more…","Objective",["Subjective","Ethnocentric","Reductionist"],"Objective measurements don't depend on anyone's opinion. Those are the marks of a champion digger…"]],
  end:"Mabel Mole tunnelled up under the floor! The 'red cape' came from a leading question, Hettie's story came from her schema about bakers, and Barnaby's alibi checks out."},
 {title:"The Swapped Trophy", intro:"The Cheddar Bay Games trophy has been swapped for a painted fake, and nobody noticed for a whole week.",
  sus:[["🐐","Coach Gertie Goat","the PE coach"],["🦚","Percy Peacock","last year's runner-up"],["🐇","Rosa Rabbit","the team captain"],["🦢","Dr Hugo Heron","the head judge"]], who:1,
  clues:[
   ["For a week, everybody walked past the cabinet and 'saw the trophy as usual'. They expected it to be there.","Why didn't anyone spot the fake?","Expectation (perceptual set)",["Social loafing","Tolerance","Neuronal growth"],"We see what we expect to see. Nobody looked closely, so the theft could have happened any time that week."],
   ["Rosa Rabbit was seen fiddling with the cabinet. She was fixing its wobbly leg because Coach Gertie told her to, and she didn't ask why.","Rosa followed an order without question. Which state was she in?","The agentic state",["The autonomous state","Deindividuation","Bystander apathy"],"Rosa was acting as an agent for an authority figure. She was obeying an instruction, not stealing."],
   ["Squeaks writes down what he sees under clear headings: colour, size, smell. On the fake's base: flecks of shiny blue-green paint.","Using clear headings like this is like using…","Behavioural categories",["A Likert scale","Counterbalancing","A case study"],"Clear categories make observations more reliable. And who in town is famous for shiny blue-green?"],
   ["Dr Hugo Heron judged the long jump all afternoon. Two hundred spectators saw him, and they all say the same thing.","Lots of independent witnesses agreeing makes the evidence more…","Reliable",["Biased","Reductionist","Unethical"],"When many separate witnesses agree, the evidence is consistent: reliable. Hugo has an alibi."],
   ["Coach Gertie was at a hospital appointment all week (the receptionist has the records). When Squeaks asks Percy about the trophy, he folds his arms, crosses his legs and won't look up.","Folded arms and crossed legs are…","A closed posture",["An open posture","Postural echo","Paralinguistics"],"A closed posture can show someone feels defensive or uncomfortable. It's not proof on its own, but with the paint…"]],
  end:"Percy Peacock swapped the trophy, and the blue-green paint flecks gave him away. Rosa was only obeying Coach Gertie, Gertie was at the hospital, and Hugo had two hundred witnesses."},
 {title:"The Midnight Bell", intro:"At midnight the school bell rang and rang, waking the whole of Cheddar Bay. Someone set it off on purpose.",
  sus:[["🐦","Colin Crow","the caretaker"],["🕊️","Pip Pigeon","the class prankster"],["🐦","Mrs Magpie","the head teacher"],["🐙","Otto Octopus","the inventor"]], who:3,
  clues:[
   ["Pip Pigeon has played pranks before, so the whole town blamed him straight away, before looking at any evidence.","Blaming Pip because of his reputation is an example of…","Expectations (a schema) shaping our judgement",["Retroactive interference","Motion parallax","Withdrawal"],"A reputation is not evidence. Squeaks needs facts, not schemas. (Pip was later found asleep at his gran's.)"],
   ["When the bell rang, Mrs Magpie woke with a pounding heart and a dry mouth.","Which part of the nervous system caused her racing heart?","The sympathetic nervous system",["The parasympathetic nervous system","The somatic nervous system","Wernicke's area"],"That's fight or flight: she was fast asleep and got a fright. She didn't ring it."],
   ["A clock timer was found in the bell tower, carefully wired up. 'Whoever did this planned it step by step,' says Squeaks.","Planning and problem-solving happen mainly in which lobe?","The frontal lobe",["The occipital lobe","The temporal lobe","The cerebellum"],"This was a planned job, not a quick prank. Who in town builds clever gadgets?"],
   ["Colin Crow was out with thirty friends from his choir, all in matching gowns, singing loudly across town until 1am.","Being in a group in matching outfits can make you lose your sense of identity. This is…","Deindividuation",["Conformity to a minority","Obedience","Social loafing"],"That explains the loud singing, but they were across town. Colin has an alibi."],
   ["Wet, sucker-shaped prints lead from the harbour to the tower. Squeaks collected and photographed them himself.","Data that a researcher collects first-hand is…","Primary data",["Secondary data","A meta-analysis","A questionnaire"],"He gathered it himself, so he knows how it was collected. Eight sets of prints, a timer and the harbour…"]],
  end:"Otto Octopus built the timer and rang the bell to test his new invention. The sucker prints led straight from the harbour. Pip's reputation fooled everyone at first."},
 {title:"The Mystery Broadcast", intro:"Someone hijacked Radio Cheddar at night and played a strange message: 'Meet at the old mill. The cheese was there yesterday at noon.'",
  sus:[["🦙","Lola Llama","the radio presenter"],["🐿️","Sid Squirrel","the park gardener"],["🦇","Bertie Bat","the night watchman"],["🦎","Nora Newt","the singer"]], who:2,
  clues:[
   ["The message talks about yesterday, and a place that isn't here.","Talking about things that aren't here and now is called…","Displacement",["A closed system","Single-channel communication","Pheromones"],"Displacement is a feature of human language. So the culprit really can talk: this wasn't a bird copying sounds."],
   ["Lola Llama was giving a speech at the theatre that night. Two hundred people watched, and she made lots of eye contact with the audience.","Looking at the audience and then pausing helps…","Regulate the flow of conversation",["Show disagreement","Reduce personal space","Make speech slower"],"Eye contact helps manage turn-taking. And with two hundred witnesses, Lola has an alibi."],
   ["The recording was made in pitch darkness, and the voice is very high and squeaky.","The pitch and tone of a voice are called…","Paralinguistics",["Postural echo","Displacement","Body language"],"Not the words, but how they're said. A very high voice, in total darkness… who can find their way around without any light?"],
   ["Nora Newt has a bad cold and has lost her voice. Her doctor checked her symptoms against an official list.","An official, worldwide list used to diagnose conditions is the…","ICD (International Classification of Diseases)",["BDI","F-scale","GSR"],"She couldn't have recorded anything without a voice. Nora is cleared."],
   ["A park keeper watched Sid Squirrel bury nuts all night at the far end of the park, writing down everything, without Sid knowing. The recorder was found hanging upside down from a beam.","Watching someone without them knowing is a…","Covert observation",["Overt observation","Structured interview","Case study"],"Sid didn't know he was watched, so he behaved naturally: he was busy with his nuts. And who hangs upside down?"]],
  end:"Bertie Bat recorded the message in the dark and hung the recorder from a beam. The high voice and the darkness pointed to him, and everyone else had an alibi."},
];
function caseNow(){ const wk=weekKey(), n=Math.floor(dayNum(wk)/7); return {wk, c:CASES[((n%CASES.length)+CASES.length)%CASES.length]}; }
function caseState(){ const {wk}=caseNow(); G.cases=G.cases&&G.cases.wk===wk?G.cases:{wk, a:{}, guess:null}; return G.cases; }
function caseDays(){ const {wk}=caseNow(), H=G.hist||{}; let n=0; for(let i=0;i<7;i++){ const d=plusDays(wk,i); if(d>today()) break; if((H[d]||0)>=10) n++; } return n; }
function caseOpen(){ return DEMO ? 5 : Math.min(5, caseDays()); }
function caseCanAccuse(){ const dow=new Date(today()+"T12:00:00").getDay(); return caseOpen()>=5 || dow===5 || dow===6 || dow===0; }
function caseStart(){ anPlay("casefile"); clearInterval(arc.timer); arc.phase="case"; arc.mode="casefile"; caseRender(); arcToTop(); }
function caseRender(){ const {c}=caseNow(), S=caseState(), open=caseOpen(), todayN=(G.hist||{})[today()]||0, solved=S.guess!==null;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🕵️ The Case Files</span><span class="spacer"></span><span class="pill">${open}/5 clues</span></div>
    <div class="cf-file"><div class="cf-stamp">${solved?(S.guess===c.who?"SOLVED":"CLOSED"):"CASE OPEN"}</div><h3>📁 ${esc(c.title)}</h3><p>${esc(c.intro)}</p>
      <div class="cf-sus">${c.sus.map((s,i)=>`<div class="cf-s ${solved&&i===c.who?"culprit":""}"><span class="cf-face">${s[0]}</span><b>${esc(s[1])}</b><span class="muted">${esc(s[2])}</span></div>`).join("")}</div></div>
    <p class="arc-note">A new case every Monday. Each day you answer 10 questions (anywhere on the site) unlocks the next clue.${open<5&&!DEMO?` ${todayN>=10?"Today's clue is in! Come back tomorrow for the next.":`Answer ${10-todayN} more today to unlock a clue.`}`:""}</p>
    <div class="cf-clues">${c.clues.map((cl,i)=>{ if(i>=open) return `<div class="cf-clue locked"><b>Clue ${i+1}</b> 🔒 ${i===open?"Answer 10 questions in a day to unlock it":"Locked"}</div>`;
      const a=S.a[i]; const opts=shuffleR([cl[2],...cl[3]],rngFrom("case"+S.wk+i));
      return `<div class="cf-clue"><b>Clue ${i+1}</b><p>${esc(cl[0])}</p><div class="cf-q"><span>🔍 ${esc(cl[1])}</span>${a===undefined?`<div class="opts">${opts.map((o,j)=>`<button class="opt" data-cq="${i}" data-co="${esc(o)}"><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>`:`<p class="${a?"cf-ok":"cf-no"}">${a?"✓":"✗"} <b>${esc(cl[2])}</b>. ${esc(cl[4])}</p>`}</div></div>`; }).join("")}</div>
    ${solved?`<div class="cf-end ${S.guess===c.who?"won":""}"><h3>${S.guess===c.who?"🎉 Case solved, detective!":"🐀 Not this time…"}</h3><p>${esc(c.end)}</p><button class="btn" id="arcMenu">Arcade menu</button></div>`
      : caseCanAccuse()?`<div class="cf-accuse"><h3>👉 Who did it?</h3><p class="muted">You only get one guess per case${open<5?` (you've found ${open} of 5 clues so far)`:""}.</p><div class="cf-sus">${c.sus.map((s,i)=>`<button class="cf-s btn ghost" data-acc="${i}"><span class="cf-face">${s[0]}</span><b>${esc(s[1])}</b></button>`).join("")}</div></div>`
      : `<p class="muted" style="text-align:center">🔒 You can name the culprit once all 5 clues are in, or from Friday.</p>`}
    ${funQuit()}`;
  document.querySelectorAll("[data-cq]").forEach(b=>b.onclick=()=>{ const i=+b.dataset.cq, cl=c.clues[i], ok=b.dataset.co===cl[2]; if(S.a[i]!==undefined) return; S.a[i]=ok; if(ok) addCoins(5); answer({ok, el:b, mode:"arcade", topic:"Exam skills"}); save(); caseRender(); });
  document.querySelectorAll("[data-acc]").forEach(b=>b.onclick=()=>{ if(S.guess!==null) return; const i=+b.dataset.acc; S.guess=i; const win=i===c.who; if(win){ addCoins(40); addXP(40,false); G.st.cases=(G.st.cases||0)+1; sfx("lvl"); } else sfx("no");
    track("case", win?"solved":"wrong"); save(); arc.phase="casedone"; caseRender(); arcToTop(); });
  funWireQuit(); }
