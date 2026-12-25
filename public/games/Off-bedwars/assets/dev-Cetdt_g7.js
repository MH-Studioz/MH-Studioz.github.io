import{a as e,c as t,d as n,f as r,l as i,m as a,n as o,o as s,p as c,s as l,t as u,u as d}from"./index-Qrsa1K9F.js";function f(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function p(e){let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function m(e){return e.practice?`practice`:e.phase===`over`?`match over`:e.suddenDeath?`sudden death`:`playing`}function h(e){return e.skywars?`Sky Islands`:e.duel?`Duel Arena`:l[e.map]}function g(e){return e.inMatch?e.skywars?`SkyWars`:e.duel?`Duel`:e.practice?`Practice`:`BedWars`:`menu`}function _(e){return e.skywars?`no clock`:e.practice?`practice`:p(e.timeLeft)}var v=[{id:`match`,label:`Match`},{id:`bodies`,label:`Bodies`},{id:`cheats`,label:`Cheats`},{id:`bots`,label:`Bots`},{id:`teams`,label:`Teams`}],y=class{hooks;cheats={frozen:!1,flight:!1,freecam:!1,botsAsleep:!1,aiDebug:!1};el;opener;shown=!1;active=!1;closed=!1;tab=`match`;bodyQuery=``;bodyTeam=`all`;giveAmount=8;notice=``;liveAt=-1e9;constructor(e,t){this.hooks=t,this.el=document.createElement(`aside`),this.el.className=`dev`,this.el.setAttribute(`aria-label`,`Developer console`),this.el.style.display=`none`,e.appendChild(this.el),this.opener=document.createElement(`button`),this.opener.className=`dev-open panel`,this.opener.textContent=`DEV`,this.opener.title=`Open the dev console`,this.active=u(),this.opener.style.display=this.active?``:`none`,this.opener.addEventListener(`click`,()=>this.show()),e.appendChild(this.opener),this.el.addEventListener(`click`,e=>this.onClick(e)),this.el.addEventListener(`change`,e=>this.onChange(e)),this.el.addEventListener(`input`,e=>this.onInput(e)),this.el.addEventListener(`keydown`,e=>{e.code!==`F8`&&(e.code===`Escape`?(e.preventDefault(),e.stopPropagation(),this.hide()):e.stopPropagation())})}get open(){return this.shown}get hidden(){return this.closed}activate(){this.active=!0,this.show()}show(){this.shown||(this.shown=!0,this.active=!0,this.closed=!1,this.el.style.display=``,this.opener.style.display=`none`,this.hooks.opened()),this.draw()}hide(){this.shown&&(this.shown=!1,this.closed=!0,this.el.style.display=`none`,this.opener.style.display=this.active?``:`none`,this.hooks.closed())}toggle(){this.shown?this.hide():this.show()}forget(){this.hooks.clearPersonas(),Object.assign(this.cheats,{frozen:!1,flight:!1,freecam:!1,botsAsleep:!1,aiDebug:!1}),this.active=!1,this.hide(),this.closed=!1,o()}live(e){if(!this.shown||e-this.liveAt<250)return;this.liveAt=e;let t=this.hooks.status();this.setText(`clock`,_(t)),this.setText(`phase`,m(t)),this.setText(`bodies`,String(t.players)),this.setText(`purse`,t.purse?`${t.purse.iron} iron · ${t.purse.gold} gold · ${t.purse.diamonds} diamonds · ${t.purse.emeralds} emeralds`:`no body (menu background)`);let n=this.hooks.perf?.();this.setText(`perf`,n?`${n.avg.toFixed(1)} ms avg · ${n.p95.toFixed(1)} ms p95 · ×${n.ratio}`:`—`);let r=[...this.el.querySelectorAll(`[data-body-row]`)];this.setText(`body-count`,String(r.filter(e=>!e.hidden).length))}setText(e,t){this.el.querySelectorAll(`[data-live="${e}"]`).forEach(e=>{e.textContent!==t&&(e.textContent=t)})}flash(e){this.notice=e,this.setText(`notice`,e)}draw(){let e=this.el.querySelector(`.dev-pane`)?.scrollTop??0,t=this.hooks.status(),n=this.hooks.players(),r=v.find(e=>e.id===this.tab)??v[0],i=r.id===`bodies`?this.bodiesHTML(t,n):r.id===`cheats`?this.cheatsHTML(t):r.id===`bots`?this.botsHTML(t,n):r.id===`teams`?this.teamsHTML(t):this.matchHTML(t);this.el.innerHTML=`
      <header class="dev-head">
        <div class="dev-title"><span class="dev-badge">DEV</span><b>Console</b><span class="dev-phase" data-live="phase">${m(t)}</span></div>
        <div class="dev-head-actions">
          <button type="button" class="dev-btn tiny" data-act="refresh" title="Redraw the panel">↻</button>
          <button type="button" class="dev-btn tiny" data-act="hide">Hide</button>
          <button type="button" class="dev-btn tiny danger" data-act="forget">Forget</button>
        </div>
      </header>
      <div class="dev-chips">
        <span class="dev-chip"><small>Map</small><b>${f(h(t))}</b></span>
        <span class="dev-chip"><small>Clock</small><b data-live="clock">${f(_(t))}</b></span>
        <span class="dev-chip"><small>Bodies</small><b data-live="bodies">${t.players}</b></span>
        <span class="dev-chip"><small>Mode</small><b>${f(g(t))}</b></span>
        <span class="dev-chip"><small>Frame</small><b data-live="perf">${this.hooks.perf?``:`—`}</b></span>
      </div>
      <nav class="dev-tabs" role="tablist" aria-label="Dev console tabs">
        ${v.map(e=>`<button type="button" role="tab" aria-selected="${e.id===r.id}" class="dev-tab ${e.id===r.id?`on`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)}
      </nav>
      <div class="dev-pane">${i}</div>
      <footer class="dev-foot"><span class="dev-notice" data-live="notice">${f(this.notice||`F8 toggles · Esc hides`)}</span><span>This page only</span></footer>`;let a=this.el.querySelector(`.dev-pane`);a&&(a.scrollTop=e),r.id===`bodies`&&this.filterBodies()}matchHTML(e){let t=this.cheats,n=(e,n,r)=>`<button type="button" class="dev-toggle ${t[e]?`on`:``}" data-act="cheat" data-cheat="${e}" aria-pressed="${t[e]}"><b>${n}</b><small>${r}</small></button>`,r=e.beds.map((e,t)=>`<span class="dev-bed ${e?`on`:`off`}"><i style="background:${a[t]?.css??`#888`}"></i>${a[t]?.name??`Team ${t+1}`} ${e?`bed up`:`bed out`}</span>`).join(``),i=e.beds.filter(Boolean).length,o=e.skywars?`<section class="dev-card">
          <div class="dev-card-head"><h4>Clock</h4><span class="dev-hint">SkyWars has no clock</span></div>
          <p class="dev-hint">The round runs until one player or team is left. The live switches above work here too.</p>
        </section>`:`<section class="dev-card">
          <div class="dev-card-head"><h4>Clock</h4><span class="dev-hint">${e.practice?`no clock in practice`:`Tick ${e.tick}`}</span></div>
          <div class="dev-btn-row">
            <button type="button" class="dev-btn" data-act="skip" data-seconds="30"${e.practice?` disabled title="Practice has no clock"`:``}>+30 s</button>
            <button type="button" class="dev-btn" data-act="skip" data-seconds="120"${e.practice?` disabled title="Practice has no clock"`:``}>+2 min</button>
            <button type="button" class="dev-btn danger" data-act="sudden-death"${e.practice?` disabled title="Practice has no sudden death"`:``}>Sudden death</button>
          </div>
        </section>`,s=e.skywars?`<section class="dev-card">
          <div class="dev-card-head"><h4>Beds</h4><span class="dev-hint">SkyWars has no beds</span></div>
          <p class="dev-hint">Every death is final in SkyWars: there is no bed to break or bring back.</p>
        </section>`:`<section class="dev-card">
          <div class="dev-card-head"><h4>Beds</h4><span class="dev-hint">${i}/${e.teamCount} up</span></div>
          <div class="dev-bed-row">${r}</div>
        </section>`;return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Live switches</h4><span class="dev-hint">${e.inMatch?`work on this page`:`menu background`}</span></div>
        <div class="dev-grid two">${n(`frozen`,`Freeze`,`stop the clock`)}${n(`flight`,`Fly`,`Space up · Shift down`)}${n(`freecam`,`Freecam`,`WASD free camera`)}${n(`botsAsleep`,`Sleep bots`,`bodies stand still`)}${n(`aiDebug`,`AI overlay`,`paths · targets · sounds`)}</div>
      </section>
      ${o}
      <section class="dev-card">
        <div class="dev-card-head"><h4>Your body</h4><span class="dev-hint" data-live="purse">${e.purse?`${e.purse.iron} iron · ${e.purse.gold} gold · ${e.purse.diamonds} diamonds · ${e.purse.emeralds} emeralds`:`no body (menu background)`}</span></div>
        <div class="dev-btn-row">
          <button type="button" class="dev-btn" data-act="heal">Heal full</button>
          <button type="button" class="dev-btn" data-act="release">Release control</button>
          <button type="button" class="dev-btn danger" data-act="clear-placed">Clear placed blocks</button>
        </div>
      </section>
      ${s}`}bodiesHTML(e,t){let n=this.bodyTeam===`all`?t:t.filter(e=>String(e.team)===this.bodyTeam),r=Array.from({length:e.teamCount},(e,t)=>t).filter(e=>n.some(t=>t.team===e)).map(e=>{let t=n.filter(t=>t.team===e).sort((e,t)=>Number(t.mine)-Number(e.mine)||e.id-t.id),r=a[e]?.name??`Team ${e+1}`;return`<div class="dev-team-group">
          <div class="dev-team-title"><i style="background:${a[e]?.css??`#888`}"></i>${r}<span>${t.length}</span></div>
          ${t.map(e=>this.playerRow(e)).join(``)}
        </div>`}).join(``),i=`<select class="dev-select" data-body-team aria-label="Filter by team">
        <option value="all"${this.bodyTeam===`all`?` selected`:``}>All teams</option>
        ${Array.from({length:e.teamCount},(e,t)=>`<option value="${t}"${this.bodyTeam===String(t)?` selected`:``}>${a[t]?.name??`Team ${t+1}`}</option>`).join(``)}
      </select>`;return`
      <div class="dev-toolbar">
        <input class="dev-search" type="search" placeholder="Filter by name…" value="${f(this.bodyQuery)}" aria-label="Filter bodies by name" />
        ${i}
        <span class="dev-hint" data-live="body-count">${n.length}</span>
      </div>
      ${r||`<p class="dev-empty">No bodies match. Start a match or clear the filter.</p>`}
      <p class="dev-hint">Click a body to drive it with your mouse and keys. The AI stops until you release it or take another body.</p>`}playerRow(e){let t=a[e.team]?.css??`#888`,n=e.mine?`controlled`:e.bot===null?e.eliminated?`out`:`human`:`${e.role??`bot`} · bot ${e.bot}`,r=e.kills>0?` · ${e.kills} kill${e.kills===1?``:`s`}`:``,i=(e.alive?`${Math.round(e.health)} hp`:e.eliminated?`out`:`dead`)+r,o=e.bot===null?``:`<select class="dev-persona${e.forced?` forced`:``}" data-persona="${e.id}" title="${f(e.personaAbout)}">
          <option value=""${e.forced?``:` selected`}>auto${e.forced?``:`: ${f(e.persona)}`}</option>
          ${s.map(t=>`<option value="${t.id}"${t.id===e.forced?` selected`:``}>${f(t.name)}</option>`).join(``)}
        </select>`;return`<div class="dev-player" data-body-row data-name="${f(e.name.toLowerCase())}">
      <button type="button" class="dev-take${e.mine?` on`:``}" data-act="take" data-id="${e.id}" title="Take control of ${f(e.name)}">
        <i style="background:${t}"></i>
        <span class="dev-player-name">${f(e.name)}</span>
        <span class="dev-player-tag">${f(n)}</span>
        <span class="dev-player-hp${e.alive&&e.health<=6?` low`:``}">${i}</span>
      </button>
      ${o}
    </div>`}cheatsHTML(e){let t=e.purse??{iron:0,gold:0,diamonds:0,emeralds:0},n=(e,n,r)=>`<label class="dev-res"><span>${n}</span><input class="dev-res-input" type="number" min="0"${r===void 0?``:` max="${r}"`} step="1" value="${t[e]}" data-res="${e}" /></label>`,r=(e,t,n)=>`<button type="button" class="dev-btn tall" data-act="kit" data-kit="${e}"><b>${t}</b><small>${n}</small></button>`,i=[1,8,64].map(e=>`<button type="button" class="dev-btn tiny${this.giveAmount===e?` on`:``}" data-act="amount" data-amount="${e}">×${e}</button>`).join(``),a=Object.keys(c).map(e=>{let t=c[e];return`<button type="button" class="dev-item" data-act="item" data-item="${e}" title="Give ${f(t.name)}"><i style="background:${t.color}"></i><span>${f(t.name)}</span></button>`}).join(``);return`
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
      </section>`}botsHTML(t,n){let r=this.hooks.skill(),i=n.filter(e=>e.bot!==null),o=n.filter(e=>e.forced!==null).length,c=[1,25,60,95,100].map(e=>`<button type="button" class="dev-btn${r===e?` on`:``}" data-act="preset" data-skill="${e}">${e===1?`1`:e===100?`100`:e}</button>`).join(``),l=s.map(e=>{let t=i.filter(t=>t.persona===e.name).length;return`<div class="dev-mix"><div><b>${f(e.name)}</b><span>${t}</span></div><small>${f(e.about)}</small></div>`}).join(``),u=Array.from({length:t.teamCount},(e,t)=>`<button type="button" class="dev-btn" data-act="addbot" data-team="${t}"><i class="dev-inline-dot" style="background:${a[t]?.css??`#888`}"></i>+ ${a[t]?.name??`Team ${t+1}`}</button>`).join(``);return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Bot skill</h4><span class="dev-value"><b id="dev-skill-value">${r}</b> · <span id="dev-skill-word">${e(r)}</span></span></div>
        <input class="dev-range" type="range" min="1" max="100" step="1" value="${r}" aria-label="Bot skill" />
        <div class="dev-btn-row">${c}</div>
        <p class="dev-hint">1 helpless · 25 easy · 60 normal · 95 hard · 100 impossible. Moves every bot at once.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Add a bot</h4><span class="dev-hint">${t.bots} on the field</span></div>
        <div class="dev-btn-row">${u}</div>
        <p class="dev-hint">Joins at the current skill and gets its own role from the squad planner.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Personality mix</h4><span class="dev-hint">${o} forced</span></div>
        <div class="dev-mix-list">${l}</div>
        <div class="dev-btn-row"><button type="button" class="dev-btn" data-act="clear-personas" ${o===0?`disabled`:``}>Clear forced personalities</button></div>
        <p class="dev-hint">A bot's personality comes from its id. Forcing one from the Bodies tab changes its job until you clear it.</p>
      </section>`}teamsHTML(e){return e.skywars?`<section class="dev-card">
        <div class="dev-card-head"><h4>SkyWars has no team upgrades</h4></div>
        <p class="dev-hint">SkyWars has no shop, generators or beds, so there are no upgrades, traps or beds to set. Use Cheats to hand your body any item, or Bodies to take control of a bot.</p>
      </section>`:`${Array.from({length:e.teamCount},(o,s)=>{let c=e.upgrades[s],l=e.beds[s],u=i.map(e=>{let t=n(c,e.id),i=(t,n,r)=>`<button type="button" class="dev-step" data-act="up-step" data-team="${s}" data-up="${e.id}" data-delta="${t}" ${r?`disabled`:``} aria-label="${n}">${t<0?`−`:`+`}</button>`;return`<div class="dev-up-row">
          <span class="dev-up-name">${f(e.name)}</span>
          <span class="dev-up-status">${f(r(c,e.id))}</span>
          <span class="dev-stepper">${i(-1,`Lower ${e.name}`,t<=0)}<b>${t}/${e.max}</b>${i(1,`Raise ${e.name}`,t>=e.max)}</span>
        </div>`}).join(``),p=t.map(e=>{let t=c.traps.includes(e.id);return`<button type="button" class="dev-trap${t?` on`:``}" data-act="trap-toggle" data-team="${s}" data-trap="${e.id}" title="${f(e.description)}" aria-pressed="${t}">${f(e.name)}</button>`}).join(``),m=c.traps.length<3?` · next ${d(c.traps.length)}◆`:``;return`<section class="dev-card dev-team-card">
        <div class="dev-card-head">
          <h4><i class="dev-inline-dot" style="background:${a[s]?.css??`#888`}"></i>${a[s]?.name??`Team ${s+1}`}</h4>
          <span class="dev-team-actions">
            <button type="button" class="dev-btn tiny" data-act="all-up" data-team="${s}">Max</button>
            <button type="button" class="dev-btn tiny" data-act="reset-up" data-team="${s}">Clear</button>
            <button type="button" class="dev-btn tiny ${l?`on`:`danger`}" data-act="bed-toggle" data-team="${s}">${l?`Bed up`:`Bed out`}</button>
          </span>
        </div>
        <div class="dev-up-list">${u}</div>
        <div class="dev-card-head sub"><h4>Traps</h4><span class="dev-hint">${c.traps.length}/3 queued${m}</span></div>
        <div class="dev-traps">${p}</div>
      </section>`}).join(``)}<p class="dev-hint">Upgrades and beds change this page's match only. Max fills every upgrade to its top level and queues three traps.</p>`}filterBodies(){let e=this.bodyQuery.trim().toLowerCase();this.el.querySelectorAll(`[data-body-row]`).forEach(t=>{t.hidden=e!==``&&!(t.dataset.name??``).includes(e)});let t=[...this.el.querySelectorAll(`[data-body-row]`)].filter(e=>!e.hidden).length;this.setText(`body-count`,String(t))}onClick(t){let r=t.target.closest(`button`);if(!r||!this.el.contains(r))return;let i=r.dataset;if(i.tab)this.tab=i.tab,this.draw();else if(i.act===`cheat`&&i.cheat){let e=i.cheat;this.cheats[e]=!this.cheats[e],r.classList.toggle(`on`,this.cheats[e]),r.setAttribute(`aria-pressed`,String(this.cheats[e])),this.flash(`${i.cheat} ${this.cheats[e]?`on`:`off`}`)}else switch(i.act){case`hide`:this.hide();return;case`forget`:this.forget();return;case`refresh`:this.draw();return;case`take`:this.hooks.control(Number(i.id)),this.flash(`Controlling body ${i.id}`),this.draw();return;case`release`:this.hooks.release(),this.flash(`Body released`),this.draw();return;case`kit`:{let e=i.kit;this.hooks.give(e),this.flash(`Gave ${e} kit`);return}case`apply-res`:{let e={iron:0,gold:0,diamonds:0,emeralds:0};this.el.querySelectorAll(`.dev-res-input`).forEach(t=>{let n=t.dataset.res,r=Math.max(0,Math.round(Number(t.value)||0));e[n]=n===`diamonds`||n===`emeralds`?Math.min(99,r):r,t.value=String(e[n])}),this.hooks.setResources(e),this.flash(`Resources set`);return}case`max-res`:this.hooks.setResources({iron:120,gold:99,diamonds:99,emeralds:99}),this.flash(`Resources filled`),this.draw();return;case`amount`:this.giveAmount=Number(i.amount)||1,this.draw();return;case`item`:{let e=i.item,t=this.giveAmount;this.hooks.giveItem(e,t),this.flash(`Gave ${c[e].name} ×${t}`);return}case`preset`:{let t=Number(i.skill);this.hooks.setSkill(t),this.draw(),this.flash(`Bot skill ${t} · ${e(t)}`);return}case`addbot`:{let e=Number(i.team);this.hooks.addBot(e),this.flash(`Added a bot to ${a[e]?.name??`team ${e+1}`}`),this.draw();return}case`clear-personas`:this.hooks.clearPersonas(),this.flash(`Forced personalities cleared`),this.draw();return;case`skip`:{let e=Number(i.seconds)||0;this.hooks.skip(e),this.flash(`Skipped ${e} s`),this.draw();return}case`sudden-death`:this.hooks.suddenDeath(),this.flash(`Sudden death started`),this.draw();return;case`heal`:this.hooks.heal(),this.flash(`Body healed`);return;case`clear-placed`:this.hooks.clearPlaced(),this.flash(`Placed blocks cleared`);return;case`up-step`:{let e=Number(i.team),t=i.up,r=n(this.hooks.status().upgrades[e],t)+Number(i.delta);this.hooks.setUpgrade(e,t,r),this.draw();return}case`trap-toggle`:{let e=Number(i.team),t=i.trap,n=!this.hooks.status().upgrades[e].traps.includes(t);this.hooks.setTrap(e,t,n),this.draw();return}case`all-up`:this.hooks.giveAllUpgrades(Number(i.team)),this.draw();return;case`reset-up`:this.hooks.resetUpgrades(Number(i.team)),this.draw();return;case`bed-toggle`:{let e=Number(i.team),t=!this.hooks.status().beds[e];this.hooks.setBed(e,t),this.draw();return}}}onChange(e){let t=e.target;if(t instanceof HTMLSelectElement&&t.classList.contains(`dev-persona`)){let e=s.find(e=>e.id===t.value)?.id??null;this.hooks.setPersona(Number(t.dataset.persona),e),this.flash(e?`Forced ${e}`:`Personality restored to auto`),this.draw()}else t instanceof HTMLSelectElement&&t.hasAttribute(`data-body-team`)&&(this.bodyTeam=t.value,this.draw())}onInput(t){let n=t.target;if(n instanceof HTMLInputElement&&n.classList.contains(`dev-range`)){let t=Math.max(1,Math.min(100,Math.round(Number(n.value)||1)));this.hooks.setSkill(t);let r=this.el.querySelector(`#dev-skill-value`),i=this.el.querySelector(`#dev-skill-word`);r&&(r.textContent=String(t)),i&&(i.textContent=e(t)),this.el.querySelectorAll(`[data-act="preset"]`).forEach(e=>e.classList.toggle(`on`,Number(e.dataset.skill)===t))}else n instanceof HTMLInputElement&&n.classList.contains(`dev-search`)&&(this.bodyQuery=n.value,this.filterBodies())}};export{y as Dev};