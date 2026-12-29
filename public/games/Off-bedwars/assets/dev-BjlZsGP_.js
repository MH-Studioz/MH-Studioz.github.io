import{a as e,c as t,d as n,f as r,h as i,l as a,m as o,n as s,o as c,p as l,s as u,t as d,u as f}from"./index-C1LkxirW.js";function p(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function m(e){let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function h(e){return e.practice?`practice`:e.phase===`over`?`match over`:e.suddenDeath?`sudden death`:`playing`}function g(e){return e.skywars?`Sky Islands`:e.duel?`Duel Arena`:t[e.map]}function _(e){return e.inMatch?e.skywars?`SkyWars`:e.duel?`Duel`:e.practice?`Practice`:`BedWars`:`menu`}function v(e){return e.skywars?`no clock`:e.practice?`practice`:m(e.timeLeft)}var y=[{id:`match`,label:`Match`},{id:`bodies`,label:`Bodies`},{id:`cheats`,label:`Cheats`},{id:`bots`,label:`Bots`},{id:`teams`,label:`Teams`}],b=class{hooks;cheats={frozen:!1,flight:!1,freecam:!1,botsAsleep:!1,aiDebug:!1};el;opener;shown=!1;active=!1;closed=!1;tab=`match`;bodyQuery=``;bodyTeam=`all`;giveAmount=8;notice=``;liveAt=-1e9;constructor(e,t){this.hooks=t,this.el=document.createElement(`aside`),this.el.className=`dev`,this.el.setAttribute(`aria-label`,`Developer console`),this.el.style.display=`none`,e.appendChild(this.el),this.opener=document.createElement(`button`),this.opener.className=`dev-open panel`,this.opener.textContent=`DEV`,this.opener.title=`Open the dev console`,this.active=d(),this.opener.style.display=this.active?``:`none`,this.opener.addEventListener(`click`,()=>this.show()),e.appendChild(this.opener),this.el.addEventListener(`click`,e=>this.onClick(e)),this.el.addEventListener(`change`,e=>this.onChange(e)),this.el.addEventListener(`input`,e=>this.onInput(e)),this.el.addEventListener(`keydown`,e=>{e.code!==`F8`&&(e.code===`Escape`?(e.preventDefault(),e.stopPropagation(),this.hide()):e.stopPropagation())})}get open(){return this.shown}get hidden(){return this.closed}activate(){this.active=!0,this.show()}show(){this.shown||(this.shown=!0,this.active=!0,this.closed=!1,this.el.style.display=``,this.opener.style.display=`none`,this.hooks.opened()),this.draw()}hide(){this.shown&&(this.shown=!1,this.closed=!0,this.el.style.display=`none`,this.opener.style.display=this.active?``:`none`,this.hooks.closed())}toggle(){this.shown?this.hide():this.show()}forget(){this.hooks.clearPersonas(),Object.assign(this.cheats,{frozen:!1,flight:!1,freecam:!1,botsAsleep:!1,aiDebug:!1}),this.active=!1,this.hide(),this.closed=!1,s()}live(e){if(!this.shown||e-this.liveAt<250)return;this.liveAt=e;let t=this.hooks.status();this.setText(`clock`,v(t)),this.setText(`phase`,h(t)),this.setText(`bodies`,String(t.players)),this.setText(`purse`,t.purse?`${t.purse.iron} iron · ${t.purse.gold} gold · ${t.purse.diamonds} diamonds · ${t.purse.emeralds} emeralds`:`no body (menu background)`);let n=this.hooks.perf?.();this.setText(`perf`,n?`${n.avg.toFixed(1)} ms avg · ${n.p95.toFixed(1)} ms p95 · ×${n.ratio}`:`—`);let r=[...this.el.querySelectorAll(`[data-body-row]`)];this.setText(`body-count`,String(r.filter(e=>!e.hidden).length))}setText(e,t){this.el.querySelectorAll(`[data-live="${e}"]`).forEach(e=>{e.textContent!==t&&(e.textContent=t)})}flash(e){this.notice=e,this.setText(`notice`,e)}draw(){let e=this.el.querySelector(`.dev-pane`)?.scrollTop??0,t=this.hooks.status(),n=this.hooks.players(),r=y.find(e=>e.id===this.tab)??y[0],i=r.id===`bodies`?this.bodiesHTML(t,n):r.id===`cheats`?this.cheatsHTML(t):r.id===`bots`?this.botsHTML(t,n):r.id===`teams`?this.teamsHTML(t):this.matchHTML(t);this.el.innerHTML=`
      <header class="dev-head">
        <div class="dev-title"><span class="dev-badge">DEV</span><b>Console</b><span class="dev-phase" data-live="phase">${h(t)}</span></div>
        <div class="dev-head-actions">
          <button type="button" class="dev-btn tiny" data-act="refresh" title="Redraw the panel">↻</button>
          <button type="button" class="dev-btn tiny" data-act="hide">Hide</button>
          <button type="button" class="dev-btn tiny danger" data-act="forget">Forget</button>
        </div>
      </header>
      <div class="dev-chips">
        <span class="dev-chip"><small>Map</small><b>${p(g(t))}</b></span>
        <span class="dev-chip"><small>Clock</small><b data-live="clock">${p(v(t))}</b></span>
        <span class="dev-chip"><small>Bodies</small><b data-live="bodies">${t.players}</b></span>
        <span class="dev-chip"><small>Mode</small><b>${p(_(t))}</b></span>
        <span class="dev-chip"><small>Frame</small><b data-live="perf">${this.hooks.perf?``:`—`}</b></span>
      </div>
      <nav class="dev-tabs" role="tablist" aria-label="Dev console tabs">
        ${y.map(e=>`<button type="button" role="tab" aria-selected="${e.id===r.id}" class="dev-tab ${e.id===r.id?`on`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)}
      </nav>
      <div class="dev-pane">${i}</div>
      <footer class="dev-foot"><span class="dev-notice" data-live="notice">${p(this.notice||`F8 toggles · Esc hides`)}</span><span>This page only</span></footer>`;let a=this.el.querySelector(`.dev-pane`);a&&(a.scrollTop=e),r.id===`bodies`&&this.filterBodies()}matchHTML(t){let n=this.cheats,r=(e,t,r)=>`<button type="button" class="dev-toggle ${n[e]?`on`:``}" data-act="cheat" data-cheat="${e}" aria-pressed="${n[e]}"><b>${t}</b><small>${r}</small></button>`,a=t.beds.map((e,t)=>`<span class="dev-bed ${e?`on`:`off`}"><i style="background:${i[t]?.css??`#888`}"></i>${i[t]?.name??`Team ${t+1}`} ${e?`bed up`:`bed out`}</span>`).join(``),o=t.beds.filter(Boolean).length,s=t.skywars?`<section class="dev-card">
          <div class="dev-card-head"><h4>Clock</h4><span class="dev-hint">SkyWars has no clock</span></div>
          <p class="dev-hint">The round runs until one player or team is left. The live switches above work here too.</p>
        </section>`:`<section class="dev-card">
          <div class="dev-card-head"><h4>Clock</h4><span class="dev-hint">${t.practice?`no clock in practice`:`Tick ${t.tick}`}</span></div>
          <div class="dev-btn-row">
            <button type="button" class="dev-btn" data-act="skip" data-seconds="30"${t.practice?` disabled title="Practice has no clock"`:``}>+30 s</button>
            <button type="button" class="dev-btn" data-act="skip" data-seconds="120"${t.practice?` disabled title="Practice has no clock"`:``}>+2 min</button>
            <button type="button" class="dev-btn danger" data-act="sudden-death"${t.practice?` disabled title="Practice has no sudden death"`:``}>Sudden death</button>
          </div>
        </section>`,c=t.skywars?`<section class="dev-card">
          <div class="dev-card-head"><h4>Beds</h4><span class="dev-hint">SkyWars has no beds</span></div>
          <p class="dev-hint">Every death is final in SkyWars: there is no bed to break or bring back.</p>
        </section>`:`<section class="dev-card">
          <div class="dev-card-head"><h4>Beds</h4><span class="dev-hint">${o}/${t.teamCount} up</span></div>
          <div class="dev-bed-row">${a}</div>
        </section>`,l=t.events.map(t=>e.find(e=>e.id===t)?.name??t),u=`<section class="dev-card">
        <div class="dev-card-head"><h4>Fun events</h4><span class="dev-hint">${t.skywars?`Bed maps only`:l.length>0?`fired: ${p(l.join(`, `))}`:`none yet this match`}</span></div>
        <div class="dev-btn-row">
          ${e.map(e=>`<button type="button" class="dev-btn" data-act="event" data-event="${e.id}" title="${p(e.about)}"${t.skywars?` disabled`:``}>${p(e.name)}</button>`).join(``)}
          <button type="button" class="dev-btn accent" data-act="random-event"${t.skywars?` disabled`:``}>Surprise me</button>
        </div>
        <p class="dev-hint">${t.skywars?`SkyWars has no islands to decorate and no middle to bridge to.`:`A normal match can roll one of these by itself, once in a while. Practice takes them too.`}</p>
      </section>`;return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Live switches</h4><span class="dev-hint">${t.inMatch?`work on this page`:`menu background`}</span></div>
        <div class="dev-grid two">${r(`frozen`,`Freeze`,`stop the clock`)}${r(`flight`,`Fly`,`Space up · Shift down`)}${r(`freecam`,`Freecam`,`WASD free camera`)}${r(`botsAsleep`,`Sleep bots`,`bodies stand still`)}${r(`aiDebug`,`AI overlay`,`paths · targets · sounds`)}</div>
      </section>
      ${s}
      ${u}
      <section class="dev-card">
        <div class="dev-card-head"><h4>Your body</h4><span class="dev-hint" data-live="purse">${t.purse?`${t.purse.iron} iron · ${t.purse.gold} gold · ${t.purse.diamonds} diamonds · ${t.purse.emeralds} emeralds`:`no body (menu background)`}</span></div>
        <div class="dev-btn-row">
          <button type="button" class="dev-btn" data-act="heal">Heal full</button>
          <button type="button" class="dev-btn" data-act="release">Release control</button>
          <button type="button" class="dev-btn danger" data-act="clear-placed">Clear placed blocks</button>
        </div>
      </section>
      ${c}`}bodiesHTML(e,t){let n=this.bodyTeam===`all`?t:t.filter(e=>String(e.team)===this.bodyTeam),r=Array.from({length:e.teamCount},(e,t)=>t).filter(e=>n.some(t=>t.team===e)).map(e=>{let t=n.filter(t=>t.team===e).sort((e,t)=>Number(t.mine)-Number(e.mine)||e.id-t.id),r=i[e]?.name??`Team ${e+1}`;return`<div class="dev-team-group">
          <div class="dev-team-title"><i style="background:${i[e]?.css??`#888`}"></i>${r}<span>${t.length}</span></div>
          ${t.map(e=>this.playerRow(e)).join(``)}
        </div>`}).join(``),a=`<select class="dev-select" data-body-team aria-label="Filter by team">
        <option value="all"${this.bodyTeam===`all`?` selected`:``}>All teams</option>
        ${Array.from({length:e.teamCount},(e,t)=>`<option value="${t}"${this.bodyTeam===String(t)?` selected`:``}>${i[t]?.name??`Team ${t+1}`}</option>`).join(``)}
      </select>`;return`
      <div class="dev-toolbar">
        <input class="dev-search" type="search" placeholder="Filter by name…" value="${p(this.bodyQuery)}" aria-label="Filter bodies by name" />
        ${a}
        <span class="dev-hint" data-live="body-count">${n.length}</span>
      </div>
      ${r||`<p class="dev-empty">No bodies match. Start a match or clear the filter.</p>`}
      <p class="dev-hint">Click a body to drive it with your mouse and keys. The AI stops until you release it or take another body.</p>`}playerRow(e){let t=i[e.team]?.css??`#888`,n=e.mine?`controlled`:e.bot===null?e.eliminated?`out`:`human`:`${e.role??`bot`} · bot ${e.bot}`,r=e.kills>0?` · ${e.kills} kill${e.kills===1?``:`s`}`:``,a=(e.alive?`${Math.round(e.health)} hp`:e.eliminated?`out`:`dead`)+r,o=e.bot===null?``:`<select class="dev-persona${e.forced?` forced`:``}" data-persona="${e.id}" title="${p(e.personaAbout)}">
          <option value=""${e.forced?``:` selected`}>auto${e.forced?``:`: ${p(e.persona)}`}</option>
          ${u.map(t=>`<option value="${t.id}"${t.id===e.forced?` selected`:``}>${p(t.name)}</option>`).join(``)}
        </select>`;return`<div class="dev-player" data-body-row data-name="${p(e.name.toLowerCase())}">
      <button type="button" class="dev-take${e.mine?` on`:``}" data-act="take" data-id="${e.id}" title="Take control of ${p(e.name)}">
        <i style="background:${t}"></i>
        <span class="dev-player-name">${p(e.name)}</span>
        <span class="dev-player-tag">${p(n)}</span>
        <span class="dev-player-hp${e.alive&&e.health<=6?` low`:``}">${a}</span>
      </button>
      ${o}
    </div>`}cheatsHTML(e){let t=e.purse??{iron:0,gold:0,diamonds:0,emeralds:0},n=(e,n,r)=>`<label class="dev-res"><span>${n}</span><input class="dev-res-input" type="number" min="0"${r===void 0?``:` max="${r}"`} step="1" value="${t[e]}" data-res="${e}" /></label>`,r=(e,t,n)=>`<button type="button" class="dev-btn tall" data-act="kit" data-kit="${e}"><b>${t}</b><small>${n}</small></button>`,i=[1,8,64].map(e=>`<button type="button" class="dev-btn tiny${this.giveAmount===e?` on`:``}" data-act="amount" data-amount="${e}">×${e}</button>`).join(``),a=Object.keys(o).map(e=>{let t=o[e];return`<button type="button" class="dev-item" data-act="item" data-item="${e}" title="Give ${p(t.name)}"><i style="background:${t.color}"></i><span>${p(t.name)}</span></button>`}).join(``);return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Kits for your body</h4><span class="dev-hint">refills your resources or bag</span></div>
        <div class="dev-grid two">
          ${r(`build`,`Blocks`,`64 wool + 8 obsidian`)}
          ${r(`gear`,`Battle gear`,`armour, sword, apples, items`)}
          ${r(`rich`,`Iron + gold`,`resources to full`)}
          ${r(`diamonds`,`Gems`,`diamonds + emeralds`)}
        </div>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Set resources</h4><span class="dev-hint">applies to your body</span></div>
        <div class="dev-res-grid">
          ${n(`iron`,`Iron`)}
          ${n(`gold`,`Gold`)}
          ${n(`diamonds`,`Diamonds`,99)}
          ${n(`emeralds`,`Emeralds`,99)}
        </div>
        <div class="dev-btn-row">
          <button type="button" class="dev-btn accent" data-act="apply-res">Apply resources</button>
          <button type="button" class="dev-btn" data-act="max-res">Fill all</button>
        </div>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Item palette</h4><span class="dev-amounts">Give <span class="dev-amount-btns">${i}</span></span></div>
        <div class="dev-items">${a}</div>
        <p class="dev-hint">Every shop item, given straight to the body you control. Armour is worn at once; stacks cap at the hotbar.</p>
      </section>`}botsHTML(e,t){let n=this.hooks.skill(),r=t.filter(e=>e.bot!==null),a=t.filter(e=>e.forced!==null).length,o=[1,25,60,95,100].map(e=>`<button type="button" class="dev-btn${n===e?` on`:``}" data-act="preset" data-skill="${e}">${e===1?`1`:e===100?`100`:e}</button>`).join(``),s=u.map(e=>{let t=r.filter(t=>t.persona===e.name).length;return`<div class="dev-mix"><div><b>${p(e.name)}</b><span>${t}</span></div><small>${p(e.about)}</small></div>`}).join(``),l=Array.from({length:e.teamCount},(e,t)=>`<button type="button" class="dev-btn" data-act="addbot" data-team="${t}"><i class="dev-inline-dot" style="background:${i[t]?.css??`#888`}"></i>+ ${i[t]?.name??`Team ${t+1}`}</button>`).join(``);return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Bot skill</h4><span class="dev-value"><b id="dev-skill-value">${n}</b> · <span id="dev-skill-word">${c(n)}</span></span></div>
        <input class="dev-range" type="range" min="1" max="100" step="1" value="${n}" aria-label="Bot skill" />
        <div class="dev-btn-row">${o}</div>
        <p class="dev-hint">1 helpless · 25 easy · 60 normal · 95 hard · 100 impossible. Moves every bot at once.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Add a bot</h4><span class="dev-hint">${e.bots} on the field</span></div>
        <div class="dev-btn-row">${l}</div>
        <p class="dev-hint">Joins at the current skill and gets its own role from the squad planner.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Personality mix</h4><span class="dev-hint">${a} forced</span></div>
        <div class="dev-mix-list">${s}</div>
        <div class="dev-btn-row"><button type="button" class="dev-btn" data-act="clear-personas" ${a===0?`disabled`:``}>Clear forced personalities</button></div>
        <p class="dev-hint">A bot's personality comes from its id. Forcing one from the Bodies tab changes its job until you clear it.</p>
      </section>`}teamsHTML(e){return e.skywars?`<section class="dev-card">
        <div class="dev-card-head"><h4>SkyWars has no team upgrades</h4></div>
        <p class="dev-hint">SkyWars has no shop, generators or beds, so there are no upgrades, traps or beds to set. Use Cheats to hand your body any item, or Bodies to take control of a bot.</p>
      </section>`:`${Array.from({length:e.teamCount},(t,o)=>{let s=e.upgrades[o],c=e.beds[o],u=(e,t,n,r)=>`<button type="button" class="dev-step" data-act="up-step" data-team="${o}" data-up="${e}" data-delta="${t}" ${r?`disabled`:``} aria-label="${n}">${t<0?`−`:`+`}</button>`,d=f.map(e=>{let t=r(s,e.id);return`<div class="dev-up-row">
          <span class="dev-up-name">${p(e.name)}</span>
          <span class="dev-up-status">${p(l(s,e.id))}</span>
          <span class="dev-stepper">${u(e.id,-1,`Lower ${e.name}`,t<=0)}<b>${t}/${e.max}</b>${u(e.id,1,`Raise ${e.name}`,t>=e.max)}</span>
        </div>`}).join(``)+(()=>{let t=r(s,`base_defense`),n=e.shellFund[o]??0;return`<div class="dev-up-row">
          <span class="dev-up-name">Base Defense</span>
          <span class="dev-up-status">${p(l(s,`base_defense`))} · shell fund ${n}</span>
          <span class="dev-stepper">${u(`base_defense`,-1,`Lower Base Defense`,t<=0)}<b>${t}/5</b>${u(`base_defense`,1,`Raise Base Defense`,t>=5)}</span>
        </div>`})(),m=a.map(e=>{let t=s.traps.includes(e.id);return`<button type="button" class="dev-trap${t?` on`:``}" data-act="trap-toggle" data-team="${o}" data-trap="${e.id}" title="${p(e.description)}" aria-pressed="${t}">${p(e.name)}</button>`}).join(``),h=s.traps.length<3?` · next ${n(s.traps.length)}◆`:``;return`<section class="dev-card dev-team-card">
        <div class="dev-card-head">
          <h4><i class="dev-inline-dot" style="background:${i[o]?.css??`#888`}"></i>${i[o]?.name??`Team ${o+1}`}</h4>
          <span class="dev-team-actions">
            <button type="button" class="dev-btn tiny" data-act="all-up" data-team="${o}">Max</button>
            <button type="button" class="dev-btn tiny" data-act="reset-up" data-team="${o}">Clear</button>
            <button type="button" class="dev-btn tiny ${c?`on`:`danger`}" data-act="bed-toggle" data-team="${o}">${c?`Bed up`:`Bed out`}</button>
          </span>
        </div>
        <div class="dev-up-list">${d}</div>
        <div class="dev-card-head sub"><h4>Traps</h4><span class="dev-hint">${s.traps.length}/3 queued${h}</span></div>
        <div class="dev-traps">${m}</div>
      </section>`}).join(``)}<p class="dev-hint">Upgrades and beds change this page's match only. Max fills every upgrade to its top level and queues three traps. Base Defense is not bought: the bots build the shells themselves, block by block, and each team's bots have a shell fund of two free obsidian stacks at the stand (a person still pays emeralds). Shell order: an obsidian shell round the bed with its corners open, a wool box, a clay rampart, endstone ends with a wool skylight, and clay caps under a wool roof.</p>`}filterBodies(){let e=this.bodyQuery.trim().toLowerCase();this.el.querySelectorAll(`[data-body-row]`).forEach(t=>{t.hidden=e!==``&&!(t.dataset.name??``).includes(e)});let t=[...this.el.querySelectorAll(`[data-body-row]`)].filter(e=>!e.hidden).length;this.setText(`body-count`,String(t))}onClick(t){let n=t.target.closest(`button`);if(!n||!this.el.contains(n))return;let a=n.dataset;if(a.tab)this.tab=a.tab,this.draw();else if(a.act===`cheat`&&a.cheat){let e=a.cheat;this.cheats[e]=!this.cheats[e],n.classList.toggle(`on`,this.cheats[e]),n.setAttribute(`aria-pressed`,String(this.cheats[e])),this.flash(`${a.cheat} ${this.cheats[e]?`on`:`off`}`)}else switch(a.act){case`hide`:this.hide();return;case`forget`:this.forget();return;case`refresh`:this.draw();return;case`take`:this.hooks.control(Number(a.id)),this.flash(`Controlling body ${a.id}`),this.draw();return;case`release`:this.hooks.release(),this.flash(`Body released`),this.draw();return;case`kit`:{let e=a.kit;this.hooks.give(e),this.flash(`Gave ${e} kit`);return}case`apply-res`:{let e={iron:0,gold:0,diamonds:0,emeralds:0};this.el.querySelectorAll(`.dev-res-input`).forEach(t=>{let n=t.dataset.res,r=Math.max(0,Math.round(Number(t.value)||0));e[n]=n===`diamonds`||n===`emeralds`?Math.min(99,r):r,t.value=String(e[n])}),this.hooks.setResources(e),this.flash(`Resources set`);return}case`max-res`:this.hooks.setResources({iron:120,gold:99,diamonds:99,emeralds:99}),this.flash(`Resources filled`),this.draw();return;case`amount`:this.giveAmount=Number(a.amount)||1,this.draw();return;case`item`:{let e=a.item,t=this.giveAmount;this.hooks.giveItem(e,t),this.flash(`Gave ${o[e].name} ×${t}`);return}case`preset`:{let e=Number(a.skill);this.hooks.setSkill(e),this.draw(),this.flash(`Bot skill ${e} · ${c(e)}`);return}case`addbot`:{let e=Number(a.team);this.hooks.addBot(e),this.flash(`Added a bot to ${i[e]?.name??`team ${e+1}`}`),this.draw();return}case`clear-personas`:this.hooks.clearPersonas(),this.flash(`Forced personalities cleared`),this.draw();return;case`skip`:{let e=Number(a.seconds)||0;this.hooks.skip(e),this.flash(`Skipped ${e} s`),this.draw();return}case`sudden-death`:this.hooks.suddenDeath(),this.flash(`Sudden death started`),this.draw();return;case`heal`:this.hooks.heal(),this.flash(`Body healed`);return;case`event`:{let t=a.event,n=this.hooks.event(t),r=e.find(e=>e.id===t)?.name??t;this.flash(n?`Event: ${r}`:`No event here (SkyWars or match over)`),this.draw();return}case`random-event`:{let t=e[Math.floor(Math.random()*e.length)%e.length],n=this.hooks.event(t.id);this.flash(n?`Event: ${t.name}`:`No event here (SkyWars or match over)`),this.draw();return}case`clear-placed`:this.hooks.clearPlaced(),this.flash(`Placed blocks cleared`);return;case`up-step`:{let e=Number(a.team),t=a.up,n=r(this.hooks.status().upgrades[e],t)+Number(a.delta);this.hooks.setUpgrade(e,t,n),this.draw();return}case`trap-toggle`:{let e=Number(a.team),t=a.trap,n=!this.hooks.status().upgrades[e].traps.includes(t);this.hooks.setTrap(e,t,n),this.draw();return}case`all-up`:this.hooks.giveAllUpgrades(Number(a.team)),this.draw();return;case`reset-up`:this.hooks.resetUpgrades(Number(a.team)),this.draw();return;case`bed-toggle`:{let e=Number(a.team),t=!this.hooks.status().beds[e];this.hooks.setBed(e,t),this.draw();return}}}onChange(e){let t=e.target;if(t instanceof HTMLSelectElement&&t.classList.contains(`dev-persona`)){let e=u.find(e=>e.id===t.value)?.id??null;this.hooks.setPersona(Number(t.dataset.persona),e),this.flash(e?`Forced ${e}`:`Personality restored to auto`),this.draw()}else t instanceof HTMLSelectElement&&t.hasAttribute(`data-body-team`)&&(this.bodyTeam=t.value,this.draw())}onInput(e){let t=e.target;if(t instanceof HTMLInputElement&&t.classList.contains(`dev-range`)){let e=Math.max(1,Math.min(100,Math.round(Number(t.value)||1)));this.hooks.setSkill(e);let n=this.el.querySelector(`#dev-skill-value`),r=this.el.querySelector(`#dev-skill-word`);n&&(n.textContent=String(e)),r&&(r.textContent=c(e)),this.el.querySelectorAll(`[data-act="preset"]`).forEach(t=>t.classList.toggle(`on`,Number(t.dataset.skill)===e))}else t instanceof HTMLInputElement&&t.classList.contains(`dev-search`)&&(this.bodyQuery=t.value,this.filterBodies())}};export{b as Dev};