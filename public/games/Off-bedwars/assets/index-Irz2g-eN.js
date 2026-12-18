(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{name:`Red`,color:14238531,css:`#d94343`},{name:`Blue`,color:4157401,css:`#3f6fd9`},{name:`Green`,color:4698186,css:`#47b04a`},{name:`Yellow`,color:14729786,css:`#e0c23a`}];function t(t,n){let r=e[n]?.name??`Team ${n+1}`;return typeof t==`string`&&t.replace(/[^A-Za-z0-9 _-]/g,``).trim().slice(0,12)||r}function n(n){let r=Array.isArray(n)?n:[];return e.map((e,n)=>t(r[n],n))}var r=21+e.length,i=r+e.length,a=i+1,o=a+1,s=o+1,c=s+1,l=c+1,u=l+1,d=u+1,f=d+1,p=f+1,m=p+1,h=[{name:`air`,color:0,solid:!1,height:0},{name:`grass`,color:6995525,solid:!0,height:1},{name:`dirt`,color:9067062,solid:!0,height:1},{name:`stone`,color:9211796,solid:!0,height:1},{name:`planks`,color:12093775,solid:!0,height:1},{name:`generator`,color:15660282,solid:!0,height:1},{name:`sand`,color:14207370,solid:!0,height:1},{name:`clay`,color:11561544,solid:!0,height:1},{name:`snow`,color:16054267,solid:!0,height:1},{name:`ice`,color:8831972,solid:!0,height:1},{name:`moss`,color:6262602,solid:!0,height:1},{name:`basalt`,color:4934228,solid:!0,height:1},{name:`obsidian`,color:2366003,solid:!0,height:1},{name:`tnt`,color:13645866,solid:!0,height:1},{name:`gold generator`,color:16761375,solid:!0,height:1},{name:`diamond generator`,color:4843234,solid:!0,height:1},{name:`emerald generator`,color:3137658,solid:!0,height:1},{name:`iron marker`,color:16251903,solid:!1,height:1},{name:`gold marker`,color:16768341,solid:!1,height:1},{name:`diamond marker`,color:9436408,solid:!1,height:1},{name:`emerald marker`,color:9306048,solid:!1,height:1},...e.map(e=>({name:`${e.name.toLowerCase()} wool`,color:e.color,solid:!0,height:1})),...e.map(e=>({name:`${e.name.toLowerCase()} bed`,color:e.color,solid:!0,height:.5625})),{name:`island shop`,color:11561727,solid:!0,height:1},{name:`blast-proof glass`,color:11132159,solid:!0,height:1},{name:`ladder`,color:12884572,solid:!1,height:.99},{name:`endstone`,color:15328418,solid:!0,height:1},{name:`water`,color:4159204,solid:!1,height:.85},{name:`sponge`,color:15255610,solid:!0,height:1},{name:`netherrack`,color:8007471,solid:!0,height:1},{name:`soul sand`,color:5914931,solid:!0,height:1},{name:`glowstone`,color:15909724,solid:!0,height:1},{name:`chest`,color:13208124,solid:!0,height:.875},{name:`ender chest`,color:2984586,solid:!0,height:.875}];function g(e){return h[e]??h[0]}function _(t){return t>=r&&t<r+e.length?t-r:-1}function v(e){return g(e).height===1}var y=.24,b=1.3,x=.3,S=.546,C=.42,w=.1,T=.08,E=.98,D=.02,O=.026,k=.91,A=.6,ee=1.8,te=1.5,j=1.62,ne=1.27,re=3.5,ie=.25,ae=[22,18,14,11],oe=[1200,600,400,240],se=1.5,ce=.45,le=.36,ue=.25,de=12e3,fe=.25,pe=.5,me=[600,460,240],he=[1300,1e3,700];Math.round(de/3),Math.round(2*de/3);var ge=2.6,_e=.8,ve=.01,ye=1.45,be=1.3,xe=1200,Se=1.5,Ce=.02,we=1.1,Te=.035,M=1200;function Ee(e=9){return Array(e).fill(null)}function De(e){return e.map(e=>e?{item:e.item,count:e.count}:null)}var N={wood_sword:{name:`Wooden sword`,color:`#b8894f`,damage:4},stone_sword:{name:`Stone sword`,color:`#8c8f94`,damage:5},iron_sword:{name:`Iron sword`,color:`#dbe1e8`,damage:6},diamond_sword:{name:`Diamond sword`,color:`#5fe0d8`,damage:7},knockback_stick:{name:`Knockback stick`,color:`#b8894f`,damage:1,knockback:.9},wool:{name:`Wool`,color:`#f2f2f2`,block:`team`},planks:{name:`Wood`,color:`#b8894f`,block:4},clay:{name:`Hardened clay`,color:`#b06a48`,block:7},glass:{name:`Blast-proof glass`,color:`#a9dcff`,block:a},endstone:{name:`Endstone`,color:`#e9e4a2`,block:s},obsidian:{name:`Obsidian`,color:`#241a33`,block:12},ladder:{name:`Ladders`,color:`#c49a5c`,block:o},sponge:{name:`Sponge`,color:`#e8c83a`,block:l},apple:{name:`Golden apple`,color:`#f0c419`,heal:8},speed_potion:{name:`Speed II potion`,color:`#4fd0c0`,use:`speed`},jump_potion:{name:`Jump Boost V potion`,color:`#8bd450`,use:`jump`},invisibility_potion:{name:`Invisibility potion`,color:`#b8c6ff`,use:`invisibility`},chain_armor:{name:`Chain armor`,color:`#aeb6c2`,armor:.16},iron_armor:{name:`Iron armor`,color:`#cfd6df`,armor:.25},diamond_armor:{name:`Diamond armor`,color:`#5fe0d8`,armor:.4},fireball:{name:`Fireball`,color:`#ff8a2b`,use:`fireball`},tnt:{name:`TNT`,color:`#d0382a`,use:`tnt`},ender_pearl:{name:`Ender pearl`,color:`#4f8f8f`,use:`pearl`},water_bucket:{name:`Water bucket`,color:`#3f76e4`,use:`water`},bridge_egg:{name:`Bridge egg`,color:`#e8e0c0`,use:`bridge_egg`},magic_milk:{name:`Magic milk`,color:`#f4f7fb`,use:`milk`},bed_bug:{name:`Bed bug`,color:`#7a4fa0`,use:`bed_bug`},iron_golem:{name:`Iron golem`,color:`#b9c0c4`,use:`golem`},pop_up_tower:{name:`Pop-up tower`,color:`#d6b06a`,use:`tower`},wooden_axe:{name:`Wooden axe`,color:`#b8894f`,tool:`axe`,tier:1,damage:3},stone_axe:{name:`Stone axe`,color:`#8c8f94`,tool:`axe`,tier:2,damage:4},iron_axe:{name:`Iron axe`,color:`#dbe1e8`,tool:`axe`,tier:3,damage:5},diamond_axe:{name:`Diamond axe`,color:`#5fe0d8`,tool:`axe`,tier:4,damage:6},wooden_pickaxe:{name:`Wooden pickaxe`,color:`#b8894f`,tool:`pickaxe`,tier:1},iron_pickaxe:{name:`Iron pickaxe`,color:`#dbe1e8`,tool:`pickaxe`,tier:2},golden_pickaxe:{name:`Golden pickaxe`,color:`#f0c419`,tool:`pickaxe`,tier:3},diamond_pickaxe:{name:`Diamond pickaxe`,color:`#5fe0d8`,tool:`pickaxe`,tier:4},shears:{name:`Shears`,color:`#c9d2da`,tool:`shears`},bow:{name:`Bow`,color:`#b8894f`,ranged:{power:0,punch:!1}},power_bow:{name:`Power I bow`,color:`#e0b36a`,ranged:{power:1,punch:!1}},punch_bow:{name:`Power I Punch I bow`,color:`#e8a24a`,ranged:{power:1,punch:!0}},arrows:{name:`Arrows`,color:`#d9d9d9`}};function P(e){return e<=2?`solo`:`team`}function Oe(e,t){return(typeof t==`number`?P(t):t)===`team`&&e.teamPrice!==void 0?e.teamPrice:e.price}var F=[{item:`wool`,count:16,price:4,currency:`iron`,category:`Blocks`},{item:`planks`,count:16,price:4,currency:`gold`,category:`Blocks`},{item:`clay`,count:16,price:12,currency:`iron`,category:`Blocks`},{item:`glass`,count:4,price:12,currency:`iron`,category:`Blocks`},{item:`endstone`,count:12,price:24,currency:`iron`,category:`Blocks`},{item:`ladder`,count:8,price:4,currency:`iron`,category:`Blocks`},{item:`obsidian`,count:4,price:4,currency:`emerald`,category:`Blocks`},{item:`sponge`,count:1,price:4,currency:`gold`,category:`Blocks`},{item:`stone_sword`,count:1,price:10,currency:`iron`,category:`Melee`},{item:`iron_sword`,count:1,price:7,currency:`gold`,category:`Melee`},{item:`diamond_sword`,count:1,price:4,teamPrice:3,currency:`emerald`,category:`Melee`},{item:`knockback_stick`,count:1,price:5,currency:`gold`,category:`Melee`},{item:`chain_armor`,count:1,price:24,currency:`iron`,category:`Armor`},{item:`iron_armor`,count:1,price:12,currency:`gold`,category:`Armor`},{item:`diamond_armor`,count:1,price:6,currency:`emerald`,category:`Armor`},{item:`shears`,count:1,price:20,currency:`iron`,category:`Tools`},{item:`wooden_axe`,count:1,price:10,currency:`iron`,category:`Tools`},{item:`stone_axe`,count:1,price:10,currency:`iron`,category:`Tools`},{item:`iron_axe`,count:1,price:3,currency:`gold`,category:`Tools`},{item:`diamond_axe`,count:1,price:6,currency:`gold`,category:`Tools`},{item:`wooden_pickaxe`,count:1,price:10,currency:`iron`,category:`Tools`},{item:`iron_pickaxe`,count:1,price:10,currency:`iron`,category:`Tools`},{item:`golden_pickaxe`,count:1,price:3,currency:`gold`,category:`Tools`},{item:`diamond_pickaxe`,count:1,price:6,currency:`gold`,category:`Tools`},{item:`bow`,count:1,price:12,currency:`gold`,category:`Ranged`},{item:`power_bow`,count:1,price:20,currency:`gold`,category:`Ranged`},{item:`punch_bow`,count:1,price:6,currency:`emerald`,category:`Ranged`},{item:`arrows`,count:6,price:2,currency:`gold`,category:`Ranged`},{item:`speed_potion`,count:1,price:1,currency:`emerald`,category:`Items`},{item:`jump_potion`,count:1,price:1,currency:`emerald`,category:`Items`},{item:`invisibility_potion`,count:1,price:2,currency:`emerald`,category:`Items`},{item:`apple`,count:1,price:3,currency:`gold`,category:`Items`},{item:`bed_bug`,count:1,price:24,currency:`iron`,category:`Items`},{item:`iron_golem`,count:1,price:120,currency:`iron`,category:`Items`},{item:`fireball`,count:1,price:40,currency:`iron`,category:`Items`},{item:`tnt`,count:1,price:4,teamPrice:8,currency:`gold`,category:`Items`},{item:`ender_pearl`,count:1,price:4,currency:`emerald`,category:`Items`},{item:`water_bucket`,count:1,price:2,teamPrice:3,currency:`gold`,category:`Items`},{item:`bridge_egg`,count:1,price:1,currency:`emerald`,category:`Items`},{item:`magic_milk`,count:1,price:4,currency:`gold`,category:`Items`},{item:`pop_up_tower`,count:1,price:24,currency:`iron`,category:`Items`}],I=[`wool`,`stone_sword`,`chain_armor`,`apple`,`fireball`,`wooden_pickaxe`];function L(e){return F.findIndex(t=>t.item===e)}function ke(t){return t>=21&&t<21+e.length?`wool`:t===4?`planks`:t===7?`clay`:t===a?`glass`:t===s?`endstone`:t===o?`ladder`:t===12?`obsidian`:t===13?`tnt`:t===l?`sponge`:null}function Ae(){let e=Array(9).fill(null);return e[0]={item:`wood_sword`,count:1},e}function je(e,t,n){let r=N[t],i=!r.damage&&!r.tool&&!r.ranged&&!r.armor?e.find(e=>e?.item===t&&e.count+n<=64):void 0;if(i)return i.count+=n,!0;let a=e.indexOf(null);return a<0?!1:(e[a]={item:t,count:n},!0)}function Me(e,t){let n=e[t];n&&(n.count--,n.count<=0&&(e[t]=null))}function Ne(e,t){let n=N[e].block;return n===void 0?null:n===`team`?21+t:n}var Pe={forward:0,strafe:0,jump:!1,sneak:!1,sprint:!1,yaw:0,pitch:0};function Fe(e,t,n){return{x:e,y:t,z:n,vx:0,vy:0,vz:0,yaw:0,pitch:0,onGround:!1,sneaking:!1,sprinting:!1,fallDistance:0,coyote:0,speedBoost:1,jumpBoost:1,noGravity:!1}}var Ie=1e-7,Le=.36;function Re(e,t,n,r){let i=A/2;return[e-i,t,n-i,e+i,t+(r?te:ee),n+i]}function ze(e){return e?ne:j}function Be(e,t){return e[0]<t[3]&&e[3]>t[0]&&e[1]<t[4]&&e[4]>t[1]&&e[2]<t[5]&&e[5]>t[2]}function Ve(e,t){for(let n=Math.floor(t[1]);n<=Math.floor(t[4]-Ie);n++)for(let r=Math.floor(t[2]);r<=Math.floor(t[5]-Ie);r++)for(let i=Math.floor(t[0]);i<=Math.floor(t[3]-Ie);i++)if(e.get(i,n,r)===o)return!0;return!1}function He(e,t,n,r){return[e[0]+t,e[1]+n,e[2]+r,e[3]+t,e[4]+n,e[5]+r]}function Ue(e,t,n){for(let r=Math.floor(t[1]);r<=Math.floor(t[4]-Ie);r++)for(let i=Math.floor(t[2]);i<=Math.floor(t[5]-Ie);i++)for(let a=Math.floor(t[0]);a<=Math.floor(t[3]-Ie);a++){let t=g(e.get(a,r,i));t.solid&&n([a,r,i,a+1,r+t.height,i+1])}}function We(e,t){let n=!1;return Ue(e,t,e=>{Be(t,e)&&(n=!0)}),n}function Ge(e,t,n,r){if(r===0)return 0;let i=[...t];return r>0?i[n+3]+=r:i[n]+=r,Ue(e,i,e=>{for(let r=0;r<3;r++)if(r!==n&&!(t[r]<e[r+3]&&t[r+3]>e[r]))return;r>0&&t[n+3]<=e[n]+Ie?r=Math.min(r,e[n]-t[n+3]):r<0&&t[n]>=e[n+3]-Ie&&(r=Math.max(r,e[n+3]-t[n]))}),r}function Ke(e){return[-Math.sin(e),-Math.cos(e)]}function qe(e,t){let n=Math.cos(t);return[-Math.sin(e)*n,Math.sin(t),-Math.cos(e)*n]}function Je(e,t,n){t.yaw=n.yaw,t.pitch=n.pitch,t.sneaking=n.sneak||t.sneaking&&We(e,Re(t.x,t.y,t.z,!1));let r=Math.max(-1,Math.min(1,n.forward)),i=Math.max(-1,Math.min(1,n.strafe));n.sprint&&r>0&&!t.sneaking&&(t.sprinting=!0),(r<=0||t.sneaking)&&(t.sprinting=!1);let[a,o]=Ke(t.yaw),s=a*r-o*i,c=o*r+a*i,l=Math.hypot(s,c);if(l>1&&(s/=l,c/=l),t.onGround){let e=y*t.speedBoost;t.sprinting&&(e*=b),t.sneaking&&!t.noGravity&&(e*=x),t.vx=t.vx*S+s*e*(1-S),t.vz=t.vz*S+c*e*(1-S)}else{let e=(t.sprinting?O:D)*(t.sneaking?x:1);t.vx=t.vx*k+s*e,t.vz=t.vz*k+c*e}t.noGravity?t.vy=n.jump?Le:n.sneak?-.36:0:n.jump&&(t.onGround||t.coyote>0)&&(t.vy=C*t.jumpBoost,t.coyote=0,t.sprinting&&(t.vx+=a*w,t.vz+=o*w));let u=Ve(e,Re(t.x,t.y,t.z,t.sneaking));u&&(t.vy=n.jump?.2:n.sneak?-.2:0);let d=Re(t.x,t.y,t.z,t.sneaking),f=t.vx,p=t.vz;t.sneaking&&t.onGround&&([f,p]=Ye(e,d,f,p));let m=t.vy,h=f,g=p,_=Ge(e,d,1,m);d=He(d,0,_,0),f=Ge(e,d,0,f),d=He(d,f,0,0),p=Ge(e,d,2,p),t.x+=f,t.y+=_,t.z+=p,t.onGround=m<0&&_!==m,_!==m&&(t.vy=0);let v=f!==h||p!==g;f!==h&&(t.vx=0),p!==g&&(t.vz=0),v&&(t.sprinting=!1);let A=0;return t.noGravity?(t.fallDistance=0,t.coyote=3):u?(t.fallDistance=0,t.coyote=0):t.onGround?(t.fallDistance>4&&(A=Math.ceil(t.fallDistance-4)),t.fallDistance=0,t.coyote=3):(_<0&&(t.fallDistance-=_),t.coyote>0&&t.vy<=0&&t.coyote--),!t.noGravity&&!u&&(t.vy=(t.vy-T)*E),Math.abs(t.vx)<.003&&(t.vx=0),Math.abs(t.vz)<.003&&(t.vz=0),{fallDamage:A,blocked:v}}function Ye(e,t,n,r){let i=.05,a=(n,r)=>!We(e,He(t,n,-.6,r)),o=e=>Math.abs(e)<i?0:e-Math.sign(e)*i;for(;n!==0&&a(n,0);)n=o(n);for(;r!==0&&a(0,r);)r=o(r);for(;n!==0&&r!==0&&a(n,r);)n=o(n),r=o(r);return[n,r]}function Xe(e,t,n,r){let i=0,a=r,o=[0,0,0];for(let r=0;r<3;r++){if(Math.abs(t[r])<1e-12){if(e[r]<n[r]||e[r]>n[r+3])return null;continue}let s=(n[r]-e[r])/t[r],c=(n[r+3]-e[r])/t[r],l=-1;if(s>c&&([s,c]=[c,s],l=1),s>i&&(i=s,o.fill(0),o[r]=l),a=Math.min(a,c),i>a)return null}return{distance:i,face:o}}function Ze(e,t,n,r){let i=t.map(Math.floor),a=n.map(e=>e>0?1:e<0?-1:0),o=n.map(e=>e===0?1/0:Math.abs(1/e)),s=n.map((e,n)=>e===0?1/0:((e>0?i[n]+1:i[n])-t[n])/e);for(let c=0;c<256;c++){let[c,l,u]=i,d=e.get(c,l,u),f=d===0?null:g(d);if(f&&f.solid){let e=Xe(t,n,[c,l,u,c+1,l+f.height,u+1],r);if(e)return{x:c,y:l,z:u,...e}}let p=s[0]<s[1]?s[0]<s[2]?0:2:s[1]<s[2]?1:2;if(s[p]>r)return null;i[p]+=a[p],s[p]+=o[p]}return null}function Qe(){return{sharpness:!1,protection:0,haste:0,forge:0,healPool:!1,traps:[]}}var $e=[{id:`sharpness`,name:`Sharpness`,description:`Your team swords hit 1 harder.`,max:1,solo:[4],team:[8]},{id:`protection`,name:`Protection`,description:`Each level cuts incoming damage by 4%.`,max:4,solo:[2,4,8,16],team:[5,10,20,30]},{id:`haste`,name:`Haste`,description:`Each level breaks blocks 20% faster.`,max:2,solo:[2,4],team:[4,6]},{id:`forge`,name:`Forge`,description:`Faster iron and gold; Emerald and Molten Forge also make emeralds at your base.`,max:4,solo:[2,4,6,8],team:[4,8,12,16]},{id:`heal_pool`,name:`Heal Pool`,description:`You and your team heal 1 health a second at your base.`,max:1,solo:[1],team:[3]}],et=[`Forge`,`Iron Forge`,`Gold Forge`,`Emerald Forge`,`Molten Forge`],tt=[{id:`its_a_trap`,name:`It's a Trap!`,description:`The enemy at your base is slowed for 8 seconds.`},{id:`counter`,name:`Counter-Offensive`,description:`Your team gets Speed and Jump for 15 seconds.`},{id:`alarm`,name:`Alarm`,description:`Your team is warned as soon as an enemy reaches the island.`},{id:`miner_fatigue`,name:`Miner Fatigue`,description:`The enemy at your base breaks blocks three times slower for 10 seconds.`}],nt=[1,2,4];function rt(e){return e>2}function it(e,t,n){return t>=e.max?1/0:(rt(n)?e.team:e.solo)[t]}function at(e){return nt[Math.min(e,nt.length-1)]}function ot(e,t){return t===`sharpness`?+!!e.sharpness:t===`heal_pool`?+!!e.healPool:e[t]}function st(e,t){let n=ot(e,t);return t===`sharpness`?n?`Sharpness I`:`Not bought`:t===`protection`?n?`Protection ${`I`.repeat(n)}`:`Not bought`:t===`haste`?n?`Haste ${`I`.repeat(n)}`:`Not bought`:t===`forge`?n?et[n]:`Not bought`:n?`On`:`Not bought`}var ct=[1,1.5,2,2,3],lt=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function ut(e){let t=N[e];return!!t.damage&&!t.tool&&!t.knockback}function dt(e){return[e.x,e.y+ze(e.sneaking),e.z]}function ft(e,t,n,r){let[i,a,o]=dt(e);return Math.hypot(t+.5-i,n+.5-a,r+.5-o)<=5+ie}function pt(e,t,n,r,i){let a=t.inv[t.selected],o=a?Ne(a.item,t.team):null,s=e.world,u=s.get(n,r,i);if(!t.alive||o===null||!s.inBounds(n,r,i)||u!==0&&u!==c||!ft(t,n,r,i)||!lt.some(([e,t,a])=>s.isSolid(n+e,r+t,i+a)))return!1;let d=[n,r,i,n+1,r+1,i+1];for(let t of e.players.values())if(t.alive&&Be(d,Re(t.x,t.y,t.z,t.sneaking)))return!1;return e.setBlock(n,r,i,o,!0),o===l&&e.absorbWaterAround(n,r,i,4)>0&&e.say(`Sponge soaked up the water`,`info`,t.id),Me(t.inv,t.selected),t.swingTick=e.tickCount,!0}function mt(e,t,n,r){return e.world.isPlaced(t,n,r)}function ht(t,n,r=!1){if(_(t)>=0)return r?1:8;if(t===12){let e=n?N[n]:void 0;return e?.tool===`pickaxe`?oe[Math.min(3,Math.max(0,(e.tier??1)-1))]:1/0}if(t>=21&&t<21+e.length)return n===`shears`?5:24;if(t===4||t===o){let e=n?N[n]:void 0;return e?.tool===`axe`?ae[Math.min(3,Math.max(0,(e.tier??1)-1))]:30}return 8}function gt(e,t,n){if(e.oneHitBeds&&_(n)>=0)return 1;let r=ht(n,t.inv[t.selected]?.item??null);if(!Number.isFinite(r))return 1/0;let i=r,a=e.upgrades[t.team]?.haste??0;return a>0&&(i/=1+.2*a),e.tickCount<t.fatigueUntil&&(i*=3),Math.ceil(i)}function _t(e,t,n,r){let i=e.map;for(let a=0;a<e.teamCount;a++){let e=i.chests[a];if(e&&e[0]===t&&e[1]===n&&e[2]===r)return{team:a,kind:`team`};let o=i.enderChests[a];if(o&&o[0]===t&&o[1]===n&&o[2]===r)return{team:a,kind:`ender`}}return null}function vt(e,t,n){let r=(n===`team`?e.map.chests:e.map.enderChests)[t.team];return r?Math.hypot(t.x-(r[0]+.5),t.y-(r[1]+.5),t.z-(r[2]+.5))<=7:!1}function yt(e,t,n,r,i){if(!t.alive||!n||!r||n.where===r.where&&n.index===r.index||(n.where===`team`||r.where===`team`)&&!vt(e,t,`team`)||(n.where===`ender`||r.where===`ender`)&&!vt(e,t,`ender`))return!1;let a=i===void 0?1/0:Math.max(0,Math.floor(i));if(a<=0)return!1;let o=n=>n===`hotbar`?t.inv:n===`bag`?t.bag:n===`team`?e.teamChests[t.team]??null:t.ender,s=o(n.where),c=o(r.where);if(!s||!c||!Number.isInteger(n.index)||!Number.isInteger(r.index)||n.index<0||n.index>=s.length||r.index<0||r.index>=c.length)return!1;let l=s[n.index];if(!l)return!1;let u=c[r.index];if(!u){let e=Math.min(l.count,a);return c[r.index]={item:l.item,count:e},e>=l.count?s[n.index]=null:l.count-=e,!0}let d=N[l.item];if(!d.damage&&!d.tool&&!d.ranged&&!d.armor&&u.item===l.item){let e=Math.min(64-u.count,a);if(e<=0)return!1;let t=Math.min(e,l.count);return u.count+=t,l.count-=t,l.count<=0&&(s[n.index]=null),!0}return a<l.count?!1:(c[r.index]=l,s[n.index]=u,!0)}function bt(e,t,n,r,i){if(!t.alive)return!1;let a=e.world.get(n,r,i);if(a===0||!ft(t,n,r,i))return!1;let o=_(a);if(o>=0){if(o===t.team||e.phase!==`playing`)return!1;let n=e.teamName(o);return e.say(`${n} bed was destroyed by ${t.name}!`,`bed`,void 0,[{text:n,team:o,strong:!0},{text:` bed was destroyed by `},{text:t.name,team:t.team},{text:`!`}],`bed`),t.bedsBroken++,e.bedDestroyed(o),t.swingTick=e.tickCount,!0}if(mt(e,n,r,i)){a===13&&(e.fuses=e.fuses.filter(e=>e.x!==n||e.y!==r||e.z!==i));let o=ke(a);o&&!je(t.inv,o,1)&&e.say(`Your bag is full: the block was lost`,`error`,t.id)}else return!1;return e.setBlock(n,r,i,0),t.swingTick=e.tickCount,!0}function xt(e,t,n){let r=e.players.get(n);if(!r||!t.alive||!r.alive||r.team===t.team||e.phase!==`playing`||e.tickCount-t.lastHitTick<4||r.hurtTicks>0)return!1;let i=dt(t),a=Re(r.x,r.y,r.z,r.sneaking),o=[0,1,2].map(e=>Math.max(a[e],Math.min(a[e+3],i[e])));if(Math.hypot(o[0]-i[0],o[1]-i[1],o[2]-i[2])>3.75)return!1;let s=[r.x-i[0],r.y+1-i[1],r.z-i[2]],c=Math.hypot(s[0],s[1],s[2])||1;if(Ze(e.world,i,s.map(e=>e/c),c))return!1;let l=t.inv[t.selected],u=l?N[l.item]:null,d=!t.onGround&&t.vy<0,f=u?.damage&&!u.tool&&!u.knockback&&e.upgrades[t.team].sharpness?1:0,p=Math.round(((u?.damage||1)+f)*(d?se:1));t.lastHitTick=t.swingTick=e.tickCount,r.hurtTicks=6;let m=r.x-t.x,h=r.z-t.z,g=Math.hypot(m,h)||1,_=(t.sprinting?ce+ue:ce)+(u?.knockback??0);return r.vx=m/g*_,r.vz=h/g*_,r.vy=le,r.onGround=!1,e.hits.push({target:r.id,by:t.id,damage:p,crit:d}),e.damage(r,p,t,`was knocked out`),!0}function St(e){let t=e.kind===`golem`?.5:.3,n=e.kind===`golem`?2.1:.55;return[e.x-t,e.y,e.z-t,e.x+t,e.y+n,e.z+t]}function Ct(e,t,n){let r=e.mobs.find(e=>e.id===n);if(!r||!t.alive||r.team===t.team||e.phase!==`playing`||e.tickCount-t.lastHitTick<4)return!1;let i=dt(t),a=St(r),o=[0,1,2].map(e=>Math.max(a[e],Math.min(a[e+3],i[e])));if(Math.hypot(o[0]-i[0],o[1]-i[1],o[2]-i[2])>3.75)return!1;let s=[r.x-i[0],r.y+.4-i[1],r.z-i[2]],c=Math.hypot(s[0],s[1],s[2])||1;if(Ze(e.world,i,s.map(e=>e/c),c))return!1;let l=t.inv[t.selected],u=l?N[l.item]:null,d=!t.onGround&&t.vy<0,f=u?.damage&&!u.tool&&!u.knockback&&e.upgrades[t.team].sharpness?1:0,p=Math.round(((u?.damage||1)+f)*(d?se:1));return t.lastHitTick=t.swingTick=e.tickCount,e.damageMob(r,p,t),!0}function wt(e){return e.inv.findIndex(e=>e?.item===`arrows`&&e.count>0)}function Tt(e,t){let n=t.inv[t.selected];if(!t.alive||!n)return!1;let r=N[n.item],i=dt(t),a=qe(t.yaw,t.pitch),o=!0;if(r.heal){if(t.health>=20)return!1;t.health=Math.min(20,t.health+r.heal)}else if(r.use===`speed`)t.speedUntil=e.tickCount+900,e.say(`Speed II for 45s`,`info`,t.id);else if(r.use===`jump`)t.jumpUntil=e.tickCount+900,e.say(`Jump Boost V for 45s`,`info`,t.id);else if(r.use===`invisibility`)t.invisUntil=e.tickCount+600,e.say(`Invisible for 30s`,`info`,t.id);else if(r.use===`fireball`)e.projectiles.push({kind:`fireball`,x:i[0]+a[0]*.7,y:i[1]+a[1]*.7,z:i[2]+a[2]*.7,vx:a[0]*_e,vy:a[1]*_e,vz:a[2]*_e,owner:t.id,team:t.team,life:60});else if(r.use===`tnt`){if(!e.tntEnabled)return e.say(`TNT is turned off in this match`,`error`,t.id),!1;let n=Ze(e.world,i,a,5);if(!n)return!1;let r=n.x+n.face[0],o=n.y+n.face[1],s=n.z+n.face[2];if(!e.world.inBounds(r,o,s)||e.world.get(r,o,s)!==0||!ft(t,r,o,s))return!1;e.setBlock(r,o,s,13,!0),e.fuses.push({x:r,y:o,z:s,at:e.tickCount+60,owner:t.id,vy:0,fall:0}),e.say(`TNT lit: run`,`info`,t.id)}else if(r.use===`pearl`)e.projectiles.push({kind:`pearl`,x:i[0]+a[0]*.7,y:i[1]+a[1]*.7,z:i[2]+a[2]*.7,vx:a[0]*we,vy:a[1]*we,vz:a[2]*we,owner:t.id,team:t.team,life:70});else if(r.use===`bridge_egg`)e.projectiles.push({kind:`bridge`,x:i[0]+a[0]*.7,y:i[1]+a[1]*.7,z:i[2]+a[2]*.7,vx:a[0]*.9,vy:a[1]*.9+.08,vz:a[2]*.9,owner:t.id,team:t.team,life:50});else if(r.use===`bed_bug`)e.projectiles.push({kind:`bug`,x:i[0]+a[0]*.7,y:i[1]+a[1]*.7,z:i[2]+a[2]*.7,vx:a[0]*.9,vy:a[1]*.9,vz:a[2]*.9,owner:t.id,team:t.team,life:50});else if(r.use===`golem`){if(!e.spawnMob(`golem`,t.team,t.id,t.x+a[0]*1.5,t.y,t.z+a[2]*1.5))return!1;e.say(`Iron golem summoned`,`info`,t.id)}else if(r.use===`water`){let n=Ze(e.world,i,a,5);if(!n)return!1;let r=n.x+n.face[0],o=n.y+n.face[1],s=n.z+n.face[2];if(!ft(t,r,o,s))return!1;let l=0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let i=r+t,a=s+n;e.world.inBounds(i,o,a)&&e.world.get(i,o,a)===0&&(e.world.isSolid(i,o-1,a)||t===0&&n===0)&&(e.setBlock(i,o,a,c,!0),l++)}if(l===0)return!1;let u=e.absorbWaterAround(r,o,s,4);e.say(u>0?`Sponge soaked up the water`:`Water placed`,`info`,t.id)}else if(r.use===`milk`)t.milkUntil=e.tickCount+xe,t.trapSlowUntil=0,t.fatigueUntil=0,e.say(`Magic milk: traps cannot see you for ${xe/20}s`,`info`,t.id);else if(r.use===`tower`){if(!Et(e,t))return!1}else if(r.ranged){let n=wt(t);if(n<0)return e.say(`No arrows: buy them in the Ranged tab`,`error`,t.id),!1;Me(t.inv,n);let s=r.ranged.power;e.projectiles.push({kind:`arrow`,x:i[0]+a[0]*.7,y:i[1]+a[1]*.7,z:i[2]+a[2]*.7,vx:a[0]*Se,vy:a[1]*Se,vz:a[2]*Se,owner:t.id,team:t.team,life:70,damage:Math.round(6*(1+.25*s)),knockback:r.ranged.punch?.7:.25}),o=!1}else return!1;return o&&Me(t.inv,t.selected),t.swingTick=e.tickCount,!0}function Et(e,t){let n=-Math.sin(t.yaw),r=-Math.cos(t.yaw),i=Math.floor(t.x+n*2),a=Math.floor(t.z+r*2),s=Math.floor(t.y),c=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)if(n===0||r===0)for(let o=0;o<3;o++){let l=i+n,u=s+o,d=a+r;e.world.inBounds(l,u,d)&&e.world.get(l,u,d)===0&&(e.setBlock(l,u,d,21+t.team,!0),c++)}if(c===0)return!1;for(let t=0;t<3;t++){let c=i+Math.round(-n),l=a+Math.round(-r);e.world.inBounds(c,s+t,l)&&e.world.get(c,s+t,l)===0&&e.setBlock(c,s+t,l,o,!0)}return e.say(`Pop-up tower placed`,`info`,t.id),!0}function Dt(e,t,n,r,i,o){e.blasts.push({x:t,y:n,z:r});let s=Math.ceil(i);for(let o=-s;o<=s;o++)for(let c=-s;c<=s;c++)for(let l=-s;l<=s;l++){if(Math.hypot(o,c,l)>i)continue;let s=Math.floor(t)+o,u=Math.floor(n)+c,d=Math.floor(r)+l,f=e.world.get(s,u,d);f!==0&&f!==12&&f!==a&&mt(e,s,u,d)&&e.setBlock(s,u,d,0)}let c=e.players.get(o)??null;for(let a of e.players.values()){if(!a.alive||a.hurtTicks>0)continue;let s=Math.hypot(a.x-t,a.y+.9-n,a.z-r);if(s>i+1.2)continue;let l=Math.max(.15,1-s/(i+1.2)),u=a.x-t,d=a.z-r,f=Math.hypot(u,d)||1;a.vx=u/f*.75*l,a.vz=d/f*.75*l,a.vy=le*1.6*l,a.onGround=!1,a.hurtTicks=6;let p=Math.round(9*l);e.hits.push({target:a.id,by:o,damage:p,crit:!1}),e.damage(a,p,c,`was blown up`)}}function Ot(e,t,n){let r=F[n];if(!r||!t.alive)return!1;let i=N[r.item];if(r.item===`tnt`&&!e.tntEnabled)return e.say(`TNT is turned off in this match`,`error`,t.id),!1;let a=Oe(r,e.teamCount);if((r.currency===`gold`?t.gold:r.currency===`emerald`?t.emeralds:t.iron)<a)return e.say(`Need ${a} ${r.currency} for ${i.name}`,`error`,t.id),!1;let o=r.count,s=ut(r.item);if(i.armor){if(t.armor>=i.armor)return e.say(`You are already wearing that armour or better`,`error`,t.id),!1;t.armor=i.armor,t.armorItem=r.item,t.permanentArmor=!0}else if(s){let e=t.inv[t.selected]&&ut(t.inv[t.selected].item)?t.selected:t.inv.findIndex(e=>e?.item===`wood_sword`);e<0&&(e=t.inv.indexOf(null)),e<0&&(e=t.selected),t.inv[e]={item:r.item,count:1},t.selected=e}else{let n=Ne(r.item,t.team)===null?r.count:Math.max(1,Math.round(r.count*e.blockMultiplier));if(!je(t.inv,r.item,n))return e.say(`Your hotbar is full`,`error`,t.id),!1;o=n}return i.tool&&!t.tools.includes(r.item)&&t.tools.push(r.item),r.currency===`emerald`?t.emeralds-=a:r.currency===`gold`?t.gold-=a:t.iron-=a,e.say(`Bought ${i.name}${o>1?` x${o}`:``}`,`info`,t.id),!0}function kt(e,t,n){if(!t.alive||e.phase!==`playing`)return!1;let r=e.upgrades[t.team],i=tt.find(e=>e.id===n);if(i){if(r.traps.length>=3)return e.say(`Your trap slots are full (3)`,`error`,t.id),!1;if(r.traps.includes(i.id))return e.say(`${i.name} is already active`,`error`,t.id),!1;let n=at(r.traps.length);if(t.diamonds<n)return e.say(`Need ${n} diamonds for ${i.name}`,`error`,t.id),!1;t.diamonds-=n,r.traps.push(i.id);for(let n of e.players.values())n.team===t.team&&e.say(`${i.name} is set for your base`,`info`,n.id);return!0}let a=$e.find(e=>e.id===n);if(!a)return!1;let o=it(a,ot(r,a.id),e.teamCount);if(!Number.isFinite(o))return e.say(`${a.name} is at its maximum`,`error`,t.id),!1;if(t.diamonds<o)return e.say(`Need ${o} diamonds for ${a.name}`,`error`,t.id),!1;t.diamonds-=o,n===`sharpness`?r.sharpness=!0:n===`heal_pool`?r.healPool=!0:n===`protection`?r.protection++:n===`haste`?r.haste++:n===`forge`&&(r.forge++,r.forge===3&&(e.forgeGems[t.team]=e.tickCount+1200),r.forge===4&&(e.forgeGems[t.team]=e.tickCount+600));let s=`${a.name}: ${st(r,a.id)} for your team`;for(let n of e.players.values())n.team===t.team&&e.say(s,`info`,n.id);return!0}var At=128,jt=class{sx;sy;sz;cells;constructor(e,t,n){this.sx=e,this.sy=t,this.sz=n,this.cells=new Uint8Array(e*t*n)}inBounds(e,t,n){return e>=0&&t>=0&&n>=0&&e<this.sx&&t<this.sy&&n<this.sz}index(e,t,n){return(t*this.sz+n)*this.sx+e}get(e,t,n){return this.inBounds(e,t,n)?this.cells[this.index(e,t,n)]&127:0}isPlaced(e,t,n){return this.inBounds(e,t,n)&&(this.cells[this.index(e,t,n)]&At)!==0}isSolid(e,t,n){return g(this.get(e,t,n)).solid}set(e,t,n,r,i=!1){if(!this.inBounds(e,t,n))return 0;let a=r|(i?At:0);return this.cells[this.index(e,t,n)]=a,a}clearPlaced(){let e=0;for(let t=0;t<this.cells.length;t++)(this.cells[t]&At)!==0&&(this.cells[t]=0,e++);return e}},Mt=[112,48,112],R=Mt[0]/2,Nt=40,Pt=9,Ft=13,It=16,Lt=7,Rt=[`isles`,`mesa`,`frost`,`grove`,`quarry`,`nether`,`village`],zt={isles:`Isles`,mesa:`Mesa`,frost:`Frost`,grove:`Grove`,quarry:`Quarry`,nether:`Nether`,village:`Village`};function Bt(e,t){return[e.beds[t],e.bedExtra[t]]}var Vt=[[-8,-8],[8,-8],[-8,8],[8,8]];function Ht(e,t,n,r,i,a){for(let o=-r;o<=r;o++)for(let s=-r;s<=r;s++)o*o+s*s<=r*r&&e.set(t+o,i,n+s,a)}function Ut(e,t,n,r,i){for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)e.set(t+a,r,n+o,i)}function Wt(e,t,n,r,i){e.set(t,n+8,r,i)}var Gt={isles:{layers:[1,1,2,2,3],decorate(e){for(let[t,n]of Vt){for(let r=21;r<=23;r++)e.set(R+t,r,R+n,3);e.set(R+t,24,R+n,4)}}},mesa:{layers:[6,6,7,7,3],decorate(e){for(let t of[-1,1])Ht(e,R,R+t*8,3,21,6),Ht(e,R,R+t*8,2,22,7),Ht(e,R,R+t*8,1,23,6)}},frost:{layers:[8,8,9,3,3],decorate(e){for(let t of[-1,1])Ht(e,R,R+t*8,3,20,9);for(let[t,n]of Vt)e.set(R+t,21,R+n,8),e.set(R+t,22,R+n,9)}},grove:{layers:[1,2,2,3,3],decorate(e){Ht(e,R,R,6,20,10);for(let[t,n]of Vt){for(let r=21;r<=24;r++)e.set(R+t,r,R+n,2);for(let[r,i]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]])e.set(R+t+r,25,R+n+i,10)}}},quarry:{layers:[3,11,11,3,3],decorate(e){for(let t=-11;t<=11;t++)for(let n=-11;n<=11;n++){let r=Math.hypot(t,n);r>9.5&&r<10.5&&Math.abs(t)>1&&Math.abs(n)>1&&e.set(R+t,21,R+n,11)}for(let[t,n]of Vt)e.set(R+t,21,R+n,11),e.set(R+t,22,R+n,11),e.set(R+t,23,R+n,3)}},nether:{layers:[u,u,d,11,3],decorate(e){for(let t of[-1,1])Ht(e,R,R+t*8,3,21,d),Ht(e,R,R+t*8,2,22,f);for(let[t,n]of Vt){for(let r=21;r<=23;r++)e.set(R+t,r,R+n,11);e.set(R+t,24,R+n,f)}}},village:{layers:[8,8,2,1,3],decorate(e){for(let t of[-1,1])for(let n of[-1,1]){let r=R+t*8,i=R+n*8;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)e.set(r+a,23,i+o,8),a===0&&o===0||a===-t&&o===0||a===0&&o===-n||(e.set(r+a,21,i+o,4),e.set(r+a,22,i+o,4));e.set(r,23,i,f)}}}},Kt=[[0,-1],[1,0],[0,1],[-1,0]];function qt(e,t){return t<=2?Kt[e*2%Kt.length]:Kt[e%Kt.length]}function Jt(e,t,n,r,i){let{layers:a}=i,o=Math.floor(r);for(let i=-o;i<=o;i++)for(let s=-o;s<=o;s++){let o=Math.hypot(i,s);if(o>r+.5)continue;let c=Math.min(r+1,Math.ceil(r-o)+1);for(let r=0;r<c;r++)e.set(t+i,20-r,n+s,a[Math.min(a.length-1,r)])}}function Yt(e,t,n,r,i,a,o){let s=(e,a)=>[t+r*e+i*a,n+i*e-r*a],[c,l]=s(-2,3);if(a===`isles`||a===`grove`){e.set(c,21,l,2),e.set(c,22,l,2);for(let[t,n]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]])e.set(c+t,23,l+n,10)}else{let t=a===`frost`?3:2;for(let n=21;n<=20+t;n++)e.set(c,n,l,o.layers[0]);e.set(c,20+t+1,l,o.layers[2])}let[u,d]=s(3,-3);e.set(u,21,d,o.layers[2]);for(let[t,n]of[[2,2],[3,2],[2,3],[3,3]]){let[r,i]=s(t,n);e.set(r,20,i,o.layers[2])}}function Xt(e,t,n,r){return e.shops.findIndex(([e,i,a])=>e===t&&i===n&&a===r)}function Zt(e,t=`isles`){let n=Gt[t]??Gt.isles,a=new jt(...Mt),o=[],s=[],c=[],l=[],u=[],d=[],f=[],h=[],g=[],_=[],v=[];Jt(a,R,R,Ft,n),n.decorate(a);for(let e of[-7,0,Lt]){let t=R+e;Ut(a,t,R,20,16),Wt(a,t,20,R,20),_.push([t,20,R]),v.push({kind:`emerald`,x:t,y:20,z:R})}let y=[R,20,R];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=R+e*It,i=R+t*It;Jt(a,r,i,4,n),Ut(a,r,i,20,15),Wt(a,r,20,i,19),g.push([r,20,i]),v.push({kind:`diamond`,x:r,y:20,z:i})}for(let g=0;g<e;g++){let[_,y]=qt(g,e),b=R+_*Nt,x=R+y*Nt;Jt(a,b,x,Pt,n),o.push([b+.5,21,x+.5]);let S=[b-_*5,21,x-y*5],C=[S[0]-_,S[1],S[2]-y];a.set(...S,r+g),a.set(...C,r+g),s.push(S),c.push(C);let w=[b+_*5,20,x+y*5];Ut(a,w[0],w[2],20,5),Wt(a,w[0],20,w[2],17),a.set(w[0]+1,28,w[2],18),l.push(w),v.push({kind:`base`,x:w[0],y:20,z:w[2],team:g});let T=[b+y*5,21,x-_*5];a.set(...T,i),a.set(T[0]+y,21,T[2]-_,4),a.set(T[0]-y,21,T[2]+_,4),u.push(T),d.push([T[0]+_,T[1],T[2]+y]);let E=[b-y*5,21,x+_*5];a.set(...E,p);let D=[b-y*6,21,x+_*6];a.set(...D,m),f.push(E),h.push(D),Yt(a,b,x,_,y,t,n)}return{world:a,spawns:o,beds:s,bedExtra:c,generators:l,shops:u,shopSpots:d,chests:f,enderChests:h,diamondGens:g,emeraldGens:_,emeraldGen:y,genSpots:v,middle:[R+.5,21,R+.5],spectator:[R+.5,38,R+22]}}var Qt=[[1,0],[-1,0],[0,1],[0,-1]],$t=240,en=48,tn=.6,nn=1.1,rn=2.2,an=(e,t,n,r)=>g(e.get(t,n,r)).solid,on=4,sn=5,cn={open:[],best:new Map,parent:new Map,node:new Map};function ln(e,t,n,r,i=900){let{sx:a,sy:s,sz:c}=e,l=(e,t,n)=>(t*c+n)*a+e,u=(e,t,n,r)=>l(e,t,n)*sn+r,d=(e,t,n)=>e>=0&&t>=0&&n>=0&&e<a&&t<s&&n<c,f=(e,t,r)=>Math.hypot(e+.5-n.x,r+.5-n.z)+.4*Math.abs(t-n.y),p=cn.open;p.length=0;let m=cn.best,h=cn.parent,g=cn.node;m.clear(),h.clear(),g.clear();let _=(e,t)=>e.f===t.f?e.k<t.k:e.f<t.f,v=e=>{p.push(e);let t=p.length-1;for(;t>0;){let e=t-1>>1;if(!_(p[t],p[e]))break;[p[e],p[t]]=[p[t],p[e]],t=e}},y=()=>{let e=p[0],t=p.pop();if(p.length){p[0]=t;let e=0;for(;;){let t=e*2+1,n=t+1,r=e;if(t<p.length&&_(p[t],p[r])&&(r=t),n<p.length&&_(p[n],p[r])&&(r=n),r===e)break;[p[r],p[e]]=[p[e],p[r]],e=r}}return e},b=l(t[0],t[1],t[2]),x=u(t[0],t[1],t[2],on);m.set(x,0),g.set(x,{x:t[0],y:t[1],z:t[2],bridge:!1}),v({k:x,x:t[0],y:t[1],z:t[2],bridge:!1,bridges:0,dir:on,g:0,f:rn*f(t[0],t[1],t[2])});let S=0;for(;p.length&&S<i;){let t=y();if(t.g>(m.get(t.k)??1/0))continue;if(S++,l(t.x,t.y,t.z)!==b&&Math.hypot(t.x+.5-n.x,t.z+.5-n.z)<=n.radius&&Math.abs(t.y-n.y)<=1){let e=[],n=t.k;for(;n!==x;)e.push(g.get(n)),n=h.get(n);return e.length>$t?null:e.reverse()}let i=e.get(t.x,t.y,t.z)===o;if(l(t.x,t.y,t.z)!==b&&t.bridges===0&&!an(e,t.x,t.y-1,t.z)&&!i)continue;let a=(n,i,a,o,s,c,l)=>{if(!d(n,i,a)||o&&(!r||t.bridges>=en)||o&&f(n,i,a)>=f(t.x,t.y,t.z)||an(e,n,i,a)||an(e,n,i+1,a))return;let p=t.dir!==on&&t.dir!==l?o||t.bridge?nn:tn:0,_=u(n,i,a,l),y=t.g+c+p;y>=(m.get(_)??1/0)||(m.set(_,y),h.set(_,t.k),g.set(_,{x:n,y:i,z:a,bridge:o}),v({k:_,x:n,y:i,z:a,bridge:o,bridges:s,dir:l,g:y,f:y+rn*f(n,i,a)}))};i&&e.get(t.x,t.y+1,t.z)===o&&a(t.x,t.y+1,t.z,!1,0,.7,t.dir);for(let n=0;n<Qt.length;n++){let[r,i]=Qt[n],o=t.x+r,s=t.z+i;if(!d(o,t.y,s))continue;if(an(e,o,t.y,s)){if(an(e,o,t.y+1,s)||an(e,o,t.y+2,s))continue;a(o,t.y+1,s,!1,0,1.7,n);continue}if(an(e,o,t.y+1,s))continue;if(an(e,o,t.y-1,s)){a(o,t.y,s,!1,0,1,n);continue}let c=!1;for(let r=t.y-1;r>=Math.max(1,t.y-4);r--)if(!(an(e,o,r,s)||an(e,o,r+1,s)||!an(e,o,r-1,s))){a(o,r,s,!1,0,1.2+.2*(t.y-r),n),c=!0;break}c||a(o,t.y,s,!0,t.bridges+1,2.2,n)}}return null}var un=[{id:`bully`,name:`Bully`,about:`Hunts people first and closes in.`,jobs:[`rusher`,`bridger`,`gatherer`,`defender`],chase:3,eyes:3,nerve:.2,sway:9},{id:`warden`,name:`Warden`,about:`Holds the island: wall, bed, and anyone who comes near.`,jobs:[`defender`,`gatherer`,`rusher`,`bridger`],chase:-4,eyes:0,nerve:.4,sway:14},{id:`miser`,name:`Miser`,about:`Counts iron and breaks off a fight early.`,jobs:[`gatherer`,`defender`,`bridger`,`rusher`],chase:-3,eyes:-1,nerve:.45,sway:16},{id:`mason`,name:`Mason`,about:`Bridges first and keeps a steady pace.`,jobs:[`bridger`,`rusher`,`gatherer`,`defender`],chase:-1,eyes:0,nerve:.3,sway:12},{id:`trickster`,name:`Trickster`,about:`Twitchy: strafes tighter and wanders in to poke.`,jobs:[`rusher`,`bridger`,`gatherer`,`defender`],chase:1,eyes:2,nerve:.25,sway:6},{id:`tourist`,name:`Tourist`,about:`Sees farther than the rest and hangs back a little.`,jobs:[`gatherer`,`bridger`,`rusher`,`defender`],chase:-2,eyes:4,nerve:.35,sway:18}],dn=900,fn={bully:[`warden`,`mason`],trickster:[`warden`,`mason`],warden:[`bully`,`trickster`],mason:[`bully`,`trickster`],miser:[`bully`,`mason`],tourist:[`bully`,`trickster`]};function pn(e){let t=(e|0)>>>0;return t=Math.imul(t^t>>>16,2146121005)>>>0,t=Math.imul(t^t>>>15,2221713035)>>>0,((t^t>>>16)>>>0)/4294967296}function mn(e){return un.find(t=>t.id===e)??un[0]}var hn=new WeakMap;function gn(e){let t=hn.get(e);return t?mn(t):un[Math.min(un.length-1,Math.floor(pn(e.id*2654435761+977)*un.length))]}function _n(e){return Math.floor(e.tickCount/dn)}function vn(e,t){let n=hn.get(t);if(n)return mn(n);let r=gn(t),i=_n(e);if(i<=0||pn(t.id*2654435761+i*40503+17)>=.55)return r;let a=fn[r.id],o=Math.floor(pn(t.id*40503+i*2654435761+101)*a.length);return mn(a[Math.min(a.length-1,o)])}function yn(e,t){t?hn.set(e,t):hn.delete(e)}function bn(e){return hn.get(e)??null}var xn=2,Sn=10,Cn=20,wn=new WeakMap,Tn=new WeakMap;function En(e){let t=(e|0)>>>0;return t=Math.imul(t^t>>>16,2146121005)>>>0,t=Math.imul(t^t>>>15,2221713035)>>>0,((t^t>>>16)>>>0)/4294967296}function Dn(e,t=gn(e)){let n=t.jobs;if(En(e.id*2654435761+101)<.7)return n[0];let r=n.slice(1);return r[Math.min(r.length-1,Math.floor(En(e.id*40503+7)*r.length))]}function On(e,t){if(e.mobs.some(e=>e.team===t&&e.kind===`golem`))return!0;for(let n of e.players.values())if(n.team===t&&n.alive&&n.inv.some(e=>e?.item===`iron_golem`))return!0;return!1}function kn(e){let t=Tn.get(e),n=_n(e);if(t&&t.count===e.players.size&&t.epoch===n)return t.roles;let r=[...e.players.values()].filter(e=>e.bot!==null).sort((e,t)=>e.id-t.id),i=r.map(e=>e.id).join(`,`),a=new Map;for(let t of r)a.set(t.id,vn(e,t).id);if(t&&t.epoch===n){let o=new Map,s=!0;for(let e of r){let n=t.roles.get(e.id);if(!n){s=!1;break}o.set(e.id,n)}if(s)return Tn.set(e,{count:e.players.size,sig:i,epoch:n,roles:o,personas:a}),o}let o=new Map;for(let n=0;n<e.teamCount;n++){let i=r.filter(e=>e.team===n);if(i.length===0)continue;if(i.length===1){o.set(i[0].id,`rusher`);continue}let a=i.map(n=>{let r=vn(e,n),i=t?.roles.get(n.id),a=t?.personas.get(n.id),o=!i||a!==r.id;return{p:n,role:o?Dn(n,r):i,changed:o}});if(!On(e,n)){let e=i.filter(e=>t?.roles.get(e.id)===`gatherer`).sort((e,t)=>e.id-t.id)[0];if(e){let t=a.find(t=>t.p.id===e.id);t&&(t.role=`gatherer`)}}for(let e of[`defender`,`gatherer`]){if(a.some(t=>t.role===e))continue;let t=new Map;for(let e of a)t.set(e.role,(t.get(e.role)??0)+1);let n=a.find(e=>e.changed&&e.role!==`defender`&&e.role!==`gatherer`)??a.find(e=>e.role!==`defender`&&e.role!==`gatherer`)??a[0];for(let e of a)(t.get(e.role)??0)>(t.get(n.role)??0)&&(n=e);n.role=e}if(i.length>=3&&!a.some(e=>e.role===`rusher`||e.role===`bridger`)){let e=new Map;for(let t of a)e.set(t.role,(e.get(t.role)??0)+1);let t=a.find(e=>e.changed)??a[0];for(let n of a)(e.get(n.role)??0)>(e.get(t.role)??0)&&(t=n);t.role=`rusher`}for(let e of a)o.set(e.p.id,e.role)}return Tn.set(e,{count:e.players.size,sig:i,epoch:n,roles:o,personas:a}),o}function An(e){Tn.delete(e),wn.delete(e)}function jn(e,t){return kn(e).get(t.id)??`rusher`}function Mn(e,t){let n=null;for(let r of e){let e=Math.hypot(t.x-r.x,t.z-r.z);(!n||e<n.d)&&(n={p:r,d:e})}return n}function Nn(e,t){let n=e.map.genSpots,r=e.map.generators[t],i=n.findIndex(e=>e.kind===`base`&&e.team===t),a=e=>Math.hypot(n[e].x-r[0],n[e].z-r[2]),o=n.map((e,t)=>({g:e,i:t})).filter(({g:e})=>e.kind===`diamond`).map(({i:e})=>e).sort((e,t)=>a(e)-a(t)||e-t),s=n.map((e,t)=>({g:e,i:t})).filter(({g:e})=>e.kind===`emerald`).map(({i:e})=>e).sort((e,t)=>a(e)-a(t)||e-t);o.length>1&&o.push(o.shift());let c=[];i>=0&&c.push(i);for(let e=0;e<Math.max(o.length,s.length);e++)e<o.length&&c.push(o[e]),e<s.length&&c.push(s[e]);return c}function Pn(e,t){let n=e.bedCells(t),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,,t]of n)r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,t),o=Math.max(o,t);return{x:(r+i+1)/2,z:(a+o+1)/2}}function Fn(e){let t=new Map,n=wn.get(e)?.orders,r=kn(e),i=[...e.players.values()].filter(e=>e.alive),a=i.filter(e=>e.bot!==null);for(let o=0;o<e.teamCount;o++){let s=a.filter(e=>e.team===o);if(s.length===0)continue;let c=i.filter(e=>e.team!==o),l=Pn(e,o),u=e.beds[o]?Mn(c,l):null,d=u&&u.d<20?u.p.id:-1,f=s.filter(e=>r.get(e.id)===`gatherer`).sort((e,t)=>e.id-t.id),p=Nn(e,o);for(let e of s){let n=r.get(e.id)??`rusher`;if(n===`defender`)t.set(e.id,{role:`defend`,bed:-1,focus:d});else if(n===`gatherer`){let n=f.indexOf(e),r=p.length>0?p[n%p.length]:void 0;t.set(e.id,{role:`gather`,bed:-1,focus:-1,gen:r})}}let m=[...e.beds.keys()].filter(t=>t!==o&&e.beds[t]),h=s.filter(e=>r.get(e.id)===`rusher`||r.get(e.id)===`bridger`).sort((e,t)=>Number(r.get(t.id)===`bridger`)-Number(r.get(e.id)===`bridger`)||e.id-t.id),g=Math.max(xn,Math.ceil(s.length/Sn));for(let i of m){let a=h.find(e=>{let t=n?.get(e.id);return(t?.role===`rush`||t?.role===`bridge`)&&t.bed===i})??Mn(h,Pn(e,i))?.p;if(!a)continue;let o=r.get(a.id)===`bridger`?`bridge`:`rush`;t.set(a.id,{role:o,bed:i,focus:-1}),h.splice(h.indexOf(a),1)}for(let n of h){let i=e=>[...t.values()].filter(t=>(t.role===`rush`||t.role===`bridge`)&&t.bed===e).length,a=null;for(let t of m){if(i(t)>=g)continue;let r=Pn(e,t),o=Math.hypot(r.x-n.x,r.z-n.z);(!a||o<a.d)&&(a={bed:t,d:o})}if(a){let e=r.get(n.id)===`bridger`?`bridge`:`rush`;t.set(n.id,{role:e,bed:a.bed,focus:-1})}else t.set(n.id,{role:`rush`,bed:-1,focus:-1})}for(let e of s)t.has(e.id)||t.set(e.id,{role:`rush`,bed:-1,focus:-1})}return t}function In(e,t){let n=wn.get(e);if(n&&n.at<=e.tickCount&&e.tickCount-n.at<Cn)return n.orders;let r=Fn(e);return wn.set(e,{at:e.tickCount,orders:r}),r}function Ln(e,t,n,r){if(n.role!==`rush`&&n.role!==`bridge`||n.bed<0)return!1;let i=Pn(e,n.bed),a=Math.hypot(i.x-t.x,i.z-t.z);for(let o of e.players.values()){if(o===t||!o.alive||!o.bot||o.team!==t.team)continue;let e=r.get(o.id);if(!(e?.role!==`rush`&&e?.role!==`bridge`||e.bed!==n.bed)&&Math.hypot(i.x-o.x,i.z-o.z)>a+8)return!0}return!1}function Rn(e){let t=(e|0)>>>0;return t=Math.imul(t^t>>>16,2146121005)>>>0,t=Math.imul(t^t>>>15,2221713035)>>>0,((t^t>>>16)>>>0)/4294967296}var zn={easy:25,normal:60,hard:95};function Bn(e){return e<=10?`helpless`:e<=35?`easy`:e<=65?`normal`:e<=95?`hard`:`impossible`}var Vn=[{skill:1,rules:{swing:30,aimError:1.1,sprint:!1,strafe:!1,clutch:!1,bridge:30,bedRange:0,apples:0,react:34,sight:7,pathBudget:4200}},{skill:25,rules:{swing:14,aimError:.55,sprint:!1,strafe:!1,clutch:!1,bridge:22,bedRange:0,apples:0,react:16,sight:12,pathBudget:4600}},{skill:60,rules:{swing:8,aimError:.22,sprint:!0,strafe:!0,clutch:!0,bridge:14,bedRange:14,apples:1,react:8,sight:20,pathBudget:5500}},{skill:95,rules:{swing:4,aimError:.06,sprint:!0,strafe:!0,clutch:!0,bridge:8,bedRange:20,apples:2,react:3,sight:30,pathBudget:7e3}},{skill:100,rules:{swing:2,aimError:.01,sprint:!0,strafe:!0,clutch:!0,bridge:5,bedRange:40,apples:3,react:0,sight:48,pathBudget:8500}}];function Hn(e){let t=Math.max(1,Math.min(100,Math.round(e))),n=Vn[0],r=Vn[Vn.length-1];for(let e=0;e<Vn.length-1;e++)if(t>=Vn[e].skill&&t<=Vn[e+1].skill){n=Vn[e],r=Vn[e+1];break}let i=r.skill===n.skill?0:(t-n.skill)/(r.skill-n.skill),a=(e,t)=>e+(t-e)*i,o=n.rules,s=r.rules;return{swing:Math.max(2,Math.round(a(o.swing,s.swing))),aimError:a(o.aimError,s.aimError),sprint:i<.5?o.sprint:s.sprint,strafe:i<.5?o.strafe:s.strafe,clutch:i<.5?o.clutch:s.clutch,bridge:Math.max(4,Math.round(a(o.bridge,s.bridge))),bedRange:a(o.bedRange,s.bedRange),apples:Math.round(a(o.apples,s.apples)),react:Math.round(a(o.react,s.react)),sight:a(o.sight,s.sight),pathBudget:Math.round(a(o.pathBudget,s.pathBudget))}}var Un=L(`wool`),Wn=[`stone_sword`,`iron_sword`,`diamond_sword`].map(e=>L(e)),Gn=[`chain_armor`,`iron_armor`,`diamond_armor`].map(e=>L(e)),Kn=L(`diamond_sword`),qn=L(`diamond_armor`),Jn=L(`apple`),Yn=L(`tnt`),Xn=L(`fireball`),Zn=L(`ender_pearl`),Qn=L(`water_bucket`),$n=L(`sponge`),er=L(`iron_golem`),tr=L(`planks`),nr=L(`clay`),rr=L(`glass`),ir=L(`endstone`),ar=L(`obsidian`),or=L(`shears`),sr=L(`iron_pickaxe`),cr=L(`stone_axe`),lr=L(`bow`),ur=L(`arrows`),dr=L(`speed_potion`),fr=L(`jump_potion`),pr=L(`invisibility_potion`),mr=L(`bridge_egg`),hr=L(`magic_milk`),gr=L(`bed_bug`),_r=L(`pop_up_tower`),vr={planks:16,clay:16,endstone:12,glass:4},yr={planks:tr,clay:nr,endstone:ir,glass:rr},br=[[`clay`,`glass`,`planks`],[`glass`,`clay`,`endstone`],[`clay`,`planks`,`glass`]],xr=`its_a_trap`,Sr=4,Cr=60,wr=12,Tr=900,Er=1500,Dr=160,Or=36,kr=8,Ar=2,jr=1.1,Mr=25,Nr=80,Pr=8,Fr=4.8,Ir=new WeakMap;function Lr(){return{breaking:null,strafe:1,strafeUntil:0,aim:0,target:-1,since:0,sawAt:null,sawTick:-1e3,beat:0,bought:-1e3,path:null,pathGoal:null,pathAt:-1e3,stuck:0,waitSince:-1e3,route:!1,routeAt:-1e3,bridgeX:0,bridgeY:0,bridgeZ:0,bridgeAt:-1e3,lastX:0,lastZ:0,still:0,inReach:0,tntFailAt:-1e3,highTop:0,highUntil:0,highCooldown:-1e3,trapTrip:!1,boxBuilt:!1,placeAt:-1e3,repairUntil:-1e3,repairing:!1,gemAt:0,gemTrip:!1,gemSince:0,chestAt:-1e3,fireballAt:-1e3,pearlAt:-1e3,golemAt:-1e3,potionAt:-1e3,milkAt:-1e3,eggAt:-1e3,bugAt:-1e3,towerAt:-1e3,bowAt:-1e3,invisAt:-1e3}}var Rr=new WeakMap,zr=4,Br=3;function Vr(e,t,n){let r=Rr.get(e);r||(r={tick:e.tickCount,walk:0,route:0},Rr.set(e,r)),r.tick!==e.tickCount&&(r.tick=e.tickCount,r.walk=0,r.route=0);let i=n===`walk`?zr:Br,a=Math.max(1,Math.ceil(e.players.size/i));return t.id%a!==e.tickCount%a||(n===`walk`?r.walk:r.route)>=i?!1:(n===`walk`?r.walk++:r.route++,!0)}function Hr(e){let t=0,n=-1;return e.forEach((e,r)=>{let i=e?N[e.item].damage??0:-1;i>n&&(n=i,t=r)}),t}function Ur(e,t,n){let r=dt(t),i=[n.x-r[0],n.y+1-r[1],n.z-r[2]],a=Math.hypot(i[0],i[1],i[2]);return a<4||!Ze(e.world,r,[i[0]/a,i[1]/a,i[2]/a],a-.8)}function Wr(e,t,n){let r=null;for(let i of e.players.values()){if(!i.alive||i.team===t.team||i.invisUntil>e.tickCount)continue;let a=Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z);a>n||r&&a>=r.d||(r={p:i,d:a})}return r&&!Ur(e,t,r.p)?null:r}function Gr(e,t){return Math.abs(e.y-t.y)<1.2&&Math.hypot(e.x-(t.x+.5),e.z-(t.z+.5))<.6}function Kr(e,t){let n=t[0]-e.x,r=t[2]-e.z,i=Math.hypot(n,r);return{yaw:Math.atan2(-n,-r),forward:+(i>1.3),jump:e.blocked,sneak:!1,arrived:i<=1.3}}function qr(e,t,n,r,i,a,s=!0){!s&&n.path?.some(e=>e.bridge)&&(n.path=null);let c=s?t.inv.findIndex(e=>e?.item===`wool`&&e.count>Ar):-1,l=[Math.floor(t.x),Math.floor(t.y+.02),Math.floor(t.z)],u=n.pathGoal?Math.hypot(n.pathGoal[0]-r[0],n.pathGoal[2]-r[2]):1/0;(!n.path||u>2.5||e.tickCount-n.pathAt>Mr+t.id%7||n.stuck>=5)&&e.tickCount-n.pathAt>=4&&Vr(e,t,`walk`)&&(n.path=ln(e.world,l,{x:r[0],y:r[1],z:r[2],radius:i},c>=0,a.pathBudget),n.pathGoal=r,n.pathAt=e.tickCount,n.stuck=0);let d=n.path;if(!d)return Kr(t,r);for(;d.length>0&&Gr(t,d[0]);)d.shift();if(d.length===0)return Kr(t,r);let f=d[0],p=Math.atan2(-(f.x+.5-t.x),-(f.z+.5-t.z));if(f.bridge&&!e.world.isSolid(f.x,f.y-1,f.z)){(n.bridgeX!==f.x||n.bridgeY!==f.y||n.bridgeZ!==f.z)&&(n.bridgeX=f.x,n.bridgeY=f.y,n.bridgeZ=f.z,n.bridgeAt=e.tickCount);let r=e.tickCount-n.bridgeAt,[i,o,s]=dt(t),l=[f.x+.5,f.y-.5,f.z+.5],u=Math.hypot(l[0]-i,l[1]-o,l[2]-s)<=5.25;return c>=0&&u&&r>=a.bridge&&(t.selected=c,pt(e,t,f.x,f.y-1,f.z))&&(n.bridgeAt=e.tickCount),{yaw:p,forward:0,jump:!1,sneak:!0,arrived:!1,bridging:!0}}let m=ei(e,t),h=e.world.get(f.x,f.y,f.z)===o;return(m||h)&&(f.y>l[1]||m)?{yaw:p,forward:f.x===l[0]&&f.z===l[2]&&f.y>l[1]?0:1,jump:!0,sneak:!1,arrived:!1}:{yaw:p,forward:1,jump:t.blocked||f.y>l[1],sneak:!1,arrived:!1,bridging:f.bridge}}function Jr(e,t,n,r,i){if(!r)return!1;if(e.tickCount-n.routeAt<Mr+t.id%5||!Vr(e,t,`route`))return n.route;let a=[Math.floor(t.x),Math.floor(t.y+.02),Math.floor(t.z)];return n.route=ln(e.world,a,{x:r[0],y:r[1],z:r[2],radius:1.4},!1,i.pathBudget)!==null,n.routeAt=e.tickCount,n.route}function Yr(e,t){return{forward:e.forward,strafe:0,jump:e.jump,sneak:e.sneak,sprint:t&&e.forward>0&&!e.sneak,yaw:e.yaw,pitch:0}}var Xr=.6;function Zr(e,t,n){if(n.forward===0&&n.strafe===0||!t.onGround)return n;let[r,i]=Ke(n.yaw),a=r*n.forward-i*n.strafe,o=i*n.forward+r*n.strafe,s=Math.hypot(a,o);if(s<.01)return n;let c=Math.floor(t.x+a/s*Xr),l=Math.floor(t.z+o/s*Xr),u=Math.floor(t.y+.02),d=-1;if(e.world.isSolid(c,u-1,l))d=u-1;else if(e.world.isSolid(c,u,l))d=u;else for(let t=1;t<=4;t++){let n=u-1-t;if(e.world.isSolid(c,n,l)){d=n;break}}if(d<0)return{...n,forward:0,strafe:0,jump:!1};let f=Math.floor(t.x),p=Math.floor(t.z);return c===f&&l===p&&e.world.isSolid(c,u-1,l)||[[1,0],[-1,0],[0,1],[0,-1]].some(([t,n])=>[d-1,d,d+1,d+2].some(r=>e.world.isSolid(c+t,r,l+n)))?n:{...n,forward:0,strafe:0,jump:!1}}function Qr(e,t,n,r){let[i,a]=Ke(n),o=+(r>0);for(let n of[1,-1,0]){let r=i*o-a*n,s=a*o+i*n,c=Math.hypot(r,s);if(c<.01)continue;let l=t.x+r/c*.3,u=t.z+s/c*.3;if(!We(e.world,Re(l,t.y+.05,u,t.sneaking)))return n}return 0}function $r(e,t){if(t.onGround||t.vy>.2)return!1;let n=Math.floor(t.x),r=Math.floor(t.z),i=Math.floor(t.y+.02);for(let t=i-1;t>=i-5;t--)if(e.world.isSolid(n,t,r))return!1;return!0}function ei(e,t){let n=Math.floor(t.x),r=Math.floor(t.z),i=Math.floor(t.y+.02);return e.world.get(n,i,r)===o||e.world.get(n,i+1,r)===o}var ti=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function ni(e,t){if(!$r(e,t))return null;let n=t.inv.findIndex(e=>e?.item===`wool`&&e.count>0);if(n<0)return null;let r=Math.floor(t.x),i=Math.floor(t.z),a=Math.floor(t.y)-1;t.selected=n;for(let n=0;n<=1;n++)for(let[o,s]of ti){let c=r+o,l=a-n,u=i+s;if(e.world.inBounds(c,l,u)&&e.world.get(c,l,u)===0&&pt(e,t,c,l,u))return{...Pe,yaw:t.yaw}}return null}var ri=22,ii=24;function ai(e,t){if(!e.beds[t])return null;let n=e.bedCells(t),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,,t]of n)r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,t),o=Math.max(o,t);return{minX:r,maxX:i,minZ:a,maxZ:o,y:n[0][1]}}function oi(e,t){let n=ai(e,t);return n?[(n.minX+n.maxX+1)/2,n.y,(n.minZ+n.maxZ+1)/2]:[0,0,0]}function si(e,t){let n=ai(e,t);if(!n)return[];let r=[];for(let t=0;t<=1;t++)for(let i=n.minX-1;i<=n.maxX+1;i++)for(let a=n.minZ-1;a<=n.maxZ+1;a++)t===0&&i>=n.minX&&i<=n.maxX&&a>=n.minZ&&a<=n.maxZ||(t!==0||e.world.isSolid(i,n.y-1,a))&&r.push([i,n.y+t,a]);return r}function ci(e,t){if(!e.beds[t.team])return null;for(let n of si(e,t.team))if(e.world.get(n[0],n[1],n[2])===0)return n;return null}function li(e,t){if(!e.beds[t])return 0;let n=0;for(let[r,i,a]of si(e,t))e.world.get(r,i,a)===0&&n++;return n}function ui(t,n){for(let[r,i,a]of si(t,n)){let n=t.world.get(r,i,a);if(n!==0&&t.world.isPlaced(r,i,a)&&!(n>=21&&n<21+e.length))return!0}return!1}function di(e,t){return e.inv.some(e=>e?.item===t&&e.count>0)}function fi(e,t){return e.inv.reduce((e,n)=>e+(n?.item===t?n.count:0),0)}var pi=[`obsidian`,`endstone`,`glass`,`clay`,`planks`,`wool`];function mi(e){let t=0;for(let n of pi)t+=fi(e,n);return t}function hi(e){for(let t of pi){let n=e.inv.findIndex(e=>e?.item===t&&e.count>0);if(n>=0)return n}return-1}function gi(e){return hi(e)>=0}function _i(e,t){return e.inv.some(e=>e!==null&&N[e.item].tool===t)||e.tools.some(e=>N[e].tool===t)}function vi(e){return e.inv.some(e=>e!==null&&!!N[e.item].ranged)}function yi(e,t,n){let r=ai(e,t);if(!r)return[];let i=(r.minX+r.maxX)/2+.5,a=r.y,o=(r.minZ+r.maxZ)/2+.5,s=Math.ceil(n),l=[];for(let t=Math.floor(i)-s;t<=Math.floor(i)+s;t++)for(let u=r.y-2;u<=r.y+3;u++)for(let r=Math.floor(o)-s;r<=Math.floor(o)+s;r++)Math.hypot(t+.5-i,u+.5-a,r+.5-o)>n||e.world.get(t,u,r)===c&&l.push([t,u,r]);return l}function bi(e,t){for(let n of e.players.values())if(n.team===t&&n.alive&&di(n,`sponge`))return!0;return!1}function xi(e,t){let n=t.inv.findIndex(e=>e?.item===`sponge`&&e.count>0);if(n<0)return null;let r=Math.floor(t.x),i=Math.floor(t.y),a=Math.floor(t.z),o=[];for(let t=r-5;t<=r+5;t++)for(let n=i-2;n<=i+2;n++)for(let r=a-5;r<=a+5;r++)e.world.get(t,n,r)===c&&o.push([t,n,r]);if(o.length===0)return null;let[s,l,u]=dt(t),d=new Map,f=[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]];for(let[t,n,r]of o)for(let[i,a,o]of f){let s=t+i,c=n+a,l=r+o;e.world.inBounds(s,c,l)&&e.world.get(s,c,l)===0&&d.set(`${s},${c},${l}`,[s,c,l])}let p=[...d.values()].sort((e,t)=>Math.hypot(e[0]+.5-s,e[1]+.5-l,e[2]+.5-u)-Math.hypot(t[0]+.5-s,t[1]+.5-l,t[2]+.5-u));for(let[r,i,a]of p)if(!(Math.hypot(r+.5-s,i+.5-l,a+.5-u)>5)&&(t.selected=n,pt(e,t,r,i,a))){let e=r+.5-s,n=a+.5-u,o=Math.atan2(-e,-n);return t.yaw=o,{...Pe,yaw:o,pitch:Math.atan2(i+.5-l,Math.hypot(e,n))||0}}return null}function Si(e,t,n=!1){let r=-1,i=1/0;return e.inv.forEach((e,a)=>{if(!e)return;let o=ht(t,e.item,n);o<i&&(i=o,r=a)}),r}function Ci(e,t){if(e.mobs.some(e=>e.team===t&&e.kind===`golem`))return!0;for(let n of e.players.values())if(n.team===t&&n.alive&&di(n,`iron_golem`))return!0;return!1}function wi(e,t,n){let r=ai(e,n);if(!r)return[t.x,t.y,t.z];let i=r.y,a=si(e,n).filter(([t,n,r])=>e.world.get(t,n,r)===0),o=[];for(let t=r.minX-2;t<=r.maxX+2;t++)for(let n=r.minZ-2;n<=r.maxZ+2;n++)t>=r.minX-1&&t<=r.maxX+1&&n>=r.minZ-1&&n<=r.maxZ+1||e.world.get(t,i,n)===0&&e.world.get(t,i+1,n)===0&&e.world.isSolid(t,i-1,n)&&o.push([t,n]);let s=(e,t,n)=>Math.hypot(n[0]+.5-(e+.5),n[1]+.5-(i+1.62),n[2]+.5-(t+.5))<=4.95,c=o.filter(([e,t])=>a.every(n=>s(e,t,n)));c.length===0&&a.length>0&&(c=o.filter(([e,t])=>s(e,t,a[0]))),c.length===0&&(c=o);let l=(r.minX+r.maxX+1)/2,u=(r.minZ+r.maxZ+1)/2,d=null,f=1/0;for(let[e,n]of c){let r=Math.hypot(e+.5-l,n+.5-u)*1e3+Math.hypot(t.x-(e+.5),t.z-(n+.5));r<f&&(f=r,d=[e+.5,i,n+.5])}return d??[t.x,i,t.z]}function Ti(e,t){let n=ai(e,t);if(!n)return null;let r=-1/0;for(let t=0;t<=5;t++)for(let i=n.minX-1;i<=n.maxX+1;i++)for(let a=n.minZ-1;a<=n.maxZ+1;a++){if(t===0&&i>=n.minX&&i<=n.maxX&&a>=n.minZ&&a<=n.maxZ)continue;let o=n.y+t;e.world.isPlaced(i,o,a)&&o>r&&(r=o)}if(!Number.isFinite(r)||r<n.y+1)return null;let i=[];for(let e=n.minX;e<=n.maxX;e++)for(let t=n.minZ;t<=n.maxZ;t++)i.push([e,t]);for(let e=n.minX-1;e<=n.maxX+1;e++)for(let t=n.minZ-1;t<=n.maxZ+1;t++)e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ||i.push([e,t]);for(let[t,n]of i)if(e.world.isPlaced(t,r,n)&&e.world.get(t,r+1,n)===0)return{topY:r,support:[t,r,n],target:[t,r+1,n]};return null}function Ei(e){return e.inv.reduce((e,t)=>e+(t?.item===`tnt`?t.count:0),0)}function Di(e,t){let n=Ti(e,t);return n?Math.min(3,Math.max(1,Math.ceil((n.topY-e.map.beds[t][1])/2))):0}function Oi(e,t,n){if(!e.tntEnabled||n.role!==`rush`&&n.role!==`bridge`||n.bed<0||!e.beds[n.bed])return!1;let r=Di(e,n.bed);return r>0&&Ei(t)<r}function ki(e,t){let n=ai(e,t);if(!n)return[];let r=[];for(let e=n.minX-2;e<=n.maxX+2;e++)for(let t=n.minZ-2;t<=n.maxZ+2;t++)e>=n.minX-1&&e<=n.maxX+1&&t>=n.minZ-1&&t<=n.maxZ+1||(e>=n.minX&&e<=n.maxX)!=(t>=n.minZ&&t<=n.maxZ)&&r.push([e,t]);for(let e=n.minX-2;e<=n.maxX+2;e++)for(let t=n.minZ-2;t<=n.maxZ+2;t++)e>=n.minX-1&&e<=n.maxX+1&&t>=n.minZ-1&&t<=n.maxZ+1||(e>=n.minX&&e<=n.maxX)==(t>=n.minZ&&t<=n.maxZ)&&r.push([e,t]);return r}function Ai(e,t,n,r,i){let a=ai(e,n);if(!a)return null;let o=a.y,s=null,c=1/0;for(let[a,l]of ki(e,n)){if(!e.world.isSolid(a,o-1,l))continue;let n=!0;for(let t=o;t<=r+1;t++)if(e.world.get(a,t,l)!==0){n=!1;break}if(!n)continue;let u=a+.5,d=r+1.62,f=l+.5;if(Math.hypot(i[0]+.5-u,i[1]+.5-d,i[2]+.5-f)>5)continue;let p=Math.hypot(t.x-u,t.z-f);p<c&&(c=p,s=[u,o,f])}return s}function ji(e,t,n,r,i){let a=ai(e,n);if(!a)return null;let o=Math.floor(t.x),s=Math.floor(t.z);if(!ki(e,n).some(([e,t])=>e===o&&t===s))return null;let c=Math.floor(t.y),l=!1;for(let t=a.y;t<c&&t<=r;t++)if(e.world.isPlaced(o,t,s)){l=!0;break}if(!l)return null;for(let t=c;t<=r+1;t++)if(e.world.get(o,t,s)!==0)return null;let u=o+.5,d=r+1.62,f=s+.5;return Math.hypot(i[0]+.5-u,i[1]+.5-d,i[2]+.5-f)>5?null:[u,a.y,f]}function Mi(e,t,n,r,i){if(r<0)return null;if(t.onGround&&t.y>=n-.08)return{...Pe,yaw:i,pitch:-1.2};if(t.onGround)return{...Pe,jump:!0,yaw:i,pitch:-1.2};let a=Math.floor(t.y)-1,o=Math.floor(t.x),s=Math.floor(t.z);return a<n&&e.world.get(o,a,s)===0&&e.world.isSolid(o,a-1,s)&&(t.selected=r,pt(e,t,o,a,s)),{...Pe,yaw:i,pitch:-1.2}}function Ni(e,t,n,r,i){if(!e.tntEnabled||e.tickCount-n.tntFailAt<40)return null;let a=t.inv.findIndex(e=>e?.item===`tnt`&&e.count>0);if(a<0)return null;let o=Ti(e,r);if(!o)return null;let s=oi(e,r);if(Math.hypot(s[0]-t.x,s[2]-t.z)>11)return null;let c=o.topY-s[1],l=t.inv.findIndex(e=>e?.item===`wool`&&e.count>=c);if(l<0)return null;if(t.onGround&&t.y>=o.topY-.08){let[r,i,s]=dt(t),c=o.support[0]+.5-r,l=o.support[1]+1-i,u=o.support[2]+.5-s;if(Math.hypot(c,l,u)<=5){let r=Math.atan2(-c,-u),i=Math.atan2(l,Math.hypot(c,u));return t.yaw=r,t.pitch=i,t.selected=a,Tt(e,t)?{...Pe,yaw:r,pitch:i}:(n.tntFailAt=e.tickCount,null)}}let u=ji(e,t,r,o.topY,o.target)??Ai(e,t,r,o.topY,o.target);if(!u)return null;if(t.y<u[1]-.5)return Zr(e,t,Yr(qr(e,t,n,u,.3,i),!1));let d=u[0]-t.x,f=u[2]-t.z,p=Math.hypot(d,f);if(!(p<=.2&&Math.hypot(t.vx,t.vz)<.06)){if(p>1.6)return Zr(e,t,Yr(qr(e,t,n,u,.3,i),!1));let r=Math.atan2(-d,-f),a=Math.hypot(t.vx,t.vz),o=+(p>.14&&a<.2);return Zr(e,t,{...Pe,forward:o,yaw:r,jump:t.blocked})}if(!t.onGround||t.y<o.topY-.08){let n=Math.atan2(-(s[0]-t.x),-(s[2]-t.z));return Mi(e,t,o.topY,l,n)}return null}function Pi(e,t){let n=null,r=Pr;for(let i of e.fuses){let e=Math.hypot(i.x+.5-t.x,i.z+.5-t.z);e<r&&(r=e,n=i)}return n}function Fi(e,t,n,r){let i=t.x-n,a=t.z-r,o=Math.hypot(i,a);o<.01&&(i=Math.cos(t.id*2.399),a=Math.sin(t.id*2.399),o=1);let s=Math.atan2(a,i),c=Math.floor(t.y);for(let t of[0,Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2,3*Math.PI/4,-3*Math.PI/4,Math.PI]){let i=s+t,a=n+Math.cos(i)*5.8,o=r+Math.sin(i)*5.8,l=Math.floor(a),u=Math.floor(o);for(let t=0;t<=4;t++)if(e.world.isSolid(l,c-1-t,u)){if(e.world.isSolid(l,c-t,u)||e.world.isSolid(l,c+1-t,u))break;return[a,c-t,o]}}return[t.x+i/o*7,t.y,t.z+a/o*7]}function Ii(e,t){let[n,r,i]=e.map.shopSpots[t.team];return Math.abs(t.y-r)<1.5&&Math.hypot(t.x-(n+.5),t.z-(i+.5))<=jr}function Li(e){for(let t of Gn.slice(0,2)){let n=N[F[t].item].armor??0;if(e.armor+.001<n)return t}return-1}function Ri(e){let t=0;for(let n of e.inv)n&&(t=Math.max(t,N[n.item].damage??0));for(let e of Wn)if((N[F[e].item].damage??0)>t)return e;return-1}function zi(e,t,n,r){if(r!==void 0){let i=e.map.genSpots[r];if(i&&(n===`iron`||n===`gold`?i.kind===`base`&&i.team===t.team:i.kind===n))return[i.x+.5,i.y+1,i.z+.5]}if(n===`iron`||n===`gold`){let[n,r,i]=e.map.generators[t.team];return[n+.5,r+1,i+.5]}if(n===`emerald`){let n=e.map.emeraldGens[0],r=1/0;for(let i of e.map.emeraldGens){let e=Math.hypot(i[0]+.5-t.x,i[2]+.5-t.z);e<r&&(r=e,n=i)}return[n[0]+.5,n[1]+1,n[2]+.5]}let i=e.map.diamondGens[0],a=1/0;for(let n of e.map.diamondGens){let e=Math.hypot(n[0]+.5-t.x,n[2]+.5-t.z);e<a&&(a=e,i=n)}return[i[0]+.5,i[1]+1,i[2]+.5]}function Bi(e,t){if(t===void 0||t<0)return null;let n=e.map.genSpots[t];return n?[n.x+.5,n.y+1,n.z+.5]:null}function Vi(e,t,n){return Bi(e,n.gen)??zi(e,t,`iron`)}function Hi(e,t){let n=e.map.generators[t],r=e.map.diamondGens[0],i=1/0;for(let t of e.map.diamondGens){let e=Math.hypot(t[0]-n[0],t[2]-n[2]);e<i&&(i=e,r=t)}return[r[0]+.5,r[1]+1,r[2]+.5]}function Ui(e,t){let n=e.upgrades[t],r=t=>({id:t,cost:it($e.find(e=>e.id===t),ot(n,t),e.teamCount),kind:`upgrade`});if(!n.healPool)return r(`heal_pool`);if(n.forge<3)return r(`forge`);if(!n.sharpness)return r(`sharpness`);if(n.protection<1)return r(`protection`);if(n.haste<1)return r(`haste`);if(n.traps.length<3){for(let e of tt)if(!n.traps.includes(e.id))return{id:e.id,cost:at(n.traps.length),kind:`trap`}}return n.forge<4?r(`forge`):n.protection<2?r(`protection`):n.haste<2?r(`haste`):n.protection<4?r(`protection`):null}var Wi=6;function Gi(e){return(e.role===`rush`||e.role===`bridge`?Or:e.role===`defend`?ri:ii)+8}function Ki(e,t){return e.some(e=>e===null||e.item===t&&e.count<64)}function qi(e,t,n){let r=(n===`team`?e.map.chests:e.map.enderChests)[t],i=e.map.spawns[t];if(!r)return[i[0],i[1],i[2]];let a=null,o=1/0;for(let t of[-1,0,1])for(let n of[-1,0,1]){if(t===0&&n===0)continue;let s=r[0]+t,c=r[2]+n,l=r[1];if(e.world.get(s,l,c)!==0||e.world.get(s,l+1,c)!==0||!e.world.isSolid(s,l-1,c))continue;let u=Math.hypot(s+.5-i[0],c+.5-i[2]);u<o&&(o=u,a=[s+.5,l,c+.5])}return a??[i[0],i[1],i[2]]}function Ji(e,t,n){if(!t.alive)return null;let r=e.teamChests[t.team],i=fi(t,`wool`),a=Gi(n),o=e=>r?.some(t=>t?.item===e&&t.count>0)??!1,s=e=>t.ender.some(t=>t?.item===e&&t.count>0),c=t.health<12&&!di(t,`apple`);if(i<8&&o(`wool`)||vi(t)&&fi(t,`arrows`)<6&&o(`arrows`)||c&&o(`apple`)||n.role===`defend`&&e.beds[t.team]&&!gi(t)&&li(e,t.team)>0&&pi.some(o)||n.role!==`gather`&&i>a&&r&&Ki(r,`wool`)||fi(t,`arrows`)>12&&r&&Ki(r,`arrows`)||fi(t,`apple`)>1&&r&&Ki(r,`apple`))return`team`;let l=n.role===`gather`?ii:a;return i<8&&s(`wool`)||c&&s(`apple`)||n.role===`gather`&&i>l&&Ki(t.ender,`wool`)||fi(t,`apple`)>1&&Ki(t.ender,`apple`)?`ender`:null}function Yi(e,t,n,r){if(!t.alive||e.tickCount<r.chestAt)return;let i=e.teamChests[t.team],a=!!i&&vt(e,t,`team`),o=vt(e,t,`ender`);if(!a&&!o)return;let s=t.inv,c=(n,r,a)=>{let o=n===`team`?i:t.ender;if(!o)return!1;let c=o.findIndex(e=>e?.item===r&&e.count>0);if(c<0)return!1;let l=s.findIndex(e=>e?.item===r&&e.count<64),u=l>=0?l:s.indexOf(null);return u<0?!1:yt(e,t,{where:n,index:c},{where:`hotbar`,index:u},a)},l=(n,r,a)=>{let o=n===`team`?i:t.ender;if(!o)return!1;let c=s.findIndex(e=>e?.item===r&&e.count>0);if(c<0)return!1;let l=o.findIndex(e=>e?.item===r&&e.count<64),u=l>=0?l:o.indexOf(null);return u<0?!1:yt(e,t,{where:`hotbar`,index:c},{where:n,index:u},a)},u=t=>(t&&(r.chestAt=e.tickCount+Wi),t),d=Gi(n),f=fi(t,`wool`);if(a){if(f<8&&u(c(`team`,`wool`,16))||vi(t)&&fi(t,`arrows`)<6&&u(c(`team`,`arrows`,6))||t.health<12&&!di(t,`apple`)&&u(c(`team`,`apple`,1)))return;if(n.role===`defend`&&e.beds[t.team]&&!gi(t)&&li(e,t.team)>0){for(let e of pi)if(u(c(`team`,e,16)))return}if(n.role!==`gather`&&f>d&&u(l(`team`,`wool`,f-d))||fi(t,`arrows`)>12&&u(l(`team`,`arrows`,6))||fi(t,`apple`)>1&&u(l(`team`,`apple`,fi(t,`apple`)-1)))return}if(o){if(f<8&&u(c(`ender`,`wool`,16))||t.health<12&&!di(t,`apple`)&&u(c(`ender`,`apple`,1)))return;let e=n.role===`gather`?ii:d;if(n.role===`gather`&&f>e&&u(l(`ender`,`wool`,f-e))||fi(t,`apple`)>1&&u(l(`ender`,`apple`,fi(t,`apple`)-1)))return}}function Xi(e,t,n,r,i){let a=fi(t,`wool`),o=Math.hypot(t.x-(e.map.generators[t.team][0]+.5),t.z-(e.map.generators[t.team][2]+.5))<14,s=[],c=n.role===`gather`&&n.gen!==void 0?e.map.genSpots[n.gen]:null,l=c?.kind===`emerald`,u=c?.kind===`diamond`,d=n.role===`defend`||n.role===`gather`,f=n.role===`rush`||n.role===`bridge`,p=n.role===`defend`?ri:n.role===`gather`?(l||u)&&!o?0:ii:o?Or:kr,m=n.role===`defend`&&e.beds[t.team]?li(e,t.team):0,h=mi(t),g=(n.role===`defend`&&e.beds[t.team]?yi(e,t.team,6):[]).length>0&&!di(t,`sponge`)&&!bi(e,t.team);if(n.role===`defend`){if(m>h){let n=br[Math.abs(t.id+t.team)%br.length];for(let e of n){if(fi(t,e)>=(vr[e]??1))continue;let n=yr[e];n!==void 0&&s.push(n)}!di(t,`obsidian`)&&t.emeralds>=Oe(F[ar],e.teamCount)&&s.push(ar),(t.inv.some(e=>e!==null&&e.count>0&&e.item!==`wool`&&pi.includes(e.item))||ui(e,t.team))&&(a<p||h<m)&&s.push(Un)}}else a<p&&(d||!i)&&s.push(Un);g&&s.push($n),Oi(e,t,n)&&s.push(Yn),f&&!di(t,`fireball`)&&s.push(Xn),!di(t,`ender_pearl`)&&(f||t.emeralds>=Oe(F[Zn],e.teamCount))&&s.push(Zn),f&&di(t,`ender_pearl`)&&(di(t,`bridge_egg`)||s.push(mr),!di(t,`speed_potion`)&&t.speedUntil<=e.tickCount&&s.push(dr),!di(t,`jump_potion`)&&t.jumpUntil<=e.tickCount&&s.push(fr),!di(t,`invisibility_potion`)&&t.invisUntil<=e.tickCount&&s.push(pr));let[_,v,y]=e.map.shopSpots[t.team],b=[_+.5,v,y+.5];if(n.role===`gather`&&!l){let n=Ui(e,t.team);if(!n)r.gemTrip=!1;else if(t.diamonds>=n.cost)return r.gemTrip=!1,Ii(e,t)&&e.tickCount-r.bought>=20&&kt(e,t,n.id)&&(r.bought=e.tickCount,r.gemAt=e.tickCount+Dr),{to:b,stand:!0};else if(u)r.gemTrip=!1;else if(!r.gemTrip&&e.tickCount>=Math.max(Tr,r.gemAt)&&(r.gemTrip=!0,r.gemSince=e.tickCount),r.gemTrip){if(e.tickCount-r.gemSince>=Er)r.gemTrip=!1,r.gemAt=e.tickCount+Dr;else return{to:Hi(e,t.team),stand:!1}}}let x=n.role===`defend`&&e.beds[t.team]&&ci(e,t)===null,S=e.upgrades[t.team],C=x&&!S.traps.includes(xr)&&S.traps.length<3,w=x&&!di(t,`water_bucket`);if(C||(r.trapTrip=!1),!C&&l){t.armor+.001<(N.diamond_armor.armor??0)&&s.push(qn);let e=0;for(let n of t.inv)n&&(e=Math.max(e,N[n.item].damage??0));e<(N.diamond_sword.damage??0)&&s.push(Kn),di(t,`ender_pearl`)||s.push(Zn)}else if(!C&&!u){n.role===`defend`&&w&&s.push(Qn);let r=Li(t);r>=0&&s.push(r);let i=n.role===`gather`&&!Ci(e,t.team)&&!di(t,`iron_golem`);if(t.armor>=(N.chain_armor.armor??0)&&!i){let n=Ri(t),r=n>=0?F[n]:null,i=!!r&&(r.currency!==`emerald`||t.emeralds>=Oe(r,e.teamCount));n>=0&&(f||i)&&s.push(n)}i&&s.push(er),i||(_i(t,`pickaxe`)||s.push(sr),_i(t,`axe`)||s.push(cr),_i(t,`shears`)||s.push(or)),f&&t.armor>=(N.chain_armor.armor??0)&&(vi(t)?fi(t,`arrows`)<6&&s.push(ur):s.push(lr),di(t,`magic_milk`)||s.push(hr),di(t,`bed_bug`)||s.push(gr),di(t,`pop_up_tower`)||s.push(_r))}let T=t.inv.some(e=>e?.item===`apple`);if(t.health<12&&!T&&s.push(Jn),!C&&s.length===0)return{to:null,stand:!1};let E=n=>{let r=F[n],i=Oe(r,e.teamCount);return r.currency===`iron`?t.iron>=i:r.currency===`gold`?t.gold>=i:t.emeralds>=i};if(C){if(g){let n=Oe(F[$n],e.teamCount);if(t.gold>=n)return Ii(e,t)&&e.tickCount-r.bought>=20&&Ot(e,t,$n)&&(r.bought=e.tickCount),{to:b,stand:!0}}let n=Oe(F[Qn],e.teamCount);if(t.diamonds<1&&w&&t.gold>=n&&!r.trapTrip)return Ii(e,t)&&e.tickCount-r.bought>=20&&Ot(e,t,Qn)&&(r.bought=e.tickCount),{to:b,stand:!0};if(t.diamonds<1){if(a<ii){if(o)return r.trapTrip=!1,E(Un)?(Ii(e,t)&&e.tickCount-r.bought>=20&&Ot(e,t,Un)&&(r.bought=e.tickCount),{to:b,stand:!0}):{to:zi(e,t,`iron`),stand:!1};if(!r.trapTrip){let[n,r,i]=e.map.generators[t.team];return{to:[n+.5,r+1,i+.5],stand:!1}}}return r.trapTrip=!0,{to:Hi(e,t.team),stand:!1}}return r.trapTrip=!1,Ii(e,t)&&e.tickCount-r.bought>=20&&kt(e,t,xr)&&(r.bought=e.tickCount),{to:b,stand:!0}}if(!s.some(E)){if(!d&&s[0]!==Un&&s[0]!==Yn)return{to:null,stand:!1};let r=F[s[0]];return{to:zi(e,t,r.currency,n.role===`gather`?n.gen:void 0),stand:!1}}if(!Ii(e,t))return{to:b,stand:!0};if(e.tickCount-r.bought>=20){for(let n of s)if(E(n)){Ot(e,t,n)&&(r.bought=e.tickCount);break}}return{to:b,stand:!0}}function Zi(e,t,n,r){if(n.highTop>0){if(e.tickCount>n.highUntil)n.highTop=0;else if(t.y<n.highTop-.08||!t.onGround){let i=t.inv.findIndex(e=>e?.item===`wool`&&e.count>0);if(i>=0){let a=Math.atan2(-(r.p.x-t.x),-(r.p.z-t.z)),o=Mi(e,t,n.highTop,i,a);if(o)return o}n.highTop=0}else if(r.d<8){let n=t.inv.findIndex(e=>e?.item===`apple`);return n>=0&&t.health<=10&&e.tickCount%10==0&&(t.selected=n,Tt(e,t)),{...Pe,yaw:Math.atan2(-(r.p.x-t.x),-(r.p.z-t.z)),pitch:.25}}else n.highTop=0}else if(r.d<7&&r.p.y<=t.y+1.5&&t.onGround&&e.tickCount>=n.highCooldown&&t.inv.some(e=>e?.item===`wool`&&e.count>=3)){let i=Math.floor(t.x),a=Math.floor(t.z),o=Math.floor(t.y),s=o+3,c=!0;for(let t=o+1;t<=s+2;t++)e.world.get(i,t,a)!==0&&(c=!1);if(c&&!e.world.isPlaced(i,o-1,a)){let i=t.inv.findIndex(e=>e?.item===`wool`&&e.count>=3);n.highTop=s,n.highUntil=e.tickCount+100,n.highCooldown=e.tickCount+160;let a=Mi(e,t,s,i,Math.atan2(-(r.p.x-t.x),-(r.p.z-t.z)));if(a)return a;n.highTop=0}}return null}function Qi(e,t,n,r,i,a,o){let[s,c,l]=dt(t),u=n-s,d=r-c,f=i-l,p=Math.hypot(u,f),m=p/Math.max(.1,a),h=Math.atan2(-u,-f),g=Math.atan2(d+.5*o*m*m,Math.max(.01,p)),_=qe(h,g);return{yaw:h,pitch:g,clear:!Ze(e.world,[s,c,l],_,Math.max(0,p-1.2))}}function $i(e,t){if(t.onGround||t.fallDistance<=3)return null;let n=t.inv.findIndex(e=>e?.item===`water_bucket`&&e.count>0);if(n<0)return null;let[r,i,a]=dt(t);return!Ze(e.world,[r,i,a],[0,-1,0],4.6)||(t.pitch=-Math.PI/2+.01,t.selected=n,!Tt(e,t))?null:{...Pe,yaw:t.yaw,pitch:t.pitch}}function ea(e,t,n,r,i,a,o,s,c){let l=e.tickCount,u=e=>t.inv.findIndex(t=>t?.item===e&&t.count>0),d=u(`pop_up_tower`);if(d>=0&&c===`defend`&&r&&r.d<=7&&l>=n.towerAt&&e.beds[t.team]){let i=Math.atan2(-(r.p.x-t.x),-(r.p.z-t.z));if(t.yaw=i,t.pitch=0,t.selected=d,Tt(e,t))return n.towerAt=l+200,{...Pe,yaw:i,pitch:0};n.towerAt=l+40}let f=t.inv.findIndex(e=>e?.item===`iron_golem`&&e.count>0);if(f>=0&&l>=n.golemAt&&!s&&(r?r.d<12:a!==null&&o<8)){let i=r?r.p.x:a?a[0]+.5:t.x,o=r?r.p.z:a?a[2]+.5:t.z,s=r?r.p.y+1:a?a[1]+.5:t.y+1,c=i-t.x,u=o-t.z,d=Math.hypot(c,u),p=d>.01?Math.atan2(-c,-u):t.yaw,m=Math.atan2(s-(t.y+1.62),Math.max(.01,d));if(t.yaw=p,t.pitch=m,t.selected=f,Tt(e,t))return n.golemAt=l+60,{...Pe,yaw:p,pitch:m}}let p=t.inv.findIndex(e=>e?.item===`fireball`&&e.count>0);if(p>=0&&r&&l>=n.fireballAt&&!s){let[i,,a]=dt(t),o=Math.hypot(r.p.x-i,r.p.z-a),s=ge*e.fireballPower,c=Math.max(5,s+2.2),u=s+2.4;if(o>=c&&o<=15){let i=!1;for(let n of e.players.values())if(n!==t&&n.alive&&n.team===t.team&&Math.hypot(n.x-r.p.x,n.y-r.p.y,n.z-r.p.z)<u){i=!0;break}let a=Qi(e,t,r.p.x,r.p.y+1,r.p.z,_e,ve);if(!i&&a.clear){if(t.yaw=a.yaw,t.pitch=a.pitch,t.selected=p,Tt(e,t))return n.fireballAt=l+30,{...Pe,yaw:a.yaw,pitch:a.pitch};n.fireballAt=l+10}}}let m=t.inv.findIndex(e=>e!==null&&!!N[e.item].ranged&&e.count>0);if(m>=0&&r&&l>=n.bowAt&&!s&&r.d>=3.5&&r.d<=18&&fi(t,`arrows`)>0){let i=Qi(e,t,r.p.x,r.p.y+1.1,r.p.z,Se,Ce);if(i.clear){if(t.yaw=i.yaw,t.pitch=i.pitch,t.selected=m,Tt(e,t))return n.bowAt=l+16,{...Pe,yaw:i.yaw,pitch:i.pitch};n.bowAt=l+10}}let h=u(`bed_bug`);if(h>=0&&r&&l>=n.bugAt&&!s&&r.d>=3&&r.d<=14){let i=Qi(e,t,r.p.x,r.p.y+.6,r.p.z,.9,Te);if(i.clear){if(t.yaw=i.yaw,t.pitch=i.pitch,t.selected=h,Tt(e,t))return n.bugAt=l+80,{...Pe,yaw:i.yaw,pitch:i.pitch};n.bugAt=l+15}}let g=u(`bridge_egg`);if(g>=0&&a&&o>=14&&o<=30&&l>=n.eggAt&&!s&&t.onGround&&(r===null||r.d>5)){let r=Qi(e,t,a[0],a[1]+.4,a[2],.9,Te);if(r.clear){if(t.yaw=r.yaw,t.pitch=r.pitch,t.selected=g,Tt(e,t))return n.eggAt=l+100,{...Pe,yaw:r.yaw,pitch:r.pitch};n.eggAt=l+20}}let _=u(`magic_milk`);if(_>=0&&a&&o>=3&&o<=24&&l>=n.milkAt&&!s&&t.milkUntil<=l){if(t.selected=_,Tt(e,t))return n.milkAt=l+100,{...Pe,yaw:t.yaw};n.milkAt=l+20}let v=u(`invisibility_potion`);if(v>=0&&a&&o>=3&&o<=28&&(r===null||r.d>6)&&l>=n.invisAt&&!s&&t.invisUntil<=l){if(t.selected=v,Tt(e,t))return n.invisAt=l+80,{...Pe,yaw:t.yaw};n.invisAt=l+20}let y=u(`speed_potion`),b=r!==null&&r.d<=16||a!==null&&o>6&&o<=28;if(y>=0&&b&&l>=n.potionAt&&t.speedUntil<=l){if(t.selected=y,Tt(e,t))return n.potionAt=l+40,{...Pe,yaw:t.yaw};n.potionAt=l+10}let x=u(`jump_potion`);if(x>=0&&r&&r.d<=10&&l>=n.potionAt&&t.jumpUntil<=l){if(t.selected=x,Tt(e,t))return n.potionAt=l+40,{...Pe,yaw:t.yaw};n.potionAt=l+10}let S=t.inv.findIndex(e=>e?.item===`ender_pearl`&&e.count>0);if(S>=0&&l>=n.pearlAt&&t.health>8){let r=e.map.spawns[t.team],c=Math.hypot(t.x-r[0],t.z-r[2]),u=null;if(s&&c>12?u=r:!s&&i>=0&&a&&o>=12&&o<=32&&(u=e.map.spawns[i]),u){let r=Qi(e,t,u[0],u[1]+.1,u[2],we,Te);if(r.clear){if(t.yaw=r.yaw,t.pitch=r.pitch,t.selected=S,Tt(e,t))return n.pearlAt=l+50,{...Pe,yaw:r.yaw,pitch:r.pitch};n.pearlAt=l+15}}}return null}function ta(e,t){let n=Hn(t.bot??60),r=vn(e,t),i=Ir.get(t)??Lr();if(Ir.set(t,i),e.phase!==`playing`)return{...Pe,yaw:t.yaw};let a=n.clutch?$i(e,t):null;if(a)return a;let o=n.clutch?ni(e,t):null;if(o)return o;i.stuck=t.blocked?i.stuck+1:0,Math.hypot(t.x-i.lastX,t.z-i.lastZ)>.08?i.still=0:i.still++,i.lastX=t.x,i.lastZ=t.z;let s=jn(e,t),c=In(e),l=c.get(t.id)??{role:s===`bridger`?`bridge`:s===`defender`?`defend`:s===`gatherer`?`gather`:`rush`,bed:-1,focus:-1};Yi(e,t,l,i);let u=Wr(e,t,n.sight+r.eyes);u?(i.sawAt=[u.p.x,u.p.y,u.p.z],i.sawTick=e.tickCount,u.p.id!==i.target&&(i.target=u.p.id,i.since=e.tickCount)):i.target>=0&&(i.target=-1);let d=l.role===`rush`||l.role===`bridge`,f=d&&l.bed>=0&&e.beds[l.bed]?l.bed:-1,p=f>=0?oi(e,f):null;if(!p&&d)for(let n=0;n<e.beds.length;n++){if(n===t.team||!e.beds[n])continue;let r=oi(e,n);if(Math.hypot(r[0]-t.x,r[2]-t.z)<6){p=r,f=n;break}}let m=p?Math.hypot(p[0]-t.x,p[2]-t.z):1/0,h=Math.max(2,(l.role===`bridge`?5:l.role===`rush`?4:n.bedRange)+r.chase),g=p!==null&&(m<6||!u||u.d>h),v=e.beds[t.team],y=l.role===`gather`?Vi(e,t,l):zi(e,t,`iron`),b=l.role===`defend`&&v?li(e,t.team):0;l.role===`defend`&&v&&(b===0?(i.boxBuilt=!0,i.repairing=!1,i.repairUntil=-1e3):i.boxBuilt&&(i.boxBuilt=!1,i.repairing=!0,i.repairUntil=e.tickCount+Cr,e.alert(t.team,`box`,`${e.teamName(t.team)} base alarm: bed box breached!`,100)));let x=l.role===`defend`&&v&&b>0&&e.tickCount<i.repairUntil,S=!u&&!g&&i.sawAt&&e.tickCount-i.sawTick<60?i.sawAt:null,C=t.health<20*r.nerve&&u!==null&&u.d<10,w=u!==null&&$r(e,u.p),T=Pi(e,t);if(T&&!C){let r=T.x+.5,a=T.z+.5;return Math.hypot(t.x-r,t.z-a)>=Fr?{...Pe,yaw:t.yaw,pitch:0}:Yr(qr(e,t,i,Fi(e,t,r,a),1,n,!1),!0)}let E=ea(e,t,i,u,f,p,m,C,l.role);if(E)return E;let D=xi(e,t);if(D)return D;if(n.clutch&&C&&u){let n=Zi(e,t,i,u);if(n)return n}else i.highTop>0&&(i.highTop=0);let O=null,k=!1,A=null;if(C)O=[e.map.spawns[t.team][0],e.map.spawns[t.team][1],e.map.spawns[t.team][2]];else if(l.role===`defend`&&v){if(u&&(u.d<3.5||(b===0||x)&&u.d<17))O=[u.p.x,u.p.y,u.p.z];else{let n=e.tickCount>=i.repairUntil?ci(e,t):null;n?(A=n,O=wi(e,t,t.team),k=!0):O=wi(e,t,t.team)}}else(l.role===`gather`||l.role===`defend`)&&u&&u.d<7&&(O=[u.p.x,u.p.y,u.p.z]);!O&&g&&(O=[p[0],p[1],p[2]]),!O&&u&&!w&&(O=[u.p.x,u.p.y,u.p.z]),!O&&S&&(O=S);let ee=Ji(e,t,l),te=e.map.generators[t.team],j=Math.hypot(t.x-(te[0]+.5),t.z-(te[2]+.5))<24;ee&&j&&(!u||u.d>8)&&!k&&(O=qi(e,t.team,ee)),O||=l.role===`gather`?y:e.map.middle,i.still>80&&!g&&!C&&!k&&!(l.role===`defend`&&v&&u&&u.d<12)&&(O=l.role===`gather`||l.role===`defend`?y:e.map.middle);let ne=Jr(e,t,i,O,n),re=Xi(e,t,l,i,ne),ie=gi(t),ae=l.role===`defend`&&v?oi(e,t.team):null,oe=ae!==null&&u!==null&&Math.hypot(u.p.x-ae[0],u.p.z-ae[2])<16,se=!u||!oe&&u.d>(l.role===`defend`?12:8)||!ne||k&&!ie&&u.d>4,ce=g&&m<8,le=Oe(F[Yn],e.teamCount),ue=ce&&Oi(e,t,l)&&t.gold>=le;if(re.to&&!C&&se&&(!ce||ue)&&(!k||!ie)){let r=re.to;return Zr(e,t,Yr(qr(e,t,i,r,re.stand?jr:1.4,n),Math.hypot(r[0]-t.x,r[2]-t.z)>6))}let[de,fe,pe]=O,me=de-t.x,he=pe-t.z,ge=Math.hypot(me,he),_e=e.tickCount-i.since<n.react;e.tickCount%15==0&&(i.aim=(Rn(t.id*40503+e.tickCount*16+3)-.5)*n.aimError*(_e?2.5:1));let ve=Math.atan2(fe+(g?.3:1)-(t.y+1.6),ge),ye=t.inv.findIndex(e=>e?.item===`apple`);if(ye>=0&&t.health<=10&&e.tickCount%10==0&&(t.selected=ye,Tt(e,t)),k&&A&&e.tickCount>=i.placeAt){let[n,r,a]=A,o=hi(t),[s,c,l]=dt(t);o>=0&&Math.hypot(n+.5-s,r+.5-c,a+.5-l)<=5&&(t.selected=o,pt(e,t,n,r,a)&&(i.placeAt=e.tickCount+(i.repairing?wr:Sr)))}let be=t.inv.findIndex(e=>e?.item===`wool`&&e.count>0),xe=u?Math.hypot(u.p.x-t.x,u.p.z-t.z):1/0;if(u&&!C&&!w&&u.p.y-t.y>1.5&&xe<5&&be>=0&&!ei(e,t)){let n=Math.atan2(-(u.p.x-t.x),-(u.p.z-t.z)),r=Mi(e,t,Math.min(Math.floor(u.p.y+.02),Math.floor(t.y)+8),be,n);if(r)return r}if(n.clutch&&g&&f>=0&&!C&&!w){let r=Ni(e,t,i,f,n);if(r)return r}if(g&&f>=0){let[n,r,a]=dt(t),o=null;for(let[i,s,c]of e.bedCells(f)){let l=[i+.5-n,s+.3-r,c+.5-a],u=Math.hypot(...l),d=u>.01?Ze(e.world,[n,r,a],l.map(e=>e/u),u+.5):null;if(!d)continue;let p=e.world.get(d.x,d.y,d.z);if(p===0||p===21+t.team)continue;let m=_(p)===f;if(!m&&!mt(e,d.x,d.y,d.z))continue;let h=Si(t,p,e.oneHitBeds);if(h<0)continue;t.selected=h;let g=gt(e,t,p);if(Number.isFinite(g)&&((!o||m&&!o.isBed)&&(o={x:d.x,y:d.y,z:d.z,slot:h,need:g,isBed:m}),m))break}if(o&&(t.selected=o.slot,Math.hypot(o.x+.5-n,o.y+.5-r,o.z+.5-a)<=5)){i.breaking&&i.breaking.x===o.x&&i.breaking.y===o.y&&i.breaking.z===o.z&&i.breaking.need===o.need||(i.breaking={x:o.x,y:o.y,z:o.z,ticks:0,need:o.need}),t.swingTick=e.tickCount,++i.breaking.ticks>=o.need&&(bt(e,t,o.x,o.y,o.z),i.breaking=null);let s=o.x+.5-n,c=o.z+.5-a;return{...Pe,yaw:Math.atan2(-s,-c),pitch:Math.atan2(o.y+.5-r,Math.hypot(s,c))}}}else i.breaking=null;let Se=qr(e,t,i,O,k?.5:g?2.2:1.4,n),Ce=!g&&!C&&!w&&u!==null&&u.d<5,we=Se.yaw;Ce&&(we=Math.atan2(-(u.p.x-t.x),-(u.p.z-t.z))+i.aim);let[Te,M]=[-Math.sin(we),-Math.cos(we)],Ee=Math.floor(t.y)-1;e.tickCount%23==0&&(i.beat=Math.floor(Rn(t.id*3571+e.tickCount*4+11)*n.swing)),Ce?i.inReach++:i.inReach=0;let De=!n.sprint||t.sprinting||i.inReach>6;Ce&&De&&!_e&&(e.tickCount+i.beat)%n.swing===0&&(t.selected=Hr(t.inv),xt(e,t,u.p.id));let N=t.blocked&&!Se.sneak?Qr(e,t,we,Se.forward):0;if(Ce&&n.strafe){if(e.tickCount>=i.strafeUntil){i.strafe=Rn(t.id*7919+e.tickCount*3+5)<.5?-1:1;let n=r.sway;i.strafeUntil=e.tickCount+n+Math.floor(Rn(t.id*104729+e.tickCount*9+13)*n)}let n=Math.floor(t.x-M*i.strafe),a=Math.floor(t.z+Te*i.strafe);[-1,0,-2].some(t=>e.world.isSolid(n,Ee+1+t,a))&&(N=i.strafe)}let P=!Ce&&Ln(e,t,l,c);P||(i.waitSince=e.tickCount);let I=P&&e.tickCount-i.waitSince<Nr,L=Ce&&e.tickCount-t.lastHitTick<4,ke=I||L?0:Ce&&ge>1.6?1:Se.arrived?0:Se.forward,Ae=u!==null&&!g&&!C&&u.p.y-t.y>1.1&&ge<3;return Zr(e,t,{forward:ke,strafe:N,jump:Se.jump||Ae,sneak:Se.sneak,sprint:n.sprint&&!I&&(Ce||ke>0)&&!Se.sneak&&!Se.bridging,yaw:we,pitch:ve})}function na(e,t){if(e===`iron`)return 30;if(e===`gold`)return 150;let n=e===`diamond`?me:he;return n[Math.min(t,n.length-1)]}var ra=200;function ia(e,t){return e.replace(/[^\w -]/g,``).trim().slice(0,16)||`Player ${t}`}function aa(e,t,n){let r=t&&e.players.get(t.id)===t?t:null;r&&(r.noGravity=n&&r.alive)}var oa=`Rook.Vex.Moss.Pike.Wren.Juno.Kit.Ash.Briar.Cobble.Dune.Echo.Flint.Gale.Hazel.Ivy.Jade.Kestrel.Lark.Mica.Nettle.Oak.Peat.Quill.Reed.Sage.Thorn.Umber.Vale.Wisp.Yarrow.Zephyr.Alder.Aspen.Aster.Birch.Bramble.Brook.Cedar.Clover.Coral.Drift.Ember.Fable.Fen.Fern.Frost.Glade.Gorse.Hearth.Heron.Holly.Indigo.Iris.Jasper.Kite.Larch.Lichen.Linden.Maple.Marlow.Mint.Mist.Nix.Onyx.Opal.Orin.Pebble.Pine.Piper.Poppy.Prism.Rune.Rush.Sable.Shade.Slate.Sleet.Sorrel.Sparrow.Spruce.Storm.Tansy.Thrift.Tide.Tinder.Topaz.Tor.Tussock.Vapor.Velvet.Vesper.Willow.Winter.Yew.Zinnia.Bass.Crag.Loam.Sedge`.split(`.`);function sa(e){let t=Math.floor(e/oa.length);return t===0?oa[e]:`${oa[e%oa.length]} ${t+1}`}var ca=class{teamCount;options;matchTicks=12e3;startingIron=0;startingGold=0;generatorSpeed=1;blockMultiplier=1;oneHitBeds=!1;tntEnabled=!0;fireballPower=1;startingBlocks=0;teamNames=n(null);botPlan;botsAsleep=!1;map;tickCount=0;phase=`playing`;winner=null;suddenDeath=!1;beds;players=new Map;events=[];hits=[];changes=[];projectiles=[];fuses=[];gens;drops=[];pickups=[];nextDropId=1;teamChests=[];upgrades;forgeGems;mobs=[];nextMobId=1;emptyTeams=new Set;blasts=[];alerts=new Map;nextId=1;constructor(e={}){let t=e.teams===2?2:e.teams===3?3:4,r=Math.max(1,Math.min(100,Math.round(e.skill??zn[e.level??`normal`]??60))),i=Math.max(2,Math.min(30,Math.round(e.matchMinutes??10))),a=Math.max(0,Math.min(120,Math.round(e.startingIron??0))),o=Math.max(0,Math.min(99,Math.round(e.startingGold??0))),s=Number.isFinite(e.generatorSpeed)?Number(e.generatorSpeed):1,c=Math.max(fe,Math.min(4,s)),l=Math.max(1,Math.min(4,Math.round(e.blockMultiplier??1))),u=Number.isFinite(e.fireballPower)?Number(e.fireballPower):1,d=Math.round(Math.max(pe,Math.min(2,u))*100)/100,f=Math.max(0,Math.min(64,Math.round(e.startingBlocks??0))),p=e.oneHitBeds===!0,m=e.tntEnabled!==!1,h=n(e.teamNames);this.options={teams:t,bots:Math.max(0,Math.min(100,Math.round(e.bots??3))),botsPerTeam:e.botsPerTeam?e.botsPerTeam.slice(0,t):[],skill:r,team:Math.max(0,Math.min(t-1,Math.round(e.team??0))),map:e.map&&Rt.includes(e.map)?e.map:`isles`,matchMinutes:i,startingIron:a,startingGold:o,generatorSpeed:c,blockMultiplier:l,oneHitBeds:p,tntEnabled:m,fireballPower:d,startingBlocks:f,teamNames:h},this.matchTicks=i*60*20,this.startingIron=a,this.startingGold=o,this.generatorSpeed=c,this.blockMultiplier=l,this.oneHitBeds=p,this.tntEnabled=m,this.fireballPower=d,this.startingBlocks=f,this.teamNames=h,this.botPlan=e.botsPerTeam?e.botsPerTeam.slice(0,t).map(e=>Math.max(0,Math.min(100,Math.round(e)||0))):null,this.teamCount=this.options.teams,this.map=Zt(this.teamCount,this.options.map),this.beds=Array(this.teamCount).fill(!0),this.teamChests=Array.from({length:this.teamCount},()=>Ee(27)),this.gens=this.map.genSpots.map(e=>e.kind===`base`?{...e,next:Math.max(10,Math.round(na(`iron`,0)/this.generatorSpeed)),nextGold:Math.max(10,Math.round(na(`gold`,0)/this.generatorSpeed))}:{...e,next:Math.max(10,Math.round(na(e.kind,0)/this.generatorSpeed))}),this.upgrades=Array.from({length:this.teamCount},()=>Qe()),this.forgeGems=Array(this.teamCount).fill(0)}get world(){return this.map.world}get timeLeft(){return Math.max(0,Math.ceil((this.matchTicks-this.tickCount)/20))}bedCells(e){return Bt(this.map,e)}teamName(t){return this.teamNames[t]??e[t]?.name??`Team`}absorbWaterAround(e,t,n,r=4){let i=this.world,a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),u=0;for(let e=a-r;e<=a+r;e++)for(let t=o-r;t<=o+r;t++)for(let n=s-r;n<=s+r;n++)if(i.get(e,t,n)===l)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)for(let s=-r;s<=r;s++){if(a*a+o*o+s*s>r*r)continue;let l=e+a,d=t+o,f=n+s;i.get(l,d,f)===c&&(this.setBlock(l,d,f,0),u++)}return u}tierTicks(){return[0,Math.round(this.matchTicks/3),Math.round(2*this.matchTicks/3)]}join(e,t=null,n){return this.adopt(this.nextId++,e,n??this.pickTeam(),t)}adopt(e,t,n,i=null){if(this.emptyTeams.delete(n)){this.beds[n]=!0;for(let[e,t,i]of this.bedCells(n))this.setBlock(e,t,i,r+n)}let a={...Fe(0,0,0),id:e,name:ia(t,e),team:n,bot:i,input:{...Pe},health:20,alive:!1,eliminated:!1,respawnAt:null,inv:Ae(),bag:Ee(),ender:Ee(),selected:0,iron:0,gold:0,diamonds:0,emeralds:0,armor:0,permanentArmor:!1,armorItem:null,tools:[],speedUntil:0,jumpUntil:0,invisUntil:0,milkUntil:0,trapSlowUntil:0,fatigueUntil:0,trapCooldownUntil:0,hurtTicks:0,lastAttacker:null,lastHitTick:-1e3,swingTick:-1e3,blocked:!1,kills:0,streak:0,bedsBroken:0,damageDealt:0};return this.players.set(e,a),this.nextId=Math.max(this.nextId,e+1),this.spawn(a),a}remove(e){this.players.delete(e)}start(e){let t=this.join(e,null,this.options.team);if(this.botPlan){let e=0;for(let t=0;t<this.teamCount&&e<100;t++)for(let n=0;n<(this.botPlan[t]??0)&&e<100;n++)this.join(sa(e++),this.options.skill,t)}else for(let e=0;e<this.options.bots;e++)this.join(sa(e),this.options.skill);return this.dropEmptyBeds(),this.say(`Protect your bed, break theirs!`,`info`),t}tick(){this.tickCount++,this.phase===`playing`&&!this.suddenDeath&&this.tickCount>=this.matchTicks&&this.startSuddenDeath();for(let e of this.players.values())this.stepPlayer(e);this.stepProjectiles(),this.stepFuses(),this.stepMobs(),this.stepGenerators(),this.stepDrops(),this.checkWinner()}setBlock(t,n,r,i,a=!1){let o=this.world.get(t,n,r),s=this.world.isPlaced(t,n,r);if(this.world.set(t,n,r,i,a),this.changes.push({x:t,y:n,z:r,before:o,after:i}),i===0&&s&&o>=21&&o<21+e.length&&!this.world.isSolid(t,n-1,r)){let e=o-21;this.alert(e,`bridge`,`${this.teamName(e)} bridge was cut!`,160)}}alert(e,t,n,r){let i=`${e}:${t}`,a=this.alerts.get(i);return a!==void 0&&this.tickCount-a<r?!1:(this.alerts.set(i,this.tickCount),this.say(n,`error`),!0)}say(e,t,n,r,i){this.events.push({text:e,kind:t,to:n,parts:r,sound:i})}damage(e,t,n,r){if(!e.alive)return;n&&(e.lastAttacker={id:n.id,tick:this.tickCount});let i=this.upgrades[e.team]?.protection??0,a=Math.max(1,Math.round(t*(1-e.armor)*(1-.04*i)));e.health-=a,n&&n!==e&&(n.damageDealt+=a),e.health<=0&&this.kill(e,r)}kill(e,t){let n=e.lastAttacker&&this.tickCount-e.lastAttacker.tick<ra?this.players.get(e.lastAttacker.id):void 0;n&&(n.kills++,n.alive&&n.streak++),e.streak=0,e.alive=!1,e.lastAttacker=null,e.respawnAt=this.tickCount+60;let r=this.phase===`playing`&&!this.beds[e.team];r&&(e.eliminated=!0,e.respawnAt=null);let i=t===`fell into the void`,a=r?` (FINAL KILL)`:``,o=r?[{text:a,strong:!0}]:[],s,c;if(i&&n)s=`${n.name} knocked ${e.name} into the void${a}`,c=[{text:n.name,team:n.team},{text:` knocked `},{text:e.name,team:e.team},{text:` into the void`},...o];else if(n)s=`${n.name} killed ${e.name}${a}`,c=[{text:n.name,team:n.team},{text:` killed `},{text:e.name,team:e.team},...o];else{let n=e.name===`You`?t.replace(/^was /,`were `):t;s=`${e.name} ${n}${a}`,c=[{text:e.name,team:e.team},{text:` ${n}`},...o]}if(this.say(s,`kill`,void 0,c),n?.alive&&(n.streak===2||n.streak===3||n.streak===5)){let e=n.name===`You`?` are on a `:` is on a `;this.say(`${n.name}${e}${n.streak} kill streak!`,`kill`,void 0,[{text:n.name,team:n.team},{text:`${e}${n.streak} kill streak!`,strong:!0}])}r&&this.announceTeamOut(e.team),Object.assign(e,Fe(...this.map.spectator),{pitch:-.6}),r&&e.bot!==null&&this.removeOutBots()}removeOutBots(){for(let e of[...this.players.values()])e.bot!==null&&e.eliminated&&this.players.delete(e.id)}startSuddenDeath(){if(!(this.suddenDeath||this.phase!==`playing`)){this.suddenDeath=!0,this.say(`Sudden death! Every bed is gone.`,`bed`,void 0,[{text:`Sudden death!`,strong:!0},{text:` Every bed is gone.`}],`bed`);for(let e=0;e<this.teamCount;e++)this.beds[e]&&this.bedDestroyed(e)}}addBots(e,t){let n=0;for(let r=0;r<this.teamCount&&n<100;r++)for(let i=0;i<(e[r]??0)&&n<100;i++)this.join(sa(n++),t,r);this.dropEmptyBeds(),this.say(`Protect your bed, break theirs!`,`info`)}bedDestroyed(e){this.beds[e]=!1;for(let[t,n,i]of this.bedCells(e))this.world.get(t,n,i)===r+e&&this.setBlock(t,n,i,0);for(let t of this.players.values())t.team!==e||t.alive||t.eliminated||(t.eliminated=!0,t.respawnAt=null);this.announceTeamOut(e),this.removeOutBots()}announceTeamOut(e){for(let t of this.players.values())if(t.team===e&&!t.eliminated)return;let t=this.teamName(e);this.say(`${t} team is out!`,`kill`,void 0,[{text:t,team:e,strong:!0},{text:` team is out!`,strong:!0}])}pickTeam(){let e=Array(this.teamCount).fill(0);for(let t of this.players.values())e[t.team]++;return[...e.keys()].reduce((t,n)=>e[n]<e[t]?n:t)}spawn(e){let[t,n,r]=this.map.spawns[e.team],[i,a]=qt(e.team,this.teamCount),o=t,s=r;for(let i=0;i<12;i++){let a=Rn(e.id*97+this.tickCount*13+i)*Math.PI*2,c=Math.sqrt(Rn(e.id*193+this.tickCount*7+i*5))*4,l=Math.floor(t+Math.cos(a)*c)+.5,u=Math.floor(r+Math.sin(a)*c)+.5,d=Math.floor(n);if(!this.world.isSolid(Math.floor(l),d,Math.floor(u))&&this.world.isSolid(Math.floor(l),d-1,Math.floor(u))){o=l,s=u;break}}Object.assign(e,Fe(o,n,s));let c=this.tickCount===0;Object.assign(e,{yaw:Math.atan2(i,a),health:20,alive:!0,respawnAt:null,inv:Ae(),selected:0,iron:c?this.startingIron:0,gold:c?this.startingGold:0,diamonds:0,emeralds:0,armor:0,speedUntil:0,jumpUntil:0,invisUntil:0,milkUntil:0,trapSlowUntil:0,fatigueUntil:0,trapCooldownUntil:0,hurtTicks:0}),c&&this.startingBlocks>0&&je(e.inv,`wool`,this.startingBlocks),e.permanentArmor&&e.armorItem&&(e.armor=N[e.armorItem].armor??0);for(let t of e.tools)je(e.inv,t,1);e.input={...Pe,yaw:e.yaw}}stepPlayer(e){if(e.hurtTicks>0&&e.hurtTicks--,!e.alive){e.respawnAt!==null&&this.tickCount>=e.respawnAt&&this.spawn(e);return}if(e.speedBoost=this.tickCount<e.speedUntil?ye:1,e.jumpBoost=this.tickCount<e.jumpUntil?be:1,this.tickCount<e.trapSlowUntil&&(e.speedBoost*=.5),this.hasBlock(e.x,e.y,e.z,c)&&(e.speedBoost*=.55),this.upgrades[e.team].healPool&&this.tickCount%20==0&&e.health<20&&this.nearShop(e,e.team)&&(e.health=Math.min(20,e.health+1)),this.checkTraps(e),this.botsAsleep&&e.bot!==null)return;let t=Je(this.world,e,e.bot===null?e.input:ta(this,e));e.blocked=t.blocked;let n=this.hasBlock(e.x,e.y,e.z,c)||this.hasBlock(e.x,e.y+1,e.z,c);t.fallDamage>0&&!n&&this.damage(e,t.fallDamage,null,`hit the ground too hard`),e.alive&&e.y<2&&this.kill(e,`fell into the void`)}hasBlock(e,t,n,r){return this.world.get(Math.floor(e),Math.floor(t),Math.floor(n))===r||this.world.get(Math.floor(e),Math.floor(t+1),Math.floor(n))===r}nearShop(e,t){let[n,r,i]=this.map.shops[t];return Math.hypot(e.x-(n+.5),e.y-(r+.5),e.z-(i+.5))<8}checkTraps(e){if(!(this.tickCount<e.trapCooldownUntil||this.tickCount<e.milkUntil))for(let t=0;t<this.teamCount;t++){if(t===e.team)continue;let n=this.upgrades[t].traps;if(n.length===0||!this.nearShop(e,t))continue;let r=n.shift();e.trapCooldownUntil=this.tickCount+200,this.fireTrap(t,e,r);break}}fireTrap(e,t,n){let r=this.teamName(e);if(n===`its_a_trap`)t.trapSlowUntil=this.tickCount+160,this.say(`${r} trap: you are slowed!`,`error`,t.id),this.say(`${r} It's a Trap! fired on ${t.name}`,`info`);else if(n===`counter`)for(let t of this.players.values())t.team===e&&t.alive&&(t.speedUntil=this.tickCount+300,t.jumpUntil=this.tickCount+300,this.say(`Counter-Offensive: Speed and Jump for 15 seconds`,`info`,t.id));else if(n===`alarm`)for(let n of this.players.values())n.team===e&&n.alive&&this.say(`Alarm: ${t.name} is at your base!`,`error`,n.id);else t.fatigueUntil=this.tickCount+200,this.say(`${r} trap: your mining is slowed!`,`error`,t.id)}generatorTier(){let e=0,t=this.tierTicks();for(let n=1;n<t.length;n++)this.tickCount>=t[n]&&(e=n);return e}get nextGeneratorTierIn(){let e=this.tierTicks()[this.generatorTier()+1];return e===void 0?null:Math.max(0,Math.ceil((e-this.tickCount)/20))}dropResource(e,t,n,r,i){this.drops.length>=120&&this.drops.shift();let a={id:this.nextDropId++,kind:e,x:t,y:n,z:r,born:this.tickCount};i!==void 0&&(a.prefer=i),this.drops.push(a)}onPad(e,t){return e.alive&&Math.floor(e.y-.05)===t.y&&Math.abs(Math.floor(e.x)-t.x)<=1&&Math.abs(Math.floor(e.z)-t.z)<=1}dropForPad(e,t,n){let r=0;for(let i of n??this.players.values())this.onPad(i,e)&&(this.dropResource(t,e.x+.5,e.y+1,e.z+.5,i.id),r++);r===0&&this.dropResource(t,e.x+.5,e.y+1,e.z+.5)}giveResource(e,t){if(t===`iron`)e.iron++;else if(t===`gold`)e.gold++;else if(t===`diamond`){if(e.diamonds>=99)return!1;e.diamonds++}else{if(e.emeralds>=99)return!1;e.emeralds++}return!0}stepGenerators(){if(this.phase!==`playing`)return;let e=this.generatorTier();for(let t of this.gens){let n=t.team===void 0?0:this.upgrades[t.team].forge,r=(t.kind===`diamond`||t.kind===`emerald`?1:ct[n])*this.generatorSpeed;t.kind===`base`?(this.tickCount>=t.next&&(t.next=this.tickCount+Math.max(10,Math.round(na(`iron`,e)/r)),this.dropForPad(t,`iron`)),this.tickCount>=(t.nextGold??1/0)&&(t.nextGold=this.tickCount+Math.max(10,Math.round(na(`gold`,e)/r)),this.dropForPad(t,`gold`))):this.tickCount<t.next||(t.next=this.tickCount+Math.max(10,Math.round(na(t.kind,e)/r)),this.dropForPad(t,t.kind))}for(let e=0;e<this.teamCount;e++){let t=this.upgrades[e].forge;if(t<3||this.tickCount<this.forgeGems[e])continue;this.forgeGems[e]=this.tickCount+(t>=4?30:60)*20;let n=this.gens.find(t=>t.kind===`base`&&t.team===e);if(!n)continue;let r=[...this.players.values()].filter(t=>t.team===e);this.dropForPad(n,`emerald`,r)}}stepDrops(){if(this.phase===`playing`)for(let e=this.drops.length-1;e>=0;e--){let t=this.drops[e],n=this.tickCount-t.born;if(n>=6e3){this.drops.splice(e,1);continue}if(n<8)continue;let r=!1;for(let e of this.players.values()){if(!e.alive||t.prefer!==void 0&&t.prefer!==e.id&&n<40)continue;let i=t.y-e.y;if(i<-.5||i>2)continue;let a=e.x-t.x,o=e.z-t.z;if(!(a*a+o*o>3.24)&&this.giveResource(e,t.kind)){this.pickups.push({x:t.x,y:t.y,z:t.z,kind:t.kind,by:e.id}),r=!0;break}}r&&this.drops.splice(e,1)}}dropEmptyBeds(){let e=new Set;for(let t of this.players.values())e.add(t.team);for(let t=0;t<this.teamCount;t++)if(!e.has(t)){this.emptyTeams.add(t),this.beds[t]=!1;for(let[e,n,i]of this.bedCells(t))this.world.get(e,n,i)===r+t&&this.setBlock(e,n,i,0)}}stepProjectiles(){for(let e=this.projectiles.length-1;e>=0;e--){let t=this.projectiles[e];t.kind===`fireball`?t.vy-=ve:t.kind===`arrow`?t.vy-=Ce:t.vy-=Te;let n=Math.hypot(t.vx,t.vy,t.vz),r=n>0?[t.vx/n,t.vy/n,t.vz/n]:[0,-1,0],i=n,a=Ze(this.world,[t.x,t.y,t.z],r,n+.2);a&&(i=Math.min(i,a.distance));let o=this.players.get(t.owner),s=o?o.team:t.team,c=null;for(let e of this.players.values()){if(!e.alive||e.id===t.owner||t.kind!==`fireball`&&s!==void 0&&e.team===s)continue;let a=Xe([t.x,t.y,t.z],r,Re(e.x,e.y,e.z,e.sneaking),n);a&&a.distance<=i&&(i=a.distance,c=e)}if(t.life--,i<n||t.life<=0||t.y<-2){let a=Math.min(i,n),s=t.x+r[0]*a,l=t.y+r[1]*a,u=t.z+r[2]*a;t.kind===`fireball`?Dt(this,s,l,u,ge*this.fireballPower,t.owner):t.kind===`arrow`?c&&(c.vx+=r[0]*(t.knockback??.3),c.vz+=r[2]*(t.knockback??.3),c.vy=.24,this.hits.push({target:c.id,by:t.owner,damage:t.damage??6,crit:!1}),this.damage(c,t.damage??6,o??null,`was shot`)):t.kind===`pearl`?this.landPearl(o,s,l,u):t.kind===`bridge`?o&&this.buildBridge(o,s,l,u):t.kind===`bug`&&l>2&&o&&this.spawnMob(`bug`,o.team,t.owner,s,l,u),this.projectiles.splice(e,1)}else t.x+=t.vx,t.y+=t.vy,t.z+=t.vz}}landPearl(e,t,n,r){if(!e||!e.alive)return;let i=Math.floor(n);this.world.isSolid(Math.floor(t),i,Math.floor(r))&&i++,!this.world.isSolid(Math.floor(t),i+1,Math.floor(r))&&(e.x=Math.floor(t)+.5,e.y=Math.max(3,i),e.z=Math.floor(r)+.5,e.vx=e.vy=e.vz=0,e.onGround=!1,e.fallDistance=0,this.say(`Ender pearl: you teleported`,`info`,e.id),this.damage(e,5,null,`used an ender pearl`))}buildBridge(e,t,n,r){let i=t-e.x,a=r-e.z,o=Math.min(18,Math.max(1,Math.ceil(Math.hypot(i,a)))),s=!0;for(let t=1;t<=o;t++){let r=t/o,c=Math.floor(e.x+i*r),l=Math.floor(e.z+a*r),u=Math.floor(e.y+(n-e.y)*r);if(u<=2||!this.world.inBounds(c,u,l)||this.world.get(c,u,l)!==0){s=!1;continue}let d=s||this.world.isSolid(c,u-1,l);s=d,d&&this.setBlock(c,u,l,21+e.team,!0)}}spawnMob(e,t,n,r,i,a){this.mobs.length>=10&&this.mobs.shift();let o={...Fe(r,i,a),id:this.nextMobId++,kind:e,team:t,owner:n,health:e===`golem`?40:4,life:e===`golem`?M:600,hitAt:0,blocked:!1};return this.mobs.push(o),o}damageMob(e,t,n){if(e.health-=t,e.health>0)return;let r=this.mobs.indexOf(e);r>=0&&this.mobs.splice(r,1);let i=e.kind===`golem`?`iron golem`:`bed bug`;this.say(`${n?.name??`A player`} killed an enemy ${i}`,`info`)}stepMobs(){for(let e=this.mobs.length-1;e>=0;e--){let t=this.mobs[e];if(--t.life<=0||t.y<2){this.mobs.splice(e,1);continue}let n=null,r=t.kind===`golem`?14:11;for(let e of this.players.values()){if(!e.alive||e.team===t.team)continue;let i=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);i<r&&(r=i,n=e)}if(!n){Je(this.world,t,{...Pe,yaw:t.yaw});continue}let i=n.x-t.x,a=n.z-t.z,o=Math.hypot(i,a),s={...Pe,forward:+(o>1.6),jump:t.blocked,yaw:Math.atan2(-i,-a)};if(t.blocked=Je(this.world,t,s).blocked,o>2.4||Math.abs(n.y-t.y)>2||this.tickCount<t.hitAt)continue;t.hitAt=this.tickCount+20;let c=o||1;n.vx=i/c*.45,n.vz=a/c*.45,n.vy=.3,n.onGround=!1;let l=t.kind===`golem`?4:1;this.hits.push({target:n.id,by:t.owner,damage:l,crit:!1}),this.damage(n,l,this.players.get(t.owner)??null,t.kind===`golem`?`was hit by an iron golem`:`was bitten by a bed bug`)}}stepFuses(){for(let e=this.fuses.length-1;e>=0;e--){let t=this.fuses[e];if(this.world.get(t.x,t.y,t.z)!==13)this.fuses.splice(e,1);else{for(t.vy=Math.max(-1,t.vy-.04),t.fall-=t.vy;t.fall>=1;){if(this.world.get(t.x,t.y-1,t.z)!==0){t.fall=0,t.vy=0;break}this.setBlock(t.x,t.y,t.z,0),this.setBlock(t.x,t.y-1,t.z,13,!0),--t.y,--t.fall}this.tickCount<t.at||(this.fuses.splice(e,1),Dt(this,t.x+.5,t.y+.5,t.z+.5,ge,t.owner))}}}checkWinner(){if(this.phase!==`playing`)return;let e=[...new Set([...this.players.values()].filter(e=>!e.eliminated).map(e=>e.team))];e.length>1||(this.phase=`over`,this.winner=e[0]??null,this.say(this.winner===null?`Nobody wins`:`${this.teamName(this.winner)} wins!`,`win`))}};function la(e){let t=[];for(let n=0;n<e.length;){let r=e[n],i=n+1;for(;i<e.length&&e[i]===r;)i++;t.push(`${r.toString(36)}:${(i-n).toString(36)}`),n=i}return t.join(`,`)}function ua(e,t){let n=new Uint8Array(t),r=0;for(let i of e.split(`,`)){let[e,a]=i.split(`:`),o=parseInt(a,36);!isFinite(o)||o<=0||(n.fill(parseInt(e,36),r,Math.min(t,r+o)),r+=o)}return n}var da=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`;function fa(){let e=``;for(let t=0;t<4;t++)e+=da[Math.floor(Math.random()*31)];return e}function pa(e){return e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6)}function ma(e){return{id:e.id,name:e.name,team:e.team,bot:e.bot,x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.pitch,onGround:e.onGround,sneaking:e.sneaking,sprinting:e.sprinting,noGravity:e.noGravity,health:e.health,alive:e.alive,eliminated:e.eliminated,respawnAt:e.respawnAt,iron:e.iron,gold:e.gold,diamonds:e.diamonds,emeralds:e.emeralds,armor:e.armor,permanentArmor:e.permanentArmor,armorItem:e.armorItem,tools:[...e.tools],speedUntil:e.speedUntil,jumpUntil:e.jumpUntil,invisUntil:e.invisUntil,milkUntil:e.milkUntil,trapSlowUntil:e.trapSlowUntil,fatigueUntil:e.fatigueUntil,trapCooldownUntil:e.trapCooldownUntil,selected:e.selected,inv:De(e.inv),bag:De(e.bag),ender:De(e.ender),hurtTicks:e.hurtTicks,swingTick:e.swingTick,kills:e.kills,streak:e.streak,bedsBroken:e.bedsBroken,damageDealt:e.damageDealt}}function ha(e,t){e.name=t.name,e.team=t.team,e.bot=t.bot,Object.assign(e,{x:t.x,y:t.y,z:t.z,yaw:t.yaw,pitch:t.pitch,onGround:t.onGround,sneaking:t.sneaking,sprinting:t.sprinting}),e.health=t.health,e.alive=t.alive,e.noGravity=t.noGravity===!0&&e.alive,e.eliminated=t.eliminated,e.respawnAt=t.respawnAt,e.iron=t.iron,e.gold=t.gold,e.diamonds=t.diamonds,e.emeralds=t.emeralds,e.armor=t.armor,e.permanentArmor=t.permanentArmor===!0,e.armorItem=t.armorItem??null,e.tools=(t.tools??[]).slice(),e.speedUntil=t.speedUntil,e.jumpUntil=t.jumpUntil,e.invisUntil=t.invisUntil??0,e.milkUntil=t.milkUntil??0,e.trapSlowUntil=t.trapSlowUntil??0,e.fatigueUntil=t.fatigueUntil??0,e.trapCooldownUntil=t.trapCooldownUntil??0,e.selected=t.selected,e.inv=t.inv.map(e=>e?{item:e.item,count:e.count}:null),e.bag=t.bag?t.bag.map(e=>e?{item:e.item,count:e.count}:null):Ee(),e.ender=t.ender?t.ender.map(e=>e?{item:e.item,count:e.count}:null):Ee(),e.hurtTicks=t.hurtTicks,e.swingTick=t.swingTick,e.kills=t.kills,e.streak=t.streak??0,e.bedsBroken=t.bedsBroken??0,e.damageDealt=t.damageDealt??0}function ga(e,t,n,r,i=[]){return{tick:e.tickCount,phase:e.phase,winner:e.winner,suddenDeath:e.suddenDeath,beds:[...e.beds],players:[...e.players.values()].map(ma),gens:e.gens.map(e=>({...e})),drops:e.drops.map(e=>({...e})),events:t.map(e=>({...e})),hits:n.map(e=>({...e})),changes:r.map(e=>({...e})),pickups:i.map(e=>({...e})),projectiles:e.projectiles.map(e=>({...e})),fuses:e.fuses.map(e=>({...e})),teamChests:e.teamChests.map(De),upgrades:e.upgrades.map(e=>({...e,traps:[...e.traps]})),mobs:e.mobs.map(e=>({...e}))}}function _a(e,t){return{tick:e.tickCount,phase:e.phase,winner:e.winner,suddenDeath:e.suddenDeath,teams:e.teamCount,map:e.options.map,matchMinutes:e.options.matchMinutes,startingIron:e.startingIron,startingGold:e.startingGold,generatorSpeed:e.generatorSpeed,blockMultiplier:e.blockMultiplier,oneHitBeds:e.oneHitBeds,tntEnabled:e.tntEnabled,fireballPower:e.fireballPower,startingBlocks:e.startingBlocks,teamNames:[...e.teamNames],matchTicks:e.matchTicks,beds:[...e.beds],players:[...e.players.values()].map(ma),gens:e.gens.map(e=>({...e})),drops:e.drops.map(e=>({...e})),teamChests:e.teamChests.map(De),upgrades:e.upgrades.map(e=>({...e,traps:[...e.traps]})),forgeGems:[...e.forgeGems],mobs:e.mobs.map(e=>({...e})),world:t}}function va(e,t){if(e.tickCount=t.tick,e.phase=t.phase,e.winner=t.winner,e.suddenDeath=t.suddenDeath,e.beds=[...t.beds],e.events=t.events.map(e=>({...e,parts:e.parts?.map(e=>({...e}))})),e.hits=t.hits.map(e=>({...e})),e.changes=t.changes.map(e=>({...e})),e.pickups=(t.pickups??[]).map(e=>({...e})),e.projectiles=t.projectiles.map(e=>({...e})),e.fuses=t.fuses.map(e=>({...e})),t.gens){if(t.gens.length===e.gens.length)for(let n=0;n<t.gens.length;n++)Object.assign(e.gens[n],t.gens[n]);else{e.gens.length=0;for(let n of t.gens)e.gens.push({...n})}}t.drops&&(e.drops=t.drops.map(e=>({...e}))),t.teamChests?e.teamChests=t.teamChests.map(De):e.teamChests.length!==e.teamCount&&(e.teamChests=Array.from({length:e.teamCount},()=>Ee(27))),t.upgrades&&(e.upgrades=t.upgrades.map(e=>({...e,traps:[...e.traps]}))),e.mobs=(t.mobs??[]).map(e=>({...e}));let n=new Set;for(let r of t.players)n.add(r.id),ha(e.players.get(r.id)??e.adopt(r.id,r.name,r.team,r.bot),r);for(let t of[...e.players.keys()])n.has(t)||e.remove(t)}function ya(e,t){t.matchTicks!==void 0&&t.matchTicks>0&&(e.matchTicks=t.matchTicks),t.startingIron!==void 0&&(e.startingIron=t.startingIron),t.startingGold!==void 0&&(e.startingGold=t.startingGold),t.generatorSpeed!==void 0&&Number.isFinite(t.generatorSpeed)&&(e.generatorSpeed=t.generatorSpeed),t.blockMultiplier!==void 0&&(e.blockMultiplier=Math.max(1,Math.min(4,Math.round(t.blockMultiplier)))),t.oneHitBeds!==void 0&&(e.oneHitBeds=t.oneHitBeds===!0),t.tntEnabled!==void 0&&(e.tntEnabled=t.tntEnabled!==!1),t.fireballPower!==void 0&&Number.isFinite(t.fireballPower)&&(e.fireballPower=Math.max(pe,Math.min(2,t.fireballPower))),t.startingBlocks!==void 0&&(e.startingBlocks=Math.max(0,Math.min(64,Math.round(t.startingBlocks)))),t.teamNames!==void 0&&(e.teamNames=n(t.teamNames)),e.world.cells.set(ua(t.world,e.world.cells.length)),e.gens.length=0;for(let n of t.gens)e.gens.push({...n});e.drops=(t.drops??[]).map(e=>({...e})),e.upgrades=t.upgrades.map(e=>({...e,traps:[...e.traps]})),e.forgeGems=[...t.forgeGems],va(e,{...t,events:[],hits:[],changes:[],pickups:[],projectiles:[],fuses:[]})}var ba=`bedwars-lite:relay`,xa=[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`,`wss://test.mosquitto.org:8081/mqtt`];function Sa(){if(typeof location>`u`||typeof document>`u`)return``;try{let e=new URLSearchParams(location.search).get(`relay`);if(e)return e;let t=localStorage.getItem(ba);if(t)return t}catch{}return document.querySelector(`meta[name="relay"]`)?.getAttribute(`content`)??``}function Ca(e,t){let n=new URL(e||`/room`,location.href);return(n.pathname===`/`||n.pathname===``)&&(n.pathname=`/room`),n.protocol=n.protocol===`https:`||n.protocol===`wss:`?`wss:`:`ws:`,n.searchParams.set(`code`,pa(t)),n.toString()}function wa(){return typeof location<`u`&&typeof document<`u`}function Ta(e){if(!wa())return Ua(e);let t=Sa();return t?t.trim().toLowerCase()===`local`?Ua(e):Da(t,e):Ha(e)}function Ea(){return Math.random().toString(36).slice(2)+Date.now().toString(36)}function Da(e,t){let n=Ea(),r=new WebSocket(Ca(e,t)),i=[],a={self:n,onMessage:()=>{},onClosed:()=>{},send(e){let t=JSON.stringify({from:n,message:e});r.readyState===WebSocket.OPEN?r.send(t):r.readyState===WebSocket.CONNECTING&&i.push(t)},close(){r.onclose=null,r.close()}};return r.onopen=()=>{for(let e of i.splice(0))r.send(e)},r.onmessage=e=>{try{let t=JSON.parse(String(e.data));t.from&&t.from!==n&&a.onMessage(t.from,t.message)}catch{}},r.onclose=()=>a.onClosed(),a}function Oa(e){return`offbedwars/relay/v1/${pa(e)||`OPEN`}`}var ka=new TextEncoder,Aa=new TextDecoder,ja=new Uint8Array([192,0]),Ma=new Uint8Array([224,0]);function Na(e){let t=[],n=e;do{let e=n%128;n=Math.floor(n/128),n>0&&(e|=128),t.push(e)}while(n>0);return t}function Pa(e,t){let n=Na(t.length),r=new Uint8Array(1+n.length+t.length);return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}function Fa(e){let t=ka.encode(e);return[t.length>>8,t.length&255,...t]}function Ia(e){return Pa(16,[...Fa(`MQTT`),4,2,0,30,...Fa(e)])}function La(e){return Pa(130,[0,1,...Fa(e),0])}function Ra(e,t){let n=ka.encode(e),r=new Uint8Array(2+n.length+t.length);return r[0]=n.length>>8,r[1]=n.length&255,r.set(n,2),r.set(t,2+n.length),Pa(48,r)}function za(e,t){let n=new Uint8Array(e.buf.length+t.length);n.set(e.buf),n.set(t,e.buf.length);let r=[],i=0;for(;n.length-i>=2;){let e=1,t=0,a=i+1,o=!1;for(let r=0;r<4&&!(a>=n.length);r++){let r=n[a++];if(t+=(r&127)*e,!(r&128)){o=!0;break}e*=128}if(!o)break;if(t>8388608){i=n.length;break}let s=a-i+t;if(n.length-i<s)break;r.push({type:n[i]>>4,flags:n[i]&15,body:n.slice(a,a+t)}),i+=s}return e.buf=i===0?n:n.slice(i),r}function Ba(e){return e instanceof ArrayBuffer?new Uint8Array(e):ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):typeof e==`string`?ka.encode(e):null}function Va(e,t,n,r){if(e.length<2)return;let i=e[0]<<8|e[1],a=t>>1&3,o=2+i;if(a>0&&(o+=2),o>e.length)return;let s;try{s=JSON.parse(Aa.decode(e.subarray(o)))}catch{return}if(!s||typeof s!=`object`)return;let c=s;typeof c.from==`string`&&c.from&&c.from!==n&&r(c.from,c.message)}function Ha(e,t={}){let n=t.self??Ea(),r=t.brokers&&t.brokers.length>0?[...t.brokers]:[...xa],i=Oa(e),a=t.connectTimeoutMs??6e3,o=`bw${Ea().replace(/[^a-z0-9]/gi,``).slice(0,20)}`,s=[],c={buf:new Uint8Array},l=null,u=0,d=0,f=!1,p=!1,m,h,g={self:n,onMessage:()=>{},onClosed:()=>{},send(e){if(p)return;let t=JSON.stringify({from:n,message:e});f&&l&&l.readyState===WebSocket.OPEN?_(l,t):(s.length>=512&&s.shift(),s.push(t))},close(){p||(p=!0,v(!0),s.length=0)}};function _(e,t){try{e.send(Ra(i,ka.encode(t)))}catch{}}function v(e){m!==void 0&&clearTimeout(m),m=void 0,h!==void 0&&clearInterval(h),h=void 0;let t=l;if(l=null,t){if(t.onopen=null,t.onmessage=null,t.onerror=null,t.onclose=null,e&&t.readyState===WebSocket.OPEN)try{t.send(Ma)}catch{}try{t.close()}catch{}}}function y(){p||(p=!0,v(!1),g.onClosed())}function b(e,t){if(!(p||e!==d||f))for(f=!0,m!==void 0&&clearTimeout(m),m=void 0,h=setInterval(()=>{if(!(p||e!==d||t.readyState!==WebSocket.OPEN))try{t.send(ja)}catch{}},15e3);s.length>0&&t.readyState===WebSocket.OPEN;)_(t,s.shift())}function x(e){p||e!==d||(f?y():(v(!1),u++,u<r.length?S():y()))}function S(){let e=++d;f=!1,c.buf=new Uint8Array;let t=r[u],s;try{s=new WebSocket(t,[`mqtt`])}catch{if(u++,p)return;u<r.length?S():y();return}l=s;try{s.binaryType=`arraybuffer`}catch{}m=setTimeout(()=>x(e),a),s.onopen=()=>{if(!(p||e!==d))try{s.send(Ia(o))}catch{x(e)}},s.onmessage=t=>{if(p||e!==d)return;let r=Ba(t.data);if(!r)return;let a;try{a=za(c,r)}catch{x(e);return}for(let t of a)if(t.type===2){if(t.body.length<2||t.body[1]!==0){x(e);return}try{s.send(La(i))}catch{x(e);return}}else if(t.type===9){if(t.body.length<3||t.body[2]&128){x(e);return}b(e,s)}else t.type===3&&Va(t.body,t.flags,n,(e,t)=>g.onMessage(e,t))},s.onerror=()=>x(e),s.onclose=()=>x(e)}return S(),g}function Ua(e){let t=new BroadcastChannel(`bedwars-lite:${pa(e)}`),n=Ea(),r={self:n,onMessage:()=>{},onClosed:()=>{},send(e){t.postMessage({from:n,message:e})},close(){t.close()}};return t.onmessage=e=>{let t=e.data;t&&t.from&&t.from!==n&&r.onMessage(t.from,t.message)},r}var Wa=2,Ga=80,Ka=2500,qa=6e3,Ja=4e3,Ya=2e3,Xa=5e3,Za=1e3,Qa=700,$a=100,eo=500,to=(e,t,n)=>Math.max(t,Math.min(n,e));function no(e,t){return e.replace(/[^\w -]/g,``).trim().slice(0,16)||`Player ${t}`}function ro(e){return typeof e==`string`?e.trim().slice(0,24):``}function io(e){let t=e.teams===2?2:e.teams===3?3:4,r=Math.max(1,Math.floor(100/t)),i=Number.isFinite(e.generatorSpeed)?Number(e.generatorSpeed):1,a=Number.isFinite(e.fireballPower)?Number(e.fireballPower):1;return{teams:t,botsPerTeam:Array.from({length:t},(t,n)=>to(Math.round(e.botsPerTeam[n]??0),0,r)),skill:to(Math.round(e.skill),1,100),map:Rt.includes(e.map)?e.map:`isles`,matchMinutes:to(Math.round(e.matchMinutes??10),2,30),startingIron:to(Math.round(e.startingIron??0),0,120),startingGold:to(Math.round(e.startingGold??0),0,99),generatorSpeed:to(i,fe,4),blockMultiplier:to(Math.round(e.blockMultiplier??1),1,4),oneHitBeds:e.oneHitBeds===!0,tntEnabled:e.tntEnabled!==!1,fireballPower:Math.round(to(a,pe,2)*100)/100,startingBlocks:to(Math.round(e.startingBlocks??0),0,64),teamNames:n(e.teamNames)}}function ao(e){let t=new Map;for(let n of e.players){let e=n.vote;e&&Rt.includes(e)&&t.set(e,(t.get(e)??0)+1)}if(t.size===0)return e.settings.map;let n=Math.max(...t.values()),r=[...t.entries()].filter(([,e])=>e===n).map(([e])=>e);if(r.length===1)return r[0];let i=e.players.find(e=>e.host);return i?.vote&&r.includes(i.vote)?i.vote:r.includes(e.settings.map)?e.settings.map:Rt.find(e=>r.includes(e))??e.settings.map}var oo=class e{code;room=null;playerId=-1;authority=!1;owner;lobby=null;onJoined=()=>{};onLobby=()=>{};onReady=()=>{};onRematch=()=>{};onClosed=()=>{};onHostLost=()=>{};transport;visible=!0;wantedName;wantedTeam;password=``;wantedPassword;ids=new Map;inputs=new Map;seen=new Map;heard=new Map;guestDue=new Map;events=[];hits=[];changes=[];pickups=[];waiting=[];refresh=!1;sends=0;sinceSnap=0;started=performance.now();lastSnap=performance.now();hostFrom=``;lastHostAt=performance.now();hostDue=0;hostVisible=!0;takeAskedAt=0;lost=!1;nextPlayerId=2;guardUntil=0;timers=[];closed=!1;constructor(e,t,n,r,i,a=``){if(this.code=e,this.owner=t,this.playerId=t?1:-1,this.authority=t,this.wantedName=no(n,0),this.wantedTeam=Math.max(0,Math.round(r)||0),this.wantedPassword=ro(a),t){this.password=this.wantedPassword;let t=io(i??{teams:4,botsPerTeam:[1,1,1,1],skill:60,map:`isles`,matchMinutes:10,startingIron:0,startingGold:0,generatorSpeed:1});this.lobby={code:e,hostId:1,settings:t,players:[{id:1,name:no(n,1),team:to(Math.round(r)||0,0,t.teams-1),host:!0,ready:!0,vote:null}],locked:!!this.password}}this.transport=Ta(e),this.transport.onMessage=(e,t)=>this.receive(e,t),this.transport.onClosed=()=>{this.closed||(this.close(),this.onClosed(`The room connection failed. Check the relay server and the room code.`))},this.timers.push(setInterval(()=>this.send({t:`here`,id:this.playerId,visible:this.visible}),Qa),setInterval(()=>this.watchdog(),500)),t||this.send({t:`hello`,name:this.wantedName,team:this.wantedTeam,password:this.wantedPassword})}static hostLobby(t,n,r,i=0,a=``){return new e(t,!0,r,i,n,a)}static join(t,n,r=0,i=``){return new e(t,!1,n,r,null,i)}updateLobby(e){if(!this.owner||!this.lobby||this.room)return;let t=io({...this.lobby.settings,...e}),n=this.lobby.players.map(e=>({...e,team:Math.min(e.team,t.teams-1)}));this.lobby={...this.lobby,settings:t,players:n},this.broadcastLobby(),this.onLobby(this.lobby)}setPassword(e){this.owner&&this.lobby&&!this.room&&(this.password=ro(e),this.lobby={...this.lobby,locked:!!this.password},this.broadcastLobby(),this.onLobby(this.lobby))}setTeam(e){this.lobby&&(this.owner?this.changeLobbyPlayer(1,{team:e}):this.send({t:`team`,team:e}))}setReady(e){this.lobby&&!this.owner&&this.send({t:`ready`,ready:!!e})}voteMap(e){this.lobby&&Rt.includes(e)&&(this.owner?this.changeLobbyPlayer(1,{vote:e}):this.send({t:`vote`,map:e}))}kickPlayer(e){if(this.owner&&this.lobby&&e!==1){for(let[t,n]of this.ids)if(n===e){this.send({t:`deny`,to:t,reason:`The host kicked you from the room.`}),this.dropLobby(t);return}}}changeLobbyPlayer(e,t){let n=this.lobby;if(!n)return;let r={...t};r.team!==void 0&&(r.team=to(Math.round(r.team)||0,0,n.settings.teams-1)),r.vote!==void 0&&r.vote!==null&&!Rt.includes(r.vote)&&delete r.vote,this.lobby={...n,players:n.players.map(t=>t.id===e?{...t,...r}:t)},this.broadcastLobby(),this.onLobby(this.lobby)}startMatch(){if(!this.owner||!this.lobby||this.room)return null;let e=this.lobby.settings,t=new ca({teams:e.teams,botsPerTeam:e.botsPerTeam,skill:e.skill,map:ao(this.lobby),matchMinutes:e.matchMinutes,startingIron:e.startingIron,startingGold:e.startingGold,generatorSpeed:e.generatorSpeed,blockMultiplier:e.blockMultiplier,oneHitBeds:e.oneHitBeds,tntEnabled:e.tntEnabled,fireballPower:e.fireballPower,startingBlocks:e.startingBlocks,teamNames:e.teamNames});for(let e of this.lobby.players)t.adopt(e.id,e.name,e.team,null);return t.addBots(e.botsPerTeam,e.skill),this.room=t,this.playerId=1,this.authority=!0,this.lobby=null,this.waiting=[],this.lastSnap=performance.now(),this.send({t:`begin`,state:_a(t,la(t.world.cells))}),t}rematch(){let e=this.room;if(!this.owner||!e||e.phase!==`over`)return null;let t=Array(e.teamCount).fill(0),n=[];for(let r of e.players.values())r.bot===null?n.push({id:r.id,name:r.name,team:r.team}):t[r.team]++;let r=new ca({...e.options});for(let e of n.sort((e,t)=>e.id-t.id))r.adopt(e.id,e.name,e.team,null);return r.addBots(t,e.options.skill),this.room=r,this.playerId=1,this.authority=!0,this.lobby=null,this.waiting=[],this.lastSnap=performance.now(),this.sinceSnap=0,this.send({t:`begin`,state:_a(r,la(r.world.cells))}),r}requestRematch(){!this.owner&&this.room&&this.send({t:`rematch`})}step(e,t){if(this.room){if(this.authority&&this.visible){for(let[e,t]of this.inputs){let n=this.room.players.get(e);n&&(n.input={...t.input},n.selected=t.selected)}this.room.tick(),this.collect()}else if(!this.authority&&++this.sends%2==0){let n=this.room.players.get(this.playerId);this.send({t:`input`,input:e,selected:t,fly:n?.noGravity===!0})}}}nextSnapshot(){return this.waiting.shift()??null}consumeRefresh(){return this.refresh?(this.refresh=!1,!0):!1}get alpha(){return Math.min(1,(performance.now()-this.lastSnap)/$a)}hit(e){this.act({t:`hit`,id:e})}hitMob(e){this.act({t:`hit_mob`,id:e})}place(e,t,n){this.act({t:`place`,x:e,y:t,z:n})}breakBlock(e,t,n){this.act({t:`break`,x:e,y:t,z:n})}use(){this.act({t:`use`})}buy(e){this.act({t:`buy`,offer:e})}upgrade(e){this.act({t:`upgrade`,id:e})}move(e,t){this.act({t:`move`,from:e,to:t})}setVisible(e){if(this.visible=e,this.send({t:`here`,id:this.playerId,visible:e}),!this.room||!e||this.lost)return;let t=!this.owner&&!this.authority;this.takeOver(),this.send({t:`take`}),t&&(this.takeAskedAt=performance.now())}close(e){if(!this.closed){this.owner?this.send({t:`over`,reason:e||`The host left the room.`}):this.send({t:`bye`}),this.closed=!0;for(let e of this.timers)clearInterval(e);this.timers=[],this.transport.close()}}takeOver(){this.authority=!0,this.lastSnap=performance.now(),this.guardUntil=this.lastSnap+eo,this.waiting=[]}hostLost(){this.lost||(this.lost=!0,this.authority=!1,this.takeAskedAt=0,this.onHostLost())}act(e){this.room&&(this.authority?this.run(this.playerId,e):this.send(e))}run(e,t){let n=this.room,r=n?.players.get(e);if(n&&r)switch(t.t){case`hit`:xt(n,r,t.id);break;case`hit_mob`:Ct(n,r,t.id);break;case`place`:pt(n,r,Math.floor(t.x),Math.floor(t.y),Math.floor(t.z));break;case`break`:bt(n,r,Math.floor(t.x),Math.floor(t.y),Math.floor(t.z));break;case`use`:Tt(n,r);break;case`buy`:Ot(n,r,t.offer);break;case`upgrade`:kt(n,r,t.id);break;case`move`:yt(n,r,t.from,t.to)}}collect(){this.room&&(this.events.push(...this.room.events),this.hits.push(...this.room.hits),this.changes.push(...this.room.changes),this.pickups.push(...this.room.pickups),this.dropQuiet(),!(++this.sinceSnap<Wa)&&(this.sinceSnap=0,this.send({t:`snap`,by:this.playerId,snap:ga(this.room,this.events,this.hits,this.changes,this.pickups)}),this.events=[],this.hits=[],this.changes=[],this.pickups=[]))}dropQuiet(){let e=this.room;if(e)for(let[t,n]of this.ids){if(e.tickCount-(this.seen.get(n)??e.tickCount)<=Ga)continue;let r=e.players.get(n)?.name??`A player`;e.remove(n),this.ids.delete(t),this.heard.delete(t),this.inputs.delete(n),this.seen.delete(n),this.onJoined(`${r} left`)}}receive(e,t){switch(this.hostFrom===e&&(this.lastHostAt=performance.now(),t.t===`here`&&(this.hostVisible=t.visible)),this.heard.set(e,performance.now()),t.t){case`hello`:if(!this.owner||!this.authority||this.ids.has(e))return;this.room?this.admitMatch(e,t.name,t.team,t.password):this.lobby&&this.admitLobby(e,t.name,t.team,t.password);break;case`team`:case`ready`:case`vote`:{if(!this.owner||!this.lobby)return;let n=this.ids.get(e);if(n===void 0)return;t.t===`team`?this.changeLobbyPlayer(n,{team:t.team}):t.t===`ready`?this.changeLobbyPlayer(n,{ready:t.ready===!0}):Rt.includes(t.map)&&this.changeLobbyPlayer(n,{vote:t.map});break}case`here`:t.id>=0&&this.seen.set(t.id,this.room?.tickCount??0);break;case`ping`:(this.owner||e===this.hostFrom)&&this.send({t:`here`,id:this.playerId,visible:this.visible});break;case`bye`:this.room?this.dropMatch(e):this.dropLobby(e);break;case`lobby`:if(t.to&&t.to!==this.transport.self||this.owner)return;this.hostFrom=e,this.lastHostAt=performance.now(),t.you!==void 0&&(this.playerId=t.you),this.lobby=t.lobby,this.onLobby(t.lobby);break;case`begin`:{if(this.owner)return;if(this.hostFrom=e,this.lastHostAt=performance.now(),this.authority=!1,this.playerId<0){let e=this.lobby?.players.find(e=>!e.host&&e.name===this.wantedName);e&&(this.playerId=e.id)}let n=t.state,r=new ca({teams:n.teams,map:n.map});ya(r,n),this.room=r,this.lobby=null,this.refresh=!0,this.waiting=[],this.lastSnap=performance.now(),this.onReady();break}case`input`:{let n=this.remote(e);if(n===void 0||!this.room)return;let r=this.room.players.get(n);r&&r.bot===null&&(r.noGravity=t.fly===!0&&r.alive),this.inputs.set(n,{input:t.input,selected:t.selected}),this.seen.set(n,this.room.tickCount);break}case`rematch`:if(!this.owner||!this.room||this.room.phase!==`over`)return;this.rematch()&&this.onRematch();break;case`hit`:case`hit_mob`:case`place`:case`break`:case`use`:case`buy`:case`upgrade`:case`move`:{let n=this.remote(e);if(n===void 0||!this.room)return;this.run(n,t),this.seen.set(n,this.room.tickCount);break}case`take`:if(!this.room||!this.authority)return;this.authority=!1,this.takeAskedAt=0,this.lastSnap=performance.now(),this.send({t:`state`,to:e,live:!0,state:_a(this.room,la(this.room.world.cells))});break;case`welcome`:if(t.to!==this.transport.self)return;this.hostFrom=e,this.lastHostAt=performance.now(),this.room||(this.room=new ca({teams:t.teams,map:t.map}),this.playerId=t.you,ya(this.room,t.state),this.refresh=!0,this.waiting=[],this.lastSnap=performance.now(),this.lobby=null,this.onReady()),t.live||this.takeOver();break;case`state`:if(t.to!==this.transport.self||!this.room)return;ya(this.room,t.state),this.refresh=!0,this.takeAskedAt=0,this.takeOver();break;case`snap`:if(t.by===this.playerId)return;if(this.authority){if(performance.now()<this.guardUntil||t.by>this.playerId)return;this.authority=!1}this.waiting.push(t.snap),this.waiting.length>4&&this.waiting.shift(),this.lastSnap=performance.now();break;case`deny`:if(t.to!==this.transport.self)return;this.close(),this.onClosed(t.reason);break;case`over`:this.close(),this.onClosed(t.reason||`The host closed the room.`,!0)}}admitLobby(e,t,n,r=``){let i=this.lobby;if(!i)return;if(this.password&&ro(r)!==this.password){this.send({t:`deny`,to:e,reason:`That room needs the right password.`});return}if(i.players.length>=8){this.send({t:`deny`,to:e,reason:`That room is full (8 players).`});return}let a=this.nextPlayerId++,o=no(t??``,a),s=to(Math.round(n)||0,0,i.settings.teams-1);this.lobby={...i,players:[...i.players,{id:a,name:o,team:s,host:!1,ready:!1,vote:null}]},this.ids.set(e,a),this.heard.set(e,performance.now()),this.guestDue.delete(e),this.send({t:`lobby`,to:e,you:a,lobby:this.lobby}),this.broadcastLobby(),this.onLobby(this.lobby),this.onJoined(`${o} joined the room`)}admitMatch(e,t,n,r=``){let i=this.room;if(!i)return;if(this.password&&ro(r)!==this.password){this.send({t:`deny`,to:e,reason:`That room needs the right password.`});return}if(this.ids.size>=7){this.send({t:`deny`,to:e,reason:`That room is full (8 players).`});return}let a=to(Math.round(n)||0,0,i.teamCount-1),o=i.join(t??``,null,a);this.ids.set(e,o.id),this.seen.set(o.id,i.tickCount),this.heard.set(e,performance.now()),this.send({t:`welcome`,to:e,you:o.id,teams:i.teamCount,map:i.options.map,live:this.visible,state:_a(i,la(i.world.cells))}),this.send({t:`snap`,by:this.playerId,snap:ga(i,[],[],[])}),this.onJoined(`${o.name} joined`)}broadcastLobby(){this.lobby&&this.send({t:`lobby`,lobby:this.lobby})}remote(e){if(this.authority)return this.ids.get(e)}dropMatch(e){let t=this.room,n=this.ids.get(e);if(!t||n===void 0)return;let r=t.players.get(n)?.name??`A player`;t.remove(n),this.ids.delete(e),this.heard.delete(e),this.inputs.delete(n),this.seen.delete(n),this.onJoined(`${r} left`)}dropLobby(e){let t=this.lobby,n=this.ids.get(e);if(!t||n===void 0)return;let r=t.players.find(e=>e.id===n)?.name??`A player`;this.ids.delete(e),this.heard.delete(e),this.guestDue.delete(e),this.seen.delete(n),this.inputs.delete(n),this.lobby={...t,players:t.players.filter(e=>e.id!==n)},this.broadcastLobby(),this.onLobby(this.lobby),this.onJoined(`${r} left the room`)}watchdog(){if(this.closed||this.lost)return;let e=performance.now();if(!this.owner&&this.hostFrom&&this.send({t:`ping`}),this.room){if(this.room.phase===`playing`&&!this.owner&&this.hostFrom&&e-this.lastHostAt>Ya){this.hostLost();return}if(this.authority){this.takeAskedAt&&e-this.takeAskedAt>Ka&&this.hostLost();return}if(!this.visible||this.room.phase!==`playing`||e-this.lastSnap<=Ka)return;if(!this.hostVisible){this.takeOver();return}this.owner?this.takeOver():this.hostLost()}else if(this.lobby){if(this.owner){this.send({t:`ping`});for(let[t]of this.ids){if(e-(this.heard.get(t)??e)<=Xa){this.guestDue.delete(t);continue}let n=this.guestDue.get(t);n===void 0?this.guestDue.set(t,e+Za):e<n||(this.send({t:`deny`,to:t,reason:`The host removed you from the room because your page stopped answering.`}),this.dropLobby(t))}return}this.hostFrom&&e-this.lastHostAt>Ja?this.hostDue?e>=this.hostDue&&(this.close(),this.onClosed(`The host left the room.`)):this.hostDue=e+Za:this.hostDue=0}else if(this.send({t:`hello`,name:this.wantedName,team:this.wantedTeam,password:this.wantedPassword}),e-this.started>qa){let e=this.code;this.close(),this.onClosed(`No room answered the code ${e}. Check the code and try again.`)}}send(e){this.closed||this.transport.send(e)}},so=1e3,co=1001,lo=1002,uo=1003,fo=1004,po=1005,mo=1006,ho=1007,go=1008,_o=1009,vo=1010,yo=1011,bo=1012,xo=1013,So=1014,Co=1015,wo=1016,To=1017,Eo=1018,Do=1020,Oo=35902,ko=35899,Ao=1021,jo=1022,Mo=1023,No=1026,Po=1027,Fo=1028,Io=1029,Lo=1030,Ro=1031,zo=1033,Bo=33776,Vo=33777,Ho=33778,Uo=33779,Wo=35840,Go=35841,Ko=35842,qo=35843,Jo=36196,Yo=37492,Xo=37496,Zo=37488,Qo=37489,$o=37490,es=37491,ts=37808,ns=37809,rs=37810,is=37811,as=37812,os=37813,ss=37814,cs=37815,ls=37816,us=37817,ds=37818,fs=37819,ps=37820,ms=37821,hs=36492,gs=36494,_s=36495,vs=36283,ys=36284,bs=36285,xs=36286,Ss=2300,Cs=2301,ws=2302,Ts=2303,Es=2400,Ds=2401,Os=2402,ks=3200,As=`srgb`,js=`srgb-linear`,Ms=`linear`,Ns=`srgb`,Ps=7680,Fs=35044,Is=2e3;function Ls(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Rs(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function zs(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Bs(){let e=zs(`canvas`);return e.style.display=`block`,e}var Vs={};function Hs(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Us(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Us(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Us(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ws(...e){let t=e.join(` `);t in Vs||(Vs[t]=!0,z(...e))}function Gs(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ks={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},qs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Js=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ys=Math.PI/180,Xs=180/Math.PI;function Zs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Js[e&255]+Js[e>>8&255]+Js[e>>16&255]+Js[e>>24&255]+`-`+Js[t&255]+Js[t>>8&255]+`-`+Js[t>>16&15|64]+Js[t>>24&255]+`-`+Js[n&63|128]+Js[n>>8&255]+`-`+Js[n>>16&255]+Js[n>>24&255]+Js[r&255]+Js[r>>8&255]+Js[r>>16&255]+Js[r>>24&255]).toLowerCase()}function Qs(e,t,n){return Math.max(t,Math.min(n,e))}function $s(e,t){return(e%t+t)%t}function ec(e,t,n){return(1-n)*e+n*t}function tc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function nc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var V=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qs(this.x,e.x,t.x),this.y=Qs(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qs(this.x,e,t),this.y=Qs(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rc=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qs(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qs(this.x,e.x,t.x),this.y=Qs(this.y,e.y,t.y),this.z=Qs(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qs(this.x,e,t),this.y=Qs(this.y,e,t),this.z=Qs(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new H,ac=new rc,U=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ws(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return Ws(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return Ws(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new U,sc=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lc(){let e={enabled:!0,workingColorSpace:js,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dc(e.r),e.g=dc(e.g),e.b=dc(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fc(e.r),e.g=fc(e.g),e.b=fc(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ms:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Ws(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Ws(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[js]:{primaries:t,whitePoint:r,transfer:Ms,toXYZ:sc,fromXYZ:cc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:As},outputColorSpaceConfig:{drawingBufferColorSpace:As}},[As]:{primaries:t,whitePoint:r,transfer:Ns,toXYZ:sc,fromXYZ:cc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:As}}}),e}var uc=lc();function dc(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fc(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pc,mc=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pc===void 0&&(pc=zs(`canvas`)),pc.width=e.width,pc.height=e.height;let t=pc.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pc}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=zs(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dc(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dc(t[e]/255)*255):t[e]=dc(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hc=0,gc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hc++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_c(r[t].image)):e.push(_c(r[t]))}else e=_c(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _c(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var vc=0,yc=new H,bc=class e extends qs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=co,i=co,a=mo,o=go,s=Mo,c=_o,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=Zs(),this.name=``,this.source=new gc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case so:e.x-=Math.floor(e.x);break;case co:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case so:e.y-=Math.floor(e.y);break;case co:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bc.DEFAULT_IMAGE=null,bc.DEFAULT_MAPPING=300,bc.DEFAULT_ANISOTROPY=1;var xc=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qs(this.x,e.x,t.x),this.y=Qs(this.y,e.y,t.y),this.z=Qs(this.z,e.z,t.z),this.w=Qs(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qs(this.x,e,t),this.y=Qs(this.y,e,t),this.z=Qs(this.z,e,t),this.w=Qs(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends qs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mo,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xc(0,0,e,t),this.scissorTest=!1,this.viewport=new xc(0,0,e,t),this.textures=[];let r=new bc({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mo,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cc=class extends Sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wc=class extends bc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=uo,this.minFilter=uo,this.wrapR=co,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tc=class extends bc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=uo,this.minFilter=uo,this.wrapR=co,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ec=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Dc.setFromMatrixColumn(e,0).length(),i=1/Dc.setFromMatrixColumn(e,1).length(),a=1/Dc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kc,e,Ac)}lookAt(e,t,n){let r=this.elements;return Nc.subVectors(e,t),Nc.lengthSq()===0&&(Nc.z=1),Nc.normalize(),jc.crossVectors(n,Nc),jc.lengthSq()===0&&(Math.abs(n.z)===1?Nc.x+=1e-4:Nc.z+=1e-4,Nc.normalize(),jc.crossVectors(n,Nc)),jc.normalize(),Mc.crossVectors(Nc,jc),r[0]=jc.x,r[4]=Mc.x,r[8]=Nc.x,r[1]=jc.y,r[5]=Mc.y,r[9]=Nc.y,r[2]=jc.z,r[6]=Mc.z,r[10]=Nc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Dc.set(r[0],r[1],r[2]).length(),o=Dc.set(r[4],r[5],r[6]).length(),s=Dc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Oc.copy(this);let c=1/a,l=1/o,u=1/s;return Oc.elements[0]*=c,Oc.elements[1]*=c,Oc.elements[2]*=c,Oc.elements[4]*=l,Oc.elements[5]*=l,Oc.elements[6]*=l,Oc.elements[8]*=u,Oc.elements[9]*=u,Oc.elements[10]*=u,t.setFromRotationMatrix(Oc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Is,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Is,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dc=new H,Oc=new Ec,kc=new H(0,0,0),Ac=new H(1,1,1),jc=new H,Mc=new H,Nc=new H,Pc=new Ec,Fc=new rc,Ic=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Qs(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Qs(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Qs(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Qs(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Qs(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Qs(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ic.DEFAULT_ORDER=`XYZ`;var Lc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Rc=0,zc=new H,Bc=new rc,Vc=new Ec,Hc=new H,Uc=new H,Wc=new H,Gc=new rc,Kc=new H(1,0,0),qc=new H(0,1,0),Jc=new H(0,0,1),Yc={type:`added`},Xc={type:`removed`},Zc={type:`childadded`,child:null},Qc={type:`childremoved`,child:null},$c=class e extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Zs(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Ic,r=new rc,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ec},normalMatrix:{value:new U}}),this.matrix=new Ec,this.matrixWorld=new Ec,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bc.setFromAxisAngle(e,t),this.quaternion.multiply(Bc),this}rotateOnWorldAxis(e,t){return Bc.setFromAxisAngle(e,t),this.quaternion.premultiply(Bc),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Jc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hc.copy(e):Hc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Uc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vc.lookAt(Uc,Hc,this.up):Vc.lookAt(Hc,Uc,this.up),this.quaternion.setFromRotationMatrix(Vc),r&&(Vc.extractRotation(r.matrixWorld),Bc.setFromRotationMatrix(Vc),this.quaternion.premultiply(Bc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xc),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vc.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,e,Wc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,Gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};$c.DEFAULT_UP=new H(0,1,0),$c.DEFAULT_MATRIX_AUTO_UPDATE=!0,$c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var el=class extends $c{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tl={type:`move`},nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new el,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new el,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new el,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new el;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},il={h:0,s:0,l:0},al={h:0,s:0,l:0};function ol(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var sl=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=As){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,uc.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=uc.workingColorSpace){return this.r=e,this.g=t,this.b=n,uc.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=uc.workingColorSpace){if(e=$s(e,1),t=Qs(t,0,1),n=Qs(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ol(i,r,e+1/3),this.g=ol(i,r,e),this.b=ol(i,r,e-1/3)}return uc.colorSpaceToWorking(this,r),this}setStyle(e,t=As){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=As){let n=rl[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dc(e.r),this.g=dc(e.g),this.b=dc(e.b),this}copyLinearToSRGB(e){return this.r=fc(e.r),this.g=fc(e.g),this.b=fc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=As){return uc.workingToColorSpace(cl.copy(this),e),Math.round(Qs(cl.r*255,0,255))*65536+Math.round(Qs(cl.g*255,0,255))*256+Math.round(Qs(cl.b*255,0,255))}getHexString(e=As){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=uc.workingColorSpace){uc.workingToColorSpace(cl.copy(this),t);let n=cl.r,r=cl.g,i=cl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=uc.workingColorSpace){return uc.workingToColorSpace(cl.copy(this),t),e.r=cl.r,e.g=cl.g,e.b=cl.b,e}getStyle(e=As){uc.workingToColorSpace(cl.copy(this),e);let t=cl.r,n=cl.g,r=cl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(il),this.setHSL(il.h+e,il.s+t,il.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(il),e.getHSL(al);let n=ec(il.h,al.h,t),r=ec(il.s,al.s,t),i=ec(il.l,al.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cl=new sl;sl.NAMES=rl;var ll=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new sl(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ul=class extends $c{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ic,this.environmentIntensity=1,this.environmentRotation=new Ic,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dl=new H,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,_l=new H,vl=new H,yl=new H,bl=new H,xl=new xc,Sl=new xc,Cl=new xc,wl=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dl.subVectors(e,t),r.cross(dl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dl.subVectors(r,t),fl.subVectors(n,t),pl.subVectors(e,t);let a=dl.dot(dl),o=dl.dot(fl),s=dl.dot(pl),c=fl.dot(fl),l=fl.dot(pl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ml)!==null&&ml.x>=0&&ml.y>=0&&ml.x+ml.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ml)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ml.x),s.addScaledVector(a,ml.y),s.addScaledVector(o,ml.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xl.setScalar(0),Sl.setScalar(0),Cl.setScalar(0),xl.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xl,i.x),a.addScaledVector(Sl,i.y),a.addScaledVector(Cl,i.z),a}static isFrontFacing(e,t,n,r){return dl.subVectors(n,t),fl.subVectors(e,t),dl.cross(fl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dl.subVectors(this.c,this.b),fl.subVectors(this.a,this.b),dl.cross(fl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hl.subVectors(r,n),gl.subVectors(i,n),vl.subVectors(e,n);let s=hl.dot(vl),c=gl.dot(vl);if(s<=0&&c<=0)return t.copy(n);yl.subVectors(e,r);let l=hl.dot(yl),u=gl.dot(yl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(hl,a);bl.subVectors(e,i);let f=hl.dot(bl),p=gl.dot(bl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _l.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_l,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hl,a).addScaledVector(gl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tl=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Dl):Dl.fromBufferAttribute(r,t),Dl.applyMatrix4(e.matrixWorld),this.expandByPoint(Dl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dl),Dl.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fl),Il.subVectors(this.max,Fl),kl.subVectors(e.a,Fl),Al.subVectors(e.b,Fl),jl.subVectors(e.c,Fl),Ml.subVectors(Al,kl),Nl.subVectors(jl,Al),Pl.subVectors(kl,jl);let t=[0,-Ml.z,Ml.y,0,-Nl.z,Nl.y,0,-Pl.z,Pl.y,Ml.z,0,-Ml.x,Nl.z,0,-Nl.x,Pl.z,0,-Pl.x,-Ml.y,Ml.x,0,-Nl.y,Nl.x,0,-Pl.y,Pl.x,0];return!zl(t,kl,Al,jl,Il)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,kl,Al,jl,Il))?!1:(Ll.crossVectors(Ml,Nl),t=[Ll.x,Ll.y,Ll.z],zl(t,kl,Al,jl,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(El[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),El[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),El[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),El[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),El[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),El[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),El[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),El[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(El)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},El=[new H,new H,new H,new H,new H,new H,new H,new H],Dl=new H,Ol=new Tl,kl=new H,Al=new H,jl=new H,Ml=new H,Nl=new H,Pl=new H,Fl=new H,Il=new H,Ll=new H,Rl=new H;function zl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Rl.fromArray(e,a);let o=i.x*Math.abs(Rl.x)+i.y*Math.abs(Rl.y)+i.z*Math.abs(Rl.z),s=t.dot(Rl),c=n.dot(Rl),l=r.dot(Rl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Bl=new H,Vl=new V,Hl=0,Ul=class extends qs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Fs,this.updateRanges=[],this.gpuType=Co,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXYZ(t,Bl.x,Bl.y,Bl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix4(e),this.setXYZ(t,Bl.x,Bl.y,Bl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.applyNormalMatrix(e),this.setXYZ(t,Bl.x,Bl.y,Bl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.transformDirection(e),this.setXYZ(t,Bl.x,Bl.y,Bl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nc(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tc(t,this.array)),t}setX(e,t){return this.normalized&&(t=nc(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tc(t,this.array)),t}setY(e,t){return this.normalized&&(t=nc(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nc(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tc(t,this.array)),t}setW(e,t){return this.normalized&&(t=nc(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array),r=nc(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array),r=nc(r,this.array),i=nc(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Wl=class extends Ul{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Gl=class extends Ul{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Kl=class extends Ul{constructor(e,t,n){super(new Float32Array(e),t,n)}},ql=new Tl,Jl=new H,Yl=new H,Xl=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ql.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jl.subVectors(e,this.center);let t=Jl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Jl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jl.copy(e.center).add(Yl)),this.expandByPoint(Jl.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zl=0,Ql=new Ec,$l=new $c,eu=new H,tu=new Tl,nu=new Tl,ru=new H,iu=class e extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Zs(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ls(e)?Gl:Wl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ql.makeRotationFromQuaternion(e),this.applyMatrix4(Ql),this}rotateX(e){return Ql.makeRotationX(e),this.applyMatrix4(Ql),this}rotateY(e){return Ql.makeRotationY(e),this.applyMatrix4(Ql),this}rotateZ(e){return Ql.makeRotationZ(e),this.applyMatrix4(Ql),this}translate(e,t,n){return Ql.makeTranslation(e,t,n),this.applyMatrix4(Ql),this}scale(e,t,n){return Ql.makeScale(e,t,n),this.applyMatrix4(Ql),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eu).negate(),this.translate(eu.x,eu.y,eu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Kl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tu.setFromBufferAttribute(n),this.morphTargetsRelative?(ru.addVectors(this.boundingBox.min,tu.min),this.boundingBox.expandByPoint(ru),ru.addVectors(this.boundingBox.max,tu.max),this.boundingBox.expandByPoint(ru)):(this.boundingBox.expandByPoint(tu.min),this.boundingBox.expandByPoint(tu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(tu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nu.setFromBufferAttribute(n),this.morphTargetsRelative?(ru.addVectors(tu.min,nu.min),tu.expandByPoint(ru),ru.addVectors(tu.max,nu.max),tu.expandByPoint(ru)):(tu.expandByPoint(nu.min),tu.expandByPoint(nu.max))}tu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ru.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ru));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ru.fromBufferAttribute(a,t),o&&(eu.fromBufferAttribute(e,t),ru.add(eu)),r=Math.max(r,n.distanceToSquared(ru))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ul(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let c=new H,l=new H,u=new H,d=new V,f=new V,p=new V,m=new H,h=new H;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new H,y=new H,b=new H,x=new H;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ul(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ru.fromBufferAttribute(e,t),ru.normalize(),e.setXYZ(t,ru.x,ru.y,ru.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ul(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},au=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Fs,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},ou=new H,su=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.applyMatrix4(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.applyNormalMatrix(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ou.fromBufferAttribute(this,t),ou.transformDirection(e),this.setXYZ(t,ou.x,ou.y,ou.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nc(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nc(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nc(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nc(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nc(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tc(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tc(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tc(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tc(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array),r=nc(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nc(t,this.array),n=nc(n,this.array),r=nc(r,this.array),i=nc(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Hs(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ul(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hs(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cu=new H,lu=new H,uu=new U,du=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cu.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fu=0,pu=class extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Zs(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sl(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new sl().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new du().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mu=class extends pu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new sl(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu,gu=new H,_u=new H,vu=new H,yu=new V,bu=new V,xu=new Ec,Su=new H,Cu=new H,wu=new H,Tu=new V,Eu=new V,Du=new V,Ou=class extends $c{constructor(e=new mu){if(super(),this.isSprite=!0,this.type=`Sprite`,hu===void 0){hu=new iu;let e=new au(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);hu.setIndex([0,1,2,0,2,3]),hu.setAttribute(`position`,new su(e,3,0,!1)),hu.setAttribute(`uv`,new su(e,2,3,!1))}this.geometry=hu,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),_u.setFromMatrixScale(this.matrixWorld),xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_u.multiplyScalar(-vu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ku(Su.set(-.5,-.5,0),vu,a,_u,r,i),ku(Cu.set(.5,-.5,0),vu,a,_u,r,i),ku(wu.set(.5,.5,0),vu,a,_u,r,i),Tu.set(0,0),Eu.set(1,0),Du.set(1,1);let o=e.ray.intersectTriangle(Su,Cu,wu,!1,gu);if(o===null&&(ku(Cu.set(-.5,.5,0),vu,a,_u,r,i),Eu.set(0,1),o=e.ray.intersectTriangle(Su,wu,Cu,!1,gu),o===null))return;let s=e.ray.origin.distanceTo(gu);s<e.near||s>e.far||t.push({distance:s,point:gu.clone(),uv:wl.getInterpolation(gu,Su,Cu,wu,Tu,Eu,Du,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ku(e,t,n,r,i,a){yu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?bu.copy(yu):(bu.x=a*yu.x-i*yu.y,bu.y=i*yu.x+a*yu.y),e.copy(t),e.x+=bu.x,e.y+=bu.y,e.applyMatrix4(xu)}var Au=new H,ju=new H,Mu=new H,Nu=new H,Pu=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Au)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Au.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Au.copy(this.origin).addScaledVector(this.direction,t),Au.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ju.copy(e).add(t).multiplyScalar(.5),Mu.copy(t).sub(e).normalize(),Nu.copy(this.origin).sub(ju);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Mu),o=Nu.dot(this.direction),s=-Nu.dot(Mu),c=Nu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ju).addScaledVector(Mu,d),f}intersectSphere(e,t){if(e.radius<0)return null;Au.subVectors(e.center,this.origin);let n=Au.dot(this.direction),r=Au.dot(Au)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Au)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let ne=S/w,re=C/w,ie=1/w,ae=T-ne*D,oe=E-re*D,se=O-ne*A,ce=k-re*A,le=ee-ne*j,ue=te-re*j,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ie*(de*D+fe*A+pe*j);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fu=class extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new sl(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ic,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Iu=new Ec,Lu=new Pu,Ru=new Xl,zu=new H,Bu=new H,Vu=new H,Hu=new H,Uu=new H,Wu=new H,Gu=new H,Ku=new H,W=class extends $c{constructor(e=new iu,t=new Fu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Wu.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Uu.fromBufferAttribute(s,e),a?Wu.addScaledVector(Uu,r):Wu.addScaledVector(Uu.sub(t),r))}t.add(Wu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ru.copy(n.boundingSphere),Ru.applyMatrix4(i),Lu.copy(e.ray).recast(e.near),!(Ru.containsPoint(Lu.origin)===!1&&(Lu.intersectSphere(Ru,zu)===null||Lu.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Iu.copy(i).invert(),Lu.copy(e.ray).applyMatrix4(Iu),(n.boundingBox===null||Lu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Lu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ju(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ju(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ju(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ju(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function qu(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ku.copy(s),Ku.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ku);return l<n.near||l>n.far?null:{distance:l,point:Ku.clone(),object:e}}function Ju(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Bu),e.getVertexPosition(c,Vu),e.getVertexPosition(l,Hu);let u=qu(e,t,n,r,Bu,Vu,Hu,Gu);if(u){let e=new H;wl.getBarycoord(Gu,Bu,Vu,Hu,e),i&&(u.uv=wl.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=wl.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=wl.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};wl.getNormal(Bu,Vu,Hu,t.normal),u.face=t,u.barycoord=e}return u}var Yu=class extends bc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=uo,l=uo,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=class extends Ul{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zu=new Ec,Qu=new Ec,$u=[],ed=new Tl,td=new Ec,nd=new W,rd=new Xl,id=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,td)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zu),ed.copy(e.boundingBox).applyMatrix4(Zu),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zu),rd.copy(e.boundingSphere).applyMatrix4(Zu),this.boundingSphere.union(rd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nd.geometry=this.geometry,nd.material=this.material,nd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(n),e.ray.intersectsSphere(rd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Zu),Qu.multiplyMatrices(n,Zu),nd.matrixWorld=Qu,nd.raycast(e,$u);for(let e=0,n=$u.length;e<n;e++){let n=$u[e];n.instanceId=i,n.object=this,t.push(n)}$u.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yu(new Float32Array(r*this.count),r,this.count,Fo,Co));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ad=new Xl,od=new V(.5,.5),sd=new H,cd=class{constructor(e=new du,t=new du,n=new du,r=new du,i=new du,a=new du){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Is,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ad.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ad.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ad)}intersectsSprite(e){return ad.center.set(0,0,0),ad.radius=.7071067811865476+od.distanceTo(e.center),ad.applyMatrix4(e.matrixWorld),this.intersectsSphere(ad)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sd.x=r.normal.x>0?e.max.x:e.min.x,sd.y=r.normal.y>0?e.max.y:e.min.y,sd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=class extends pu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new sl(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ud=new H,dd=new H,fd=new Ec,pd=new Pu,md=new Xl,hd=new H,gd=new H,_d=class extends $c{constructor(e=new iu,t=new ld){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ud.fromBufferAttribute(t,e-1),dd.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ud.distanceTo(dd);e.setAttribute(`lineDistance`,new Kl(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),md.copy(n.boundingSphere),md.applyMatrix4(r),md.radius+=i,e.ray.intersectsSphere(md)===!1)return;fd.copy(r).invert(),pd.copy(e.ray).applyMatrix4(fd);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=vd(this,e,pd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=vd(this,e,pd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=vd(this,e,pd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=vd(this,e,pd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vd(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ud.fromBufferAttribute(s,i),dd.fromBufferAttribute(s,a),n.distanceSqToSegment(ud,dd,hd,gd)>r)return;hd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hd);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var yd=new H,bd=new H,xd=class extends _d{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)yd.fromBufferAttribute(t,e),bd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+yd.distanceTo(bd);e.setAttribute(`lineDistance`,new Kl(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sd=class extends bc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cd=class extends bc{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wd=class extends bc{constructor(e,t,n=So,r,i,a,o=uo,s=uo,c,l=No,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Td=class extends wd{constructor(e,t=So,n=301,r,i,a=uo,o=uo,s,c=No){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ed=class extends bc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dd=class e extends iu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Kl(c,3)),this.setAttribute(`normal`,new Kl(l,3)),this.setAttribute(`uv`,new Kl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Od=class e extends iu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Kl(u,3)),this.setAttribute(`normal`,new Kl(d,3)),this.setAttribute(`uv`,new Kl(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kd=class e extends Od{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ad=class e extends iu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Kl(i,3)),this.setAttribute(`normal`,new Kl(i.slice(),3)),this.setAttribute(`uv`,new Kl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},jd=new H,Md=new H,Nd=new H,Pd=new wl,Fd=class extends iu{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Ys*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Pd;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Pd.getNormal(Nd),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Pd[c[e]],o=Pd[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(Nd.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:Nd.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];jd.fromBufferAttribute(a,t),Md.fromBufferAttribute(a,n),d.push(jd.x,jd.y,jd.z),d.push(Md.x,Md.y,Md.z)}this.setAttribute(`position`,new Kl(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Id=class e extends Ad{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ld=class e extends iu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Kl(p,3)),this.setAttribute(`normal`,new Kl(m,3)),this.setAttribute(`uv`,new Kl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Rd=class e extends iu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Kl(s,3)),this.setAttribute(`normal`,new Kl(c,3)),this.setAttribute(`uv`,new Kl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zd=class e extends iu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Kl(p,3)),this.setAttribute(`normal`,new Kl(m,3)),this.setAttribute(`uv`,new Kl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Bd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Hd(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Hd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Vd(e){let t={};for(let n=0;n<e.length;n++){let r=Bd(e[n]);for(let e in r)t[e]=r[e]}return t}function Hd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ud(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Wd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:uc.workingColorSpace}var Gd={clone:Bd,merge:Vd},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jd=class extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bd(e.uniforms),this.uniformsGroups=Ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new sl().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ec().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yd=class extends Jd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Xd=class extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ks,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zd=class extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function $d(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ef=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tf=class extends ef{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ds:i=e,o=2*t-n;break;case Os:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ds:a=e,s=2*n-t;break;case Os:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},af=class extends ef{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cf(n,t,g,y,r);i[p]=of(x,o,_,b,m)}return i}};function of(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=of(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Qd(t,this.TimeBufferType),this.values=Qd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qd(e.times,Array),values:Qd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),$d(e.settings)&&(n.settings={inTangents:Qd(e.settings.inTangents,Array),outTangents:Qd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new af(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case ws:t=this.InterpolantFactoryMethodSmooth;break;case Ts:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return ws;case this.InterpolantFactoryMethodBezier:return Ts}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;$d(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Rs(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ws,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,$d(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function uf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lf.prototype.ValueTypeName=``,lf.prototype.TimeBufferType=Float32Array,lf.prototype.ValueBufferType=Float32Array,lf.prototype.DefaultInterpolation=Cs;var df=class extends lf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`bool`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=Ss,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`color`;var pf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`number`;var mf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rc.slerpFlat(i,0,a,c-o,a,c,s);return i}},hf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}};hf.prototype.ValueTypeName=`quaternion`,hf.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends lf{constructor(e,t,n){super(e,t,n)}};gf.prototype.ValueTypeName=`string`,gf.prototype.ValueBufferType=Array,gf.prototype.DefaultInterpolation=Ss,gf.prototype.InterpolantFactoryMethodLinear=void 0,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};_f.prototype.ValueTypeName=`vector`;var vf=new H,yf=new rc,bf=new H,xf=class extends $c{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ec,this.projectionMatrix=new Ec,this.projectionMatrixInverse=new Ec,this.coordinateSystem=Is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vf,yf,bf),bf.x===1&&bf.y===1&&bf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,yf,bf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vf,yf,bf),bf.x===1&&bf.y===1&&bf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,yf,bf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sf=new H,Cf=new V,wf=new V,Tf=class extends xf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sf.x,Sf.y).multiplyScalar(-e/Sf.z),Sf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sf.x,Sf.y).multiplyScalar(-e/Sf.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,wf),t.subVectors(wf,Cf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ef=class extends xf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=-90,Of=1,kf=class extends $c{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tf(Df,Of,e,t);r.layers=this.layers,this.add(r);let i=new Tf(Df,Of,e,t);i.layers=this.layers,this.add(i);let a=new Tf(Df,Of,e,t);a.layers=this.layers,this.add(a);let o=new Tf(Df,Of,e,t);o.layers=this.layers,this.add(o);let s=new Tf(Df,Of,e,t);s.layers=this.layers,this.add(s);let c=new Tf(Df,Of,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Af=class extends Tf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},jf=`\\[\\]\\.:\\/`,Mf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Nf=`[^\\[\\]\\.:\\/]`,Pf=`[^`+jf.replace(`\\.`,``)+`]`,Ff=`((?:WC+[\\/:])*)`.replace(`WC`,Nf),If=`(WCOD+)?`.replace(`WCOD`,Pf),Lf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Nf),Rf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Nf),zf=RegExp(`^`+Ff+If+Lf+Rf+`$`),Bf=[`material`,`materials`,`bones`,`map`],Vf=class{constructor(e,t,n){let r=n||Hf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Hf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Mf,``)}static parseTrackName(e){let t=zf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Bf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;B(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hf.Composite=Vf,Hf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Hf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Hf.prototype.GetterByBindingType=[Hf.prototype._getValue_direct,Hf.prototype._getValue_array,Hf.prototype._getValue_arrayElement,Hf.prototype._getValue_toArray],Hf.prototype.SetterByBindingTypeAndVersioning=[[Hf.prototype._setValue_direct,Hf.prototype._setValue_direct_setNeedsUpdate,Hf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hf.prototype._setValue_array,Hf.prototype._setValue_array_setNeedsUpdate,Hf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hf.prototype._setValue_arrayElement,Hf.prototype._setValue_arrayElement_setNeedsUpdate,Hf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hf.prototype._setValue_fromArray,Hf.prototype._setValue_fromArray_setNeedsUpdate,Hf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Uf(e,t,n,r){let i=Wf(r);switch(n){case Ao:return e*t;case Fo:return e*t/i.components*i.byteLength;case Io:return e*t/i.components*i.byteLength;case Lo:return e*t*2/i.components*i.byteLength;case Ro:return e*t*2/i.components*i.byteLength;case jo:return e*t*3/i.components*i.byteLength;case Mo:return e*t*4/i.components*i.byteLength;case zo:return e*t*4/i.components*i.byteLength;case Bo:case Vo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Uo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Go:case qo:return Math.max(e,16)*Math.max(t,8)/4;case Wo:case Ko:return Math.max(e,8)*Math.max(t,8)/2;case Jo:case Yo:case Zo:case Qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xo:case $o:case es:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ts:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ns:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case is:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case as:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case os:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ss:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ls:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case us:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ds:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fs:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ps:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ms:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hs:case gs:case _s:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vs:case ys:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bs:case xs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Wf(e){switch(e){case _o:case vo:return{byteLength:1,components:1};case bo:case yo:case wo:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case So:case xo:case Co:return{byteLength:4,components:1};case Oo:case ko:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Gf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Kf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new sl(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sl(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new sl(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new sl(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},qf={basic:{uniforms:Vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:Vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new sl(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:Vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new sl(0)},specular:{value:new sl(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:Vd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new sl(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:Vd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new sl(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:Vd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:Vd([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:Vd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:Vd([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:Vd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:Vd([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:Vd([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:Vd([K.lights,K.fog,{color:{value:new sl(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};qf.physical={uniforms:Vd([qf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new sl(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new sl(0)},specularColor:{value:new sl(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var Jf={r:0,b:0,g:0},Yf=new Ec,Xf=new U;Xf.set(-1,0,0,0,1,0,0,0,1);function Zf(e,t,n,r,i,a){let o=new sl(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new W(new Dd(1,1,1),new Jd({name:`BackgroundCubeMaterial`,uniforms:Bd(qf.backgroundCube.uniforms),vertexShader:qf.backgroundCube.vertexShader,fragmentShader:qf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xf),l.material.toneMapped=uc.getTransfer(i.colorSpace)!==Ns,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new Ld(2,2),new Jd({name:`BackgroundMaterial`,uniforms:Bd(qf.background.uniforms),vertexShader:qf.background.vertexShader,fragmentShader:qf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=uc.getTransfer(i.colorSpace)!==Ns,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Jf,Wd(e)),n.buffers.color.setClear(Jf.r,Jf.g,Jf.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Qf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function $f(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ep(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function tp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new du,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var np=4,rp=6,ip=20,ap=256,op=new Ef,sp=new sl,cp=null,lp=0,up=0,dp=!1,fp=new H,pp=new H,mp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fp}=i;cp=this._renderer.getRenderTarget(),lp=this._renderer.getActiveCubeFace(),up=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cp,lp,up),this._renderer.xr.enabled=dp,e.scissorTest=!1,_p(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cp=this._renderer.getRenderTarget(),lp=this._renderer.getActiveCubeFace(),up=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mo,minFilter:mo,generateMipmaps:!1,type:wo,format:Mo,colorSpace:js,depthBuffer:!1},r=gp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hp(r)),this._blurMaterial=yp(r,e,t),this._ggxMaterial=vp(r,e,t)}return r}_compileMaterial(e){let t=new W(new iu,e);this._renderer.compile(t,op)}_sceneToCubeUV(e,t,n,r,i){let a=new Tf(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(sp),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new Dd,new Fu({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(sp),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;_p(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;_p(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,op)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-np?n-d+np:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,_p(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,op),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,_p(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,op)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];_p(t,3*l*(r>this._lodMax-np?r-this._lodMax+np:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,op)}};function hp(e){let t=[],n=[],r=e,i=e-np+1+rp;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?pp.set(1,r,n):e===1?pp.set(-n,1,-r):e===2?pp.set(-n,r,1):e===3?pp.set(-1,r,-n):e===4?pp.set(-n,-1,r):pp.set(n,r,-1),pp.toArray(l,(e*6+t)*3)}}let u=new iu;u.setAttribute(`position`,new Ul(c,3)),u.setAttribute(`outputDirection`,new Ul(l,3)),n.push(new W(u,null)),r>np&&r--}return{lodMeshes:n,sizeLods:t}}function gp(e,t,n){let r=new Cc(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function _p(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function vp(e,t,n){return new Jd({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:ap,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sp(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yp(e,t,n){return new Jd({name:`SphericalGaussianBlur`,defines:{SAMPLES:ip,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Sp(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bp(){return new Jd({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xp(){return new Jd({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sp(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Cp=class extends Cc{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Dd(5,5,5),i=new Jd({name:`CubemapFromEquirect`,uniforms:Bd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mo),new kf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function wp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Cp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Tp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ws(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ep(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Gl:Wl)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Dp(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Op(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function kp(e,t,n){let r=new WeakMap,i=new xc;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wc(h,p,m,u);g.type=Co,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ap(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var jp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Mp(e,t,n,r,i,a){let o=new Cc(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new iu;l.setAttribute(`position`,new Kl([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Kl([0,2,0,0,2,0],2));let u=new Yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new W(l,u),f=new Ef(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new Cc(t,n,{type:wo,depthBuffer:!1,stencilBuffer:!1}),c=new Cc(t,n,{type:wo,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},uc.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=jp[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Np=new bc,Pp=new wd(1,1),Fp=new wc,Ip=new Tc,Lp=new Sd,Rp=[],zp=[],Bp=new Float32Array(16),Vp=new Float32Array(9),Hp=new Float32Array(4);function Up(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rp[i];if(a===void 0&&(a=new Float32Array(i),Rp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Wp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Kp(e,t){let n=zp[t];n===void 0&&(n=new Int32Array(t),zp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Jp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wp(n,t))return;e.uniform2fv(this.addr,t),Gp(n,t)}}function Yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Wp(n,t))return;e.uniform3fv(this.addr,t),Gp(n,t)}}function Xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wp(n,t))return;e.uniform4fv(this.addr,t),Gp(n,t)}}function Zp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gp(n,t)}else{if(Wp(n,r))return;Hp.set(r),e.uniformMatrix2fv(this.addr,!1,Hp),Gp(n,r)}}function Qp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gp(n,t)}else{if(Wp(n,r))return;Vp.set(r),e.uniformMatrix3fv(this.addr,!1,Vp),Gp(n,r)}}function $p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gp(n,t)}else{if(Wp(n,r))return;Bp.set(r),e.uniformMatrix4fv(this.addr,!1,Bp),Gp(n,r)}}function em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wp(n,t))return;e.uniform2iv(this.addr,t),Gp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wp(n,t))return;e.uniform3iv(this.addr,t),Gp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wp(n,t))return;e.uniform4iv(this.addr,t),Gp(n,t)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wp(n,t))return;e.uniform2uiv(this.addr,t),Gp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wp(n,t))return;e.uniform3uiv(this.addr,t),Gp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wp(n,t))return;e.uniform4uiv(this.addr,t),Gp(n,t)}}function cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Pp.compareFunction=n.isReversedDepthBuffer()?518:515,a=Pp):a=Np,n.setTexture2D(t||a,i)}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ip,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Lp,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fp,i)}function fm(e){switch(e){case 5126:return qp;case 35664:return Jp;case 35665:return Yp;case 35666:return Xp;case 35674:return Zp;case 35675:return Qp;case 35676:return $p;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return im;case 36294:return am;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}function pm(e,t){e.uniform1fv(this.addr,t)}function mm(e,t){let n=Up(t,this.size,2);e.uniform2fv(this.addr,n)}function hm(e,t){let n=Up(t,this.size,3);e.uniform3fv(this.addr,n)}function gm(e,t){let n=Up(t,this.size,4);e.uniform4fv(this.addr,n)}function _m(e,t){let n=Up(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vm(e,t){let n=Up(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ym(e,t){let n=Up(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bm(e,t){e.uniform1iv(this.addr,t)}function xm(e,t){e.uniform2iv(this.addr,t)}function Sm(e,t){e.uniform3iv(this.addr,t)}function Cm(e,t){e.uniform4iv(this.addr,t)}function wm(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function Dm(e,t){e.uniform4uiv(this.addr,t)}function Om(e,t,n){let r=this.cache,i=t.length,a=Kp(n,i);Wp(r,a)||(e.uniform1iv(this.addr,a),Gp(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Pp:Np;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function km(e,t,n){let r=this.cache,i=t.length,a=Kp(n,i);Wp(r,a)||(e.uniform1iv(this.addr,a),Gp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ip,a[e])}function Am(e,t,n){let r=this.cache,i=t.length,a=Kp(n,i);Wp(r,a)||(e.uniform1iv(this.addr,a),Gp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Lp,a[e])}function jm(e,t,n){let r=this.cache,i=t.length,a=Kp(n,i);Wp(r,a)||(e.uniform1iv(this.addr,a),Gp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fp,a[e])}function Mm(e){switch(e){case 5126:return pm;case 35664:return mm;case 35665:return hm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return bm;case 35667:case 35671:return xm;case 35668:case 35672:return Sm;case 35669:case 35673:return Cm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return jm}}var Nm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fm(t.type)}},Pm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mm(t.type)}},Fm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Im=/(\w+)(\])?(\[|\.)?/g;function Lm(e,t){e.seq.push(t),e.map[t.id]=t}function Rm(e,t,n){let r=e.name,i=r.length;for(Im.lastIndex=0;;){let a=Im.exec(r),o=Im.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Lm(n,l===void 0?new Nm(s,e,t):new Pm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fm(s),Lm(n,e)),n=e}}}var zm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Rm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vm=37297,Hm=0;function Um(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wm=new U;function Gm(e){uc._getMatrix(Wm,uc.workingColorSpace,e);let t=`mat3( ${Wm.elements.map(e=>e.toFixed(4))} )`;switch(uc.getTransfer(e)){case Ms:return[t,`LinearTransferOETF`];case Ns:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Km(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Um(e.getShaderSource(t),r)}return i}function qm(e,t){let n=Gm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Jm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ym(e,t){let n=Jm[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Xm=new H;function Zm(){return uc.getLuminanceCoefficients(Xm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Xm.x.toFixed(4)}, ${Xm.y.toFixed(4)}, ${Xm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Qm(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(th).join(`
`)}function $m(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function eh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function th(e){return e!==``}function nh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ih=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(e){return e.replace(ih,sh)}var oh=new Map;function sh(e,t){let n=G[t];if(n===void 0){let e=oh.get(t);if(e!==void 0)n=G[e],z(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ah(n)}var ch=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(e){return e.replace(ch,uh)}function uh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ph(e){return fh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var mh={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function hh(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:mh[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var gh={302:`ENVMAP_MODE_REFRACTION`};function _h(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:gh[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var vh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yh(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:vh[e.combine]||`ENVMAP_BLENDING_NONE`}function bh(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function xh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ph(n),l=hh(n),u=_h(n),d=yh(n),f=bh(n),p=Qm(n),m=$m(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(th).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(th).join(`
`),_.length>0&&(_+=`
`)):(g=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(th).join(`
`),_=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:Ym(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,qm(`linearToOutputTexel`,n.outputColorSpace),Zm(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(th).join(`
`)),o=ah(o),o=nh(o,n),o=rh(o,n),s=ah(s),s=nh(s,n),s=rh(s,n),o=lh(o),s=lh(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Bm(i,i.VERTEX_SHADER,y),S=Bm(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Km(i,x,`vertex`),n=Km(i,S,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new zm(i,h),T=eh(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Vm)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Sh=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=Sh++,this.code=e,this.usedTimes=0}};function Th(e){return e===1030||e===37490||e===36285}function Eh(e,t,n,r,i,a){let o=new Lc,s=new Ch,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=qf[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=me&&!!i.anisotropyMap,Se=he&&!!i.clearcoatMap,Ce=he&&!!i.clearcoatNormalMap,we=he&&!!i.clearcoatRoughnessMap,Te=ve&&!!i.iridescenceMap,M=ve&&!!i.iridescenceThicknessMap,Ee=ye&&!!i.sheenColorMap,De=ye&&!!i.sheenRoughnessMap,N=!!i.specularMap,P=!!i.specularColorMap,Oe=!!i.specularIntensityMap,F=be&&!!i.transmissionMap,I=be&&!!i.thicknessMap,L=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:uc.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&Th(i.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:xe,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:M,sheen:ye,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:N,specularColorMap:P,specularIntensityMap:Oe,transmission:be,transmissionMap:F,thicknessMap:I,gradientMap:L,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:fe&&m(i.metalnessMap.channel),roughnessMapUv:pe&&m(i.roughnessMap.channel),anisotropyMapUv:xe&&m(i.anisotropyMap.channel),clearcoatMapUv:Se&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:M&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(i.sheenRoughnessMap.channel),specularMapUv:N&&m(i.specularMap.channel),specularColorMapUv:P&&m(i.specularColorMap.channel),specularIntensityMapUv:Oe&&m(i.specularIntensityMap.channel),transmissionMapUv:F&&m(i.transmissionMap.channel),thicknessMapUv:I&&m(i.thicknessMap.channel),alphaMapUv:ke&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(re||ke),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&uc.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&uc.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=qf[t];n=Gd.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new xh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Dh(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Oh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function kh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ah(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Oh),r.length>1&&r.sort(t||kh),i.length>1&&i.sort(t||kh)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function jh(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ah,e.set(t,[i])):n>=r.length?(i=new Ah,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Mh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new sl};break;case`SpotLight`:n={position:new H,direction:new H,color:new sl,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new sl,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new sl,groundColor:new sl};break;case`RectAreaLight`:n={color:new sl,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Nh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ph=0;function Fh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ih(e){let t=new Mh,n=Nh(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Ec,o=new Ec;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Fh);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ph++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Lh(e){let t=new Ih(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Rh(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Lh(e),t.set(n,[a])):r>=i.length?(a=new Lh(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var zh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bh=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vh=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Hh=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Uh=new Ec,Wh=new H,Gh=new H;function Kh(e,t,n){let r=new cd,i=new V,a=new V,o=new xc,s=new Xd,c=new Zd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Jd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:zh,fragmentShader:Bh}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new iu;m.setAttribute(`position`,new Ul(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cc(i.x,i.y,{format:Lo,type:wo,minFilter:mo,magFilter:mo,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wd(i.x,i.y,Co),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=No,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=uo,d.map.depthTexture.magFilter=uo}else l.isPointLight?(d.map=new Cp(i.x),d.map.depthTexture=new Td(i.x,So)):(d.map=new Cc(i.x,i.y),d.map.depthTexture=new wd(i.x,i.y,So)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=No,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=mo,d.map.depthTexture.magFilter=mo):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=uo,d.map.depthTexture.magFilter=uo);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Wh.setFromMatrixPosition(l.matrixWorld),e.position.copy(Wh),Gh.copy(e.position),Gh.add(Vh[t]),e.up.copy(Hh[t]),e.lookAt(Gh),e.updateMatrixWorld(),n.makeTranslation(-Wh.x,-Wh.y,-Wh.z),Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Uh,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cc(i.x,i.y,{format:Lo,type:wo}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function qh(e,t){function n(){let t=!1,n=new xc,r=null,i=new xc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ks[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new sl(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=ne>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new xc().fromArray(oe),le=new xc().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),fe(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),fe(e.CULL_FACE),ye(0);function fe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function he(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return h!==t&&(e.useProgram(t),h=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(pe(e.BLEND),g=!1);else if(g===!1&&(fe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(_e[n],_e[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function be(t,n){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),we(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function Se(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Ce(t){t!==k&&(j&&e.lineWidth(t),k=t)}function we(t,n,r){t?(fe(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):pe(e.POLYGON_OFFSET_FILL)}function Te(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function M(t){t===void 0&&(t=e.TEXTURE0+te-1),ie!==t&&(e.activeTexture(t),ie=t)}function Ee(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+te-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function N(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Ie(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new sl(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:fe,disable:pe,bindFramebuffer:me,drawBuffers:he,useProgram:ge,setBlending:ye,setMaterial:be,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:Te,activeTexture:M,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:N,compressedTexImage3D:P,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Oe,texSubImage3D:F,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Fe,viewport:Ie,reset:ze}}function Jh(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):zs(`canvas`)}function g(e,t,n){let r=1,i=N(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ms:uc.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function ee(e){O=e}function te(){let e=O;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function j(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ie(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[so]:e.REPEAT,[co]:e.CLAMP_TO_EDGE,[lo]:e.MIRRORED_REPEAT},se={[uo]:e.NEAREST,[fo]:e.NEAREST_MIPMAP_NEAREST,[po]:e.NEAREST_MIPMAP_LINEAR,[mo]:e.LINEAR,[ho]:e.LINEAR_MIPMAP_NEAREST,[go]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=j(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=uc.getPrimaries(uc.workingColorSpace),r=o.colorSpace===``?null:uc.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=De(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===Po,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=Uf(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Uf(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=N(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=N(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=uc.getPrimaries(uc.workingColorSpace),r=o.colorSpace===``?null:uc.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=De(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);le(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=N(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),M(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;M(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);M(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),le(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ne(i.depthTexture,0);let u=l.__webglTexture,d=Te(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)M(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)M(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)}function be(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&M(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ve(t)}function xe(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let Se=[],Ce=[];function we(t){if(t.samples>0){if(M(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Ce.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(Se.push(l),Ce.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Te(e){return Math.min(i.maxSamples,e.samples)}function M(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(uc.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function N(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=ee,this.setTexture2D=ne,this.setTexture2DArray=re,this.setTexture3D=ie,this.setTextureCube=ae,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=M,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Yh(e,t){function n(n,r=``){let i,a=uc.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Xh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zh=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jd({vertexShader:Xh,fragmentShader:Zh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Ld(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends qs{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Qh,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Tf;T.viewport=new xc;let E=new Tf;E.viewport=new xc;let D=[T,E],O=new Af,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getHandSpace()};function ee(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,j),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Po:No,a=_.stencil?Do:So);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cc(d.textureWidth,d.textureHeight,{format:Mo,type:_o,depthTexture:new wd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cc(f.framebufferWidth,f.framebufferHeight,{format:Mo,type:_o,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ne=new H,re=new H;function ie(e,t,n){ne.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=ne.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ae(O,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?ie(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,O,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Xs*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tf,o.layers.enable(n),o.viewport=new xc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ed,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let le=new Gf;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},eg=new Ec,tg=new U;tg.set(-1,0,0,0,1,0,0,0,1);function ng(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Wd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(tg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function rg(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return B(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ag=null;function og(){return ag===null&&(ag=new Yu(ig,16,16,Lo,wo),ag.name=`DFG_LUT`,ag.minFilter=mo,ag.magFilter=mo,ag.wrapS=co,ag.wrapT=co,ag.generateMipmaps=!1,ag.needsUpdate=!0),ag}var sg=class{constructor(e={}){let{canvas:t=Bs(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_o}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([zo,Ro,Io]),g=new Set([_o,So,bo,Do,To,Eo]),_=new Uint32Array(4),v=new Int32Array(4),y=new H,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=As;let ee=0,te=0,j=null,ne=-1,re=null,ie=new xc,ae=new xc,oe=null,se=new sl(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new xc(0,0,le,ue),he=new xc(0,0,le,ue),ge=!1,_e=new cd,ve=!1,ye=!1,be=new Ec,xe=new H,Se=new xc,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return j===null?de:1}let M=n;function Ee(e,n){return t.getContext(e,n)}let De,N,P,Oe,F,I,L,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,qe,!1),t.addEventListener(`webglcontextrestored`,Je,!1),t.addEventListener(`webglcontextcreationerror`,Ye,!1),M===null){let t=`webgl2`;if(M=Ee(t,e),M===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ge()}catch(e){throw t.removeEventListener(`webglcontextlost`,qe,!1),t.removeEventListener(`webglcontextrestored`,Je,!1),t.removeEventListener(`webglcontextcreationerror`,Ye,!1),B(`WebGLRenderer: `+e.message),e}function Ge(){De=new Tp(M),De.init(),He=new Yh(M,De),N=new ep(M,De,e,He),P=new qh(M,De),N.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=M.createFramebuffer(),k=M.createFramebuffer(),A=M.createFramebuffer(),Oe=new Op(M),F=new Dh,I=new Jh(M,De,P,F,N,He,Oe),L=new wp(T),ke=new Kf(M),Ue=new Qf(M,ke),Ae=new Ep(M,ke,Oe,Ue),je=new Ap(M,Ae,ke,Ue,Oe),ze=new kp(M,N,I),Ie=new tp(F),Me=new Eh(T,L,De,N,Ue,Ie),Ne=new ng(T,F),Pe=new jh,Fe=new Rh(De),Re=new Zf(T,L,P,je,p,s),Le=new Kh(T,je,N),We=new rg(M,Oe,N,P),Be=new $f(M,De,Oe),Ve=new Dp(M,De,Oe),Oe.programs=Me.programs,T.capabilities=N,T.extensions=De,T.properties=F,T.renderLists=Pe,T.shadowMap=Le,T.state=P,T.info=Oe}m!==1009&&(w=new Mp(m,t.width,t.height,o,r,i));let Ke=new $h(T,M);this.xr=Ke,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){Ke.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.viewport(ie.copy(me).multiplyScalar(de).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),P.scissor(ae.copy(he).multiplyScalar(de).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){P.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=Re.getClearColor(),r=Re.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,M.clearBufferuiv(M.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,M.clearBufferiv(M.COLOR,0,v))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,qe,!1),t.removeEventListener(`webglcontextrestored`,Je,!1),t.removeEventListener(`webglcontextcreationerror`,Ye,!1),Re.dispose(),Pe.dispose(),Fe.dispose(),F.dispose(),L.dispose(),je.dispose(),Ue.dispose(),We.dispose(),Me.dispose(),Ke.dispose(),Ke.removeEventListener(`sessionstart`,nt),Ke.removeEventListener(`sessionend`,rt),it.stop()};function qe(e){e.preventDefault(),Hs(`WebGLRenderer: Context Lost.`),E=!0}function Je(){Hs(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Le.enabled,n=Le.autoUpdate,r=Le.needsUpdate,i=Le.type;Ge(),Oe.autoReset=e,Le.enabled=t,Le.autoUpdate=n,Le.needsUpdate=r,Le.type=i}function Ye(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Xe(e){let t=e.target;t.removeEventListener(`dispose`,Xe),Ze(t)}function Ze(e){Qe(e),F.remove(e)}function Qe(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Me.releaseProgram(e)}),e.isShaderMaterial&&Me.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ae.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ue.setup(i,r,s,n,c);let h,g=Be;if(c!==null&&(h=ke.get(c),g=Ve,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ke.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function $e(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&Ie.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,r),e.side=0,e.needsUpdate=!0,ut(e,t,r),e.side=2):ut(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Fe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,ve=Ie.init(this.clippingPlanes,ye),ve===!0&&Ie.setGlobalState(this.clippingPlanes,t),D!==null&&Le.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];$e(o,n,t,e),r.add(o)}else $e(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let et=null;function tt(e){et&&et(e)}function nt(){it.stop()}function rt(){it.start()}let it=new Gf;it.setAnimationLoop(tt),typeof self<`u`&&it.setContext(self),this.setAnimationLoop=function(e){et=e,Ke.setAnimationLoop(e),e===null?it.stop():it.start()},Ke.addEventListener(`sessionstart`,nt),Ke.addEventListener(`sessionend`,rt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ke.enabled===!0&&Ke.isPresenting===!0,r=w!==null&&(j===null||n)&&w.begin(T,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(t),t=Ke.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,j),x=Fe.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_e.setFromProjectionMatrix(be,Is,t.reversedDepth),ye=this.localClippingEnabled,ve=Ie.init(this.clippingPlanes,ye),b=Pe.get(e,S.length),b.init(),S.push(b),Ke.enabled===!0&&Ke.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&at(e,t,-1/0,T.sortObjects)}at(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,pe),we=Ke.enabled===!1||Ke.isPresenting===!1||Ke.hasDepthSensing()===!1,we&&Re.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ve===!0&&Ie.beginShadows();let i=x.state.shadowsArray;if(Le.render(i,e,t),ve===!0&&Ie.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];st(n,r,e,a)}we&&Re.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ot(b,e,n,n.viewport)}}else r.length>0&&st(n,r,e,t),we&&Re.render(e),ot(b,e,t)}j!==null&&te===0&&(I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ue.resetDefaultState(),ne=-1,re=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),ve===!0&&Ie.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function at(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(_e)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=je.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(_e))){let i=je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)at(i[e],t,n,r)}function ot(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&Ie.setGlobalState(T.clippingPlanes,n),r&&P.viewport(ie.copy(r)),i.length>0&&ct(i,t,n),a.length>0&&ct(a,t,n),o.length>0&&ct(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function st(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Cc(1,1,{generateMipmaps:!0,type:e?wo:_o,minFilter:go,samples:Math.max(4,N.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:uc.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),we&&Re.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&Ie.setGlobalState(T.clippingPlanes,r),ct(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,lt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&lt(o,t,n,s,l,c)}}function lt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ut(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Me.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Me.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=L.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Xe),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=Me.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Me.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ie.uniform),ft(e,s),r.needsLights=gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function mt(e,t,n,r,i){t.isScene!==!0&&(t=Ce),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:uc.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=L.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=x.state.lights;if(ve===!0&&(ye===!0||e!==re)){let t=e===re&&r.id===ne;Ie.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ie.numPlanes||v.numIntersection!==Ie.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=ut(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(P.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==ne&&(ne=r.id,w=!0),v.needsLights){let e=pt(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||re!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,xe.setFromMatrixPosition(e.matrixWorld)),N.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,y.state.sunShadowMap,I),y.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,I),y.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,y.state.spotShadowMap,I),y.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,y.state.pointShadowMap,I)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,I),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,I),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,I));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=og()),w){if(O.setValue(M,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ht(k,E),a&&r.fog===!0&&Ne.refreshFogUniforms(k,a),Ne.refreshMaterialUniforms(k,r,de,ue,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}zm.upload(M,dt(v),k,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zm.upload(M,dt(v),k,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];We.update(n,S),We.bind(n,S)}}return S}function ht(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,ee=t,te=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,P.viewport(ie),P.scissor(ae),P.setScissorTest(oe),ne=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(me).multiplyScalar(de).floor(),ae.copy(he).multiplyScalar(de).floor(),oe=ge;if(n!==0&&(r=O),P.bindFramebuffer(M.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ie),P.scissor(ae),P.setScissorTest(oe),i){let r=F.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}ne=-1};function _t(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=N.textureFormatReadable(e.format),t.__typeReadable=N.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=_t(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,He.convert(c),He.convert(l),a)}finally{let e=j===null?null:F.get(j).__webglFramebuffer;P.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=_t(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,He.convert(l),He.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=j===null?null:F.get(j).__webglFramebuffer;P.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Gs(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=He.convert(t.format),_=He.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=M.TEXTURE_2D),P.activeTexture(M.TEXTURE0),P.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(M.UNPACK_ROW_LENGTH),b=P.getParameter(M.UNPACK_IMAGE_HEIGHT),x=P.getParameter(M.UNPACK_SKIP_PIXELS),S=P.getParameter(M.UNPACK_SKIP_ROWS),C=P.getParameter(M.UNPACK_SKIP_IMAGES);P.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(M.UNPACK_SKIP_PIXELS,l),P.pixelStorei(M.UNPACK_SKIP_ROWS,u),P.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);P.bindFramebuffer(M.READ_FRAMEBUFFER,null),P.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(M.READ_FRAMEBUFFER,k),P.bindFramebuffer(M.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);P.bindFramebuffer(M.READ_FRAMEBUFFER,null),P.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(M.UNPACK_ROW_LENGTH,y),P.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(M.UNPACK_SKIP_PIXELS,x),P.pixelStorei(M.UNPACK_SKIP_ROWS,S),P.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ee=0,te=0,j=null,P.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=uc._getDrawingBufferColorSpace(e),t.unpackColorSpace=uc._getUnpackColorSpace()}},cg=7031339,lg=4599834,ug=15855590,dg=16514039,fg=13948632;function pg(e,t){let n=Math.min(255,Math.max(0,Math.round((e>>16&255)*t))),r=Math.min(255,Math.max(0,Math.round((e>>8&255)*t))),i=Math.min(255,Math.max(0,Math.round((e&255)*t)));return n<<16|r<<8|i}var mg=class{scene;room=null;groups=[];materialCache=new Map;constructor(e){this.scene=e}update(e){e!==this.room&&(this.clear(),this.room=e);for(let t=0;t<e.teamCount;t++){let n=e.beds[t]===!0,r=this.groups[t];n&&!r&&(r=this.build(e,t),this.groups[t]=r,this.scene.add(r)),r&&(r.visible=n)}}clear(){for(let e of this.groups)e&&this.scene.remove(e);this.groups=[],this.room=null}material(e){let t=this.materialCache.get(e);return t||(t=new Fu({color:e}),this.materialCache.set(e,t)),t}build(t,n){let[r,i]=t.bedCells(n),a=r[2]===i[2],o=Math.min(r[0],i[0]),s=Math.max(r[0],i[0]),c=Math.min(r[2],i[2]),l=Math.max(r[2],i[2]),u=(o+s+1)/2,d=(c+l+1)/2,f=r[1],p=a?r[0]<i[0]?-1:1:r[2]<i[2]?-1:1,m=new el;m.position.set(u,f,d);let h=(e,t,n,r,i,o,s)=>{let c=new W(a?new Dd(e,t,n):new Dd(n,t,e),this.material(s));a?c.position.set(r,i,o):c.position.set(o,i,r),m.add(c)},g=e[n].color,_=pg(g,1),v=pg(g,.78),y=pg(g,1.16);for(let e of[-.88,.88])for(let t of[-.39,.39])h(.16,.15,.16,e,.075,t,lg);h(1.96,.16,.96,0,.16,0,cg),h(1.98,.06,.98,0,.26,0,lg),h(1.88,.17,.88,0,.34,0,ug);let b=-p*.34;h(1.28,.13,.94,b,.45,0,_),h(1.28,.03,.96,b,.515,0,y),h(.2,.14,.96,-p*.84,.45,0,v),h(.08,.15,.96,p*.28,.45,0,v);let x=p*.68;return h(.5,.16,.74,x,.49,0,dg),h(.44,.04,.68,x,.585,0,16777215),h(.5,.06,.76,x,.42,0,fg),m}},hg=4,gg={iron:{base:15133166,light:16777215,dark:9410723},gold:{base:15778841,light:16773537,dark:11106314},diamond:{base:5892322,light:14221311,dark:2002330},emerald:{base:3660154,light:12910552,dark:1410375}},_g=class{scene;models=new Map;materials=new Map;gemGeometry=new Id(.27,0);barGeometry=new Dd(.5,.16,.28);barTopGeometry=new Dd(.36,.07,.18);ringGeometry=new Rd(.4,.54,28);constructor(e){this.scene=e}update(e,t){let n=new Map;for(let t of e){let e=`${t.kind}:${Math.round(t.x*2)}:${Math.round(t.y*2)}:${Math.round(t.z*2)}`,r=n.get(e);r?r.count++:n.set(e,{kind:t.kind,x:t.x,y:t.y,z:t.z,count:1,id:t.id})}for(let[e,r]of n){let n=this.models.get(e);n||(n=this.create(r.kind,r.id),this.models.set(e,n));let i=Math.min(r.count,hg);for(let e=0;e<n.copies.length;e++)n.copies[e].visible=e<i;let a=Math.sin(t*2.6+n.spin)*.07;n.group.position.set(r.x,r.y+.52+a,r.z),n.group.rotation.y=t*2.1+n.spin,n.group.scale.setScalar(1+.07*(Math.min(r.count,8)-1))}for(let[e,t]of this.models)n.has(e)||(this.scene.remove(t.group),this.models.delete(e))}clear(){for(let e of this.models.values())this.scene.remove(e.group);this.models.clear()}material(e,t,n=1){let r=this.materials.get(e);return r||(r=new Fu({color:t,transparent:n<1,opacity:n,depthWrite:n>=1}),this.materials.set(e,r)),r}create(e,t){let n=gg[e],r=new el,i=new W(this.ringGeometry,this.material(`${e}:ring`,n.light,.38));i.rotation.x=-Math.PI/2,i.position.y=-.48,i.renderOrder=1,r.add(i);let a=[];for(let t=0;t<hg;t++){let i=new el;if(e===`diamond`||e===`emerald`){let t=new W(this.gemGeometry,this.material(`${e}:dark`,n.dark));t.scale.set(.95,1.3,.95);let r=new W(this.gemGeometry,this.material(`${e}:base`,n.base));r.scale.set(.76,1.06,.76);let a=new W(this.gemGeometry,this.material(`${e}:light`,n.light));a.scale.set(.3,.44,.3),a.position.set(.08,.06,.12),i.add(t,r,a)}else{let t=new W(this.barGeometry,this.material(`${e}:dark`,n.dark));t.scale.set(1.12,1.2,1.12);let r=new W(this.barGeometry,this.material(`${e}:base`,n.base)),a=new W(this.barTopGeometry,this.material(`${e}:light`,n.light));a.position.set(0,.1,0),i.add(t,r,a)}i.position.y=t*.27,i.rotation.y=t*.55,i.scale.setScalar(1-t*.06),r.add(i),a.push(i)}return this.scene.add(r),{group:r,copies:a,spin:t*1.37}}},vg=600,yg=18,bg=class{mesh;list=[];m=new Ec;color=new sl;constructor(e){this.mesh=new id(new Dd(1,1,1),new Fu,vg),this.mesh.count=0,this.mesh.frustumCulled=!1,e.add(this.mesh)}burst(e,t,n,r,i,a=3,o=.12,s=.4){for(let c=0;c<i&&this.list.length<vg;c++){let i=Math.random()*Math.PI*2,c=a*(.4+Math.random()*.6);this.list.push({x:e+(Math.random()-.5)*s,y:t+(Math.random()-.5)*s,z:n+(Math.random()-.5)*s,vx:Math.cos(i)*c,vy:a*(.5+Math.random()),vz:Math.sin(i)*c,life:.5+Math.random()*.4,age:0,size:o*(.6+Math.random()*.8)}),this.color.setHex(r).multiplyScalar(.8+Math.random()*.3),this.mesh.setColorAt(this.list.length-1,this.color)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){let t=0;for(let n=0;n<this.list.length;n++){let r=this.list[n];if(r.age+=e,r.age>=r.life)continue;r.vy-=yg*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,t!==n&&(this.list[t]=r,this.mesh.getColorAt(n,this.color),this.mesh.setColorAt(t,this.color));let i=r.size*(1-r.age/r.life);this.m.makeScale(i,i,i).setPosition(r.x,r.y,r.z),this.mesh.setMatrixAt(t++,this.m)}this.list.length=t,this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},xg={iron:15133166,gold:15778841,diamond:5892322,emerald:3660154},Sg={iron:`#e6e9ee`,gold:`#f0c419`,diamond:`#59e8e2`,emerald:`#37d97a`},Cg={base:{name:`IRON + GOLD`,color:`#ffe08a`},diamond:{name:`DIAMOND`,color:Sg.diamond},emerald:{name:`EMERALD`,color:Sg.emerald}},wg=512,Tg=192,Eg=`ui-monospace, Menlo, Consolas, monospace`;function Dg(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}function Og(e,t){let n=0;for(let r of e.drops)Math.abs(r.x-(t.x+.5))<=1.6&&Math.abs(r.z-(t.z+.5))<=1.6&&r.y>=t.y+.5&&r.y<=t.y+1.6&&n++;return n}var kg=class{scene;labels=[];gens=null;shopLabels=[];shops=null;constructor(e){this.scene=e}clear(){for(let e of this.labels)this.scene.remove(e.sprite),e.texture.dispose(),e.sprite.material.dispose();this.labels=[],this.gens=null;for(let e of this.shopLabels){this.scene.remove(e);let t=e.material;t.map?.dispose(),t.dispose()}this.shopLabels=[],this.shops=null}update(e){(this.gens!==e.gens||this.labels.length!==e.gens.length)&&this.rebuild(e),this.shops!==e.map.shops&&this.rebuildShopSigns(e);let t=e.generatorTier()+1;for(let n=0;n<e.gens.length;n++){let r=e.gens[n],i=this.labels[n],a=Math.max(0,Math.ceil((r.next-e.tickCount)/20)),o=r.kind===`base`&&r.nextGold!==void 0?Math.max(0,Math.ceil((r.nextGold-e.tickCount)/20)):null,s=r.kind===`diamond`||r.kind===`emerald`?`${Cg[r.kind].name} T${t}`:Cg[r.kind].name,c=Og(e,r),l=Dg(a),u=o===null?null:Dg(o),d=`${s}|${l}|${u??``}|${c}`;d!==i.key&&(i.key=d,this.draw(i,r.kind,s,l,u,c))}}rebuild(e){this.clear();for(let t of e.gens){let e=document.createElement(`canvas`);e.width=wg,e.height=Tg;let n=e.getContext(`2d`),r=new Cd(e);r.colorSpace=As,r.minFilter=mo;let i=new Ou(new mu({map:r,transparent:!0,depthTest:!1,depthWrite:!1}));i.scale.set(4.6,1.725,1),i.position.set(t.x+.5,t.y+8+2.2,t.z+.5),i.renderOrder=6,this.scene.add(i),this.labels.push({sprite:i,canvas:e,ctx:n,texture:r,key:``})}this.gens=e.gens}rebuildShopSigns(e){for(let e of this.shopLabels){this.scene.remove(e);let t=e.material;t.map?.dispose(),t.dispose()}this.shopLabels=[],this.shops=e.map.shops;for(let[t,n,r]of e.map.shops){let e=document.createElement(`canvas`);e.width=512,e.height=160;let i=e.getContext(`2d`);i.fillStyle=`rgba(28, 14, 48, 0.88)`,i.fillRect(6,6,500,148),i.strokeStyle=`#c58bff`,i.lineWidth=10,i.strokeRect(6,6,500,148),i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#ffffff`,i.font=`bold 82px ${Eg}`,i.fillText(`SHOP`,256,60),i.fillStyle=`#ffd76a`,i.font=`bold 34px ${Eg}`,i.fillText(`RIGHT CLICK`,256,122);let a=new Cd(e);a.colorSpace=As,a.minFilter=mo;let o=new Ou(new mu({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));o.scale.set(2.4,.75,1),o.position.set(t+.5,n+2.75,r+.5),o.renderOrder=6,this.scene.add(o),this.shopLabels.push(o)}}draw(e,t,n,r,i,a){let{ctx:o}=e,s=Cg[t];o.clearRect(0,0,wg,Tg),o.fillStyle=`rgba(12, 16, 26, 0.84)`,o.fillRect(6,6,500,180),o.strokeStyle=s.color,o.lineWidth=8,o.strokeRect(6,6,500,180),o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=s.color,i===null?(o.font=`bold 44px ${Eg}`,o.fillText(n,wg/2,44),o.fillStyle=`#ffffff`,o.font=`bold 74px ${Eg}`,o.fillText(r,wg/2,106)):(o.font=`bold 34px ${Eg}`,o.fillText(n,wg/2,34),o.font=`bold 24px ${Eg}`,o.fillStyle=Sg.iron,o.fillText(`IRON`,136,70),o.fillStyle=Sg.gold,o.fillText(`GOLD`,376,70),o.fillStyle=`#ffffff`,o.font=`bold 58px ${Eg}`,o.fillText(r,136,108),o.fillText(i,376,108)),a>0&&(o.fillStyle=`#ffd76a`,o.font=`bold 28px ${Eg}`,o.fillText(`${a} WAITING`,wg/2,162)),e.texture.needsUpdate=!0}},Ag=Math.ceil(h.length/8)*16;function jg(e,t,n){let r=e*374761393+t*668265263+n*144269504+2654435769|0;return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}var Mg=e=>e<0?0:e>255?255:Math.round(e),Ng=e=>[e>>16&255,e>>8&255,e&255];function Pg(e){let t=Math.max(0,Math.min(h.length-1,e));return[t%8*16,Math.floor(t/8)*16]}function Fg(e,t,n){let r=h[e]??h[0],[i,a,o]=Ng(r.color),s=jg(t,n,e+1),c=.9+s*.2,l=i*c,u=a*c,d=o*c,f=(e,t,n)=>{l=e,u=t,d=n},p=e=>f(i*e,a*e,o*e),m=r.name,g=t===0||n===0||t===15||n===15;if(m===`grass`){let e=.86+s*.28;f(i*e*.92,a*e,o*e*.86),jg(t,n,111)>.93&&p(.7)}else if(m===`dirt`)jg(t,n,222)>.88&&p(.72);else if(m===`stone`)jg(t,n,333)>.9&&p(.78),(t+n*3)%11==0&&s>.45&&p(.7);else if(m===`planks`){let e=Math.floor(n/4);p((n%4==0?.66:1)*((t+e*5)%16==0?.7:1)*(.86+jg(t,e,444)*.24))}else if(m===`generator`){let e=Math.max(Math.abs(t-7.5),Math.abs(n-7.5));g?p(.62):e>5.5?p(.84):e>4.5&&p(1.06)}else if(m===`gold generator`||m===`diamond generator`||m===`emerald generator`){let e=Math.max(Math.abs(t-7.5),Math.abs(n-7.5));g?p(.6):e<2?p(1.18):e>5.5?p(.78):(Math.abs(t-n)<=1||Math.abs(t+n-15)<=1)&&p(1.1)}else if(m.endsWith(`marker`)){let e=Math.hypot(t-7.5,n-7.5);e>9?p(.72):e<2.5?f(255,255,255):s>.8&&p(.82)}else if(m===`sand`)jg(t,n,555)>.9&&p(.82);else if(m===`clay`)p((n%5==0?.8:1)*(.88+s*.2));else if(m===`snow`)s>.86?f(i*.86,a*.92,o*.98):p(.94+s*.08);else if(m===`ice`)(t+n*2)%9==0?p(1.12):s>.86&&p(.82);else if(m===`moss`)s>.8?f(i*.72,a*.8,o*.66):p(.84+s*.3);else if(m===`basalt`)p((t%4==0?.72:t%4==1?1.06:.94)*(.88+s*.18));else if(m===`obsidian`)jg(t,n,666)>.94?f(i*1.8+16,a*1.2,o*2.1+26):p(.8+s*.2);else if(m===`tnt`){if(n>=5&&n<=11){if(f(236,234,228),n===5||n===11)f(190,188,184);else{let e=n===6;(t>=1&&t<=3&&(e||t===2)||t>=6&&t<=9&&(t===6||t===9||t===7&&n===7||t===8&&n===8||t===8&&n===9)||t>=12&&t<=14&&(e||t===13))&&n>=6&&n<=10&&f(24,22,22)}}else p(g?.7:.84+s*.22)}else if(m===`island shop`){let e=Math.hypot(t-7.5,n-9.5);g?f(92,48,150):n<3?t%4<2?f(246,226,255):f(176,106,255):e<3.4?f(255,214,92):e<4.4?f(170,96,230):e<5.2?f(255,242,170):p(.92+s*.14)}else if(m===`blast-proof glass`)g?f(i*.68,a*.78,o*.9):(t+n)%12==3||(t+n)%12==4?f(230,244,255):p(.86+s*.14);else if(m===`ladder`)t===2||t===3||t===12||t===13?p(.7):n%4==1||n%4==2?p(.86+s*.16):p(.45);else if(m===`endstone`)jg(t,n,777)>.84?p(.8):s>.9&&p(1.08);else if(m===`water`){let e=Math.sin((t*.7+n*1.4)*.9);s>.94?f(224,246,255):e>.55?f(122,198,255):e<-.45?f(38,82,176):f(i*.82,a*1.02,o*1.06)}else if(m===`sponge`)jg(t>>1,n>>1,808)>.72&&t%2==0&&n%2==0?f(i*.62,a*.52,o*.32):p(.9+s*.18);else if(m===`netherrack`)s>.86?f(i*1.25+20,a*.6,o*.6):p(.82+s*.28);else if(m===`soul sand`)s>.8?p(.6):jg(t,n,909)>.94?f(28,20,16):p(.88+s*.18);else if(m===`glowstone`)g?p(.68):s>.55?f(255,236,160):f(i*1.08,a*1.05,o*.95);else if(m===`chest`)g?f(64,38,16):n===5||n===6?f(58,46,40):(t===4||t===11)&&n>1&&n<14?f(82,68,58):t>=7&&t<=8&&n>=6&&n<=9?n===8?f(255,236,150):f(230,190,70):p(.9+s*.18);else if(m===`ender chest`){let e=Math.hypot(t-7.5,n-8.5);g?f(18,42,48):e<2.2?f(64,230,208):e<4.2?f(35,96,105):(t===3||t===12)&&(n===3||n===12)?f(150,92,220):p(.86+s*.2)}else m.endsWith(` wool`)?p(((t>>1)+(n>>1)&1?1.04:.87)*(t%4==0||n%4==0?.88:1)*(.94+s*.12)):m.endsWith(` bed`)&&(g?f(i*.58,a*.58,o*.58):n>=9?f(232+s*16,234+s*14,240+s*10):t%4==0?p(.84):p(.94+s*.12));return[Mg(l),Mg(u),Mg(d)]}function Ig(e){let[t,n]=Pg(e),r=.01;return[(t+r)/128,(n+r)/Ag,(t+16-r)/128,(n+16-r)/Ag]}var Lg=null;function Rg(){if(Lg)return Lg;let e=new Uint8Array(128*Ag*4);for(let t=0;t<h.length;t++){let[n,r]=Pg(t);for(let i=0;i<16;i++)for(let a=0;a<16;a++){let[o,s,c]=Fg(t,a,i),l=((r+i)*128+n+a)*4;e[l]=o,e[l+1]=s,e[l+2]=c,e[l+3]=255}}let t=new Yu(e,128,Ag,Mo);return t.magFilter=uo,t.minFilter=uo,t.generateMipmaps=!1,t.colorSpace=As,t.needsUpdate=!0,Lg=t,t}var zg=14726282;function Bg(e,t,n,r,i=0,a=0,o=0){let s=new W(new Dd(e,t,n),new Fu({color:r}));return s.position.set(i,a,o),s}function q(e,t,n,r,i,a=0,o=0,s=0,c=0,l=0,u=0){let d=Bg(t,n,r,i,a,o,s);return d.rotation.set(c,l,u),e.add(d),d}function Vg(e,t,n,r=0,i=0,a=0,o=8,s=6){let c=new W(new zd(t,o,s),new Fu({color:n}));return c.position.set(r,i,a),e.add(c),c}function Hg(e,t,n,r,i,a=0,o=0,s=0,c=8){let l=new W(new Od(t,n,r,c),new Fu({color:i}));return l.position.set(a,o,s),e.add(l),l}function Ug(e,t){let n=Math.min(255,Math.max(0,Math.round((e>>16&255)*t))),r=Math.min(255,Math.max(0,Math.round((e>>8&255)*t))),i=Math.min(255,Math.max(0,Math.round((e&255)*t)));return n<<16|r<<8|i}var Wg=null;function Gg(e){let t=new Dd(.22,.22,.22),n=t.attributes.uv,[r,i,a,o]=Ig(e);for(let e=0;e<n.count;e++)n.setXY(e,r+(a-r)*n.getX(e),i+(o-i)*n.getY(e));n.needsUpdate=!0,Wg??=new Fu({map:Rg()});let s=new W(t,Wg);return s.position.set(0,.12,0),s}function Kg(t,n){if(t===`wool`)return e[n].color;let r=Ne(t,n);return r===null?parseInt(N[t].color.slice(1),16):g(r).color}function qg(e){let t=new el;return q(t,.14,.06,.09,Ug(e,.85),0,.03,0),q(t,.125,.15,.08,5913890,0,.125,0),q(t,.26,.05,.1,3356479,0,.215,0),q(t,.115,.44,.045,e,0,.45,0),q(t,.08,.09,.042,e,0,.7,0),q(t,.035,.4,.014,Ug(e,1.25),0,.45,.027),t}function Jg(e){let t=new el;return q(t,.055,.55,.055,e,0,.33,0),q(t,.075,.15,.075,5913890,0,.09,0),q(t,.073,.035,.073,3488322,0,.28,0),q(t,.155,.12,.155,13226714,0,.63,0),q(t,.21,.045,.21,9212827,0,.58,0),q(t,.12,.055,.12,15331060,0,.7,0),t}function Yg(e){let t=new el;return q(t,.06,.66,.06,7031339,0,.33,0),q(t,.075,.11,.075,4862750,0,.1,0),q(t,.12,.19,.075,e,.06,.57,0),q(t,.17,.27,.05,e,.16,.57,0),q(t,.045,.29,.055,Ug(e,1.28),.25,.57,0),q(t,.065,.11,.085,Ug(e,.72),-.045,.57,0),t}function Xg(e){let t=new el;return q(t,.06,.68,.06,7031339,0,.34,0),q(t,.075,.11,.075,4862750,0,.1,0),q(t,.13,.12,.085,e,0,.62,0),q(t,.18,.075,.068,e,-.125,.6,0,0,0,.28),q(t,.18,.075,.068,e,.125,.6,0,0,0,-.28),q(t,.075,.085,.072,Ug(e,1.25),-.215,.55,0,0,0,.28),q(t,.075,.085,.072,Ug(e,1.25),.215,.55,0,0,0,-.28),t}function Zg(e){let t=new el;return q(t,.07,.09,.075,5659491,0,.19,0),q(t,.05,.54,.035,e,-.032,.49,.016,0,0,.05),q(t,.05,.54,.035,e,.032,.49,-.016,0,0,-.05),q(t,.03,.12,.038,Ug(e,1.22),-.045,.745,.016,0,0,.05),q(t,.03,.12,.038,Ug(e,1.22),.045,.745,-.016,0,0,-.05),q(t,.06,.18,.05,10238511,-.06,.085,0,0,0,-.25),q(t,.06,.18,.05,10238511,.06,.085,0,0,0,.25),t}function Qg(e,t){let n=new el,r=[[0,.37],[.085,.3],[.15,.18],[.185,0],[.15,-.18],[.085,-.3],[0,-.37]],i=-.185;for(let t=0;t<r.length-1;t++){let[a,o]=r[t],[s,c]=r[t+1],l=s-a,u=c-o,d=q(n,Math.hypot(l,u)+.025,.052,.058,e,(a+s)/2+i,(o+c)/2,0);d.rotation.z=Math.atan2(u,l)}return q(n,.085,.18,.085,Ug(e,.62),i,0,0),q(n,.02,.76,.02,t,i,0,0),q(n,.055,.05,.065,Ug(e,.72),i,.365,0),q(n,.055,.05,.065,Ug(e,.72),i,-.365,0),n}function $g(t){let n=new el;q(n,.028,.66,.028,12093775,0,.36,0);let r=new W(new kd(.055,.12,4),new Fu({color:13028562}));return r.position.set(0,.75,0),r.rotation.y=Math.PI/4,n.add(r),q(n,.014,.17,.085,15921906,0,.085,.03),q(n,.085,.17,.014,15921906,.03,.085,0),q(n,.02,.035,.02,e[t].color,0,.165,0),q(n,.032,.045,.032,4862750,0,.02,0),n}function e_(e){let t=new el;return Vg(t,.105,e,0,.12,0,10,8).scale.set(1,.95,1),Vg(t,.028,Ug(e,1.38),-.04,.17,.072,6,4),q(t,.025,.075,.025,7031339,0,.235,0,.12,0,-.08),q(t,.085,.016,.045,5216826,.055,.245,0,0,0,.35),t}function t_(e){let t=new el;return Vg(t,.1,e,0,.12,0,10,8).scale.set(1,.95,1),q(t,.062,.095,.062,14282485,0,.24,0),q(t,.078,.03,.078,14282485,0,.263,0),q(t,.066,.05,.066,9067062,0,.305,0),q(t,.022,.07,.022,Ug(e,1.42),-.057,.145,.065,0,0,.3),Vg(t,.02,Ug(e,1.35),.04,.075,.072,6,4),t}function n_(){let e=new el;return Vg(e,.105,16747051,0,.13,0,10,8),Vg(e,.058,16769126,0,.14,.065,8,6),q(e,.055,.15,.055,16765498,-.07,.255,0,0,0,.45),q(e,.05,.12,.05,16734746,.015,.275,0,0,0,-.22),q(e,.04,.09,.04,16757535,.08,.2,0,0,0,-.75),e}function r_(){let e=new el,t=Gg(13);return t.scale.setScalar(1.12),e.add(t),q(e,.025,.07,.025,4867648,.02,.27,0,.2,0,.4),q(e,.045,.045,.045,16765498,.045,.305,0,.4,.4,.4),e}function i_(e){let t=new el,n=new W(new Id(.12,0),new Fu({color:Ug(e,.6)}));return n.position.y=.14,n.rotation.y=Math.PI/4,n.scale.set(.9,1.1,.9),t.add(n),Vg(t,.048,Ug(e,1.5),0,.155,.062,6,4),Vg(t,.022,11465967,-.04,.085,.055,6,4),t}function a_(){let e=new el;return Hg(e,.13,.095,.21,3817803,0,.105,0,12),Hg(e,.122,.088,.2,12897493,0,.105,0,12),Hg(e,.135,.135,.04,2764856,0,.225,0,12),Hg(e,.114,.114,.035,3108832,0,.24,0,12),Hg(e,.092,.092,.015,9422591,0,.262,0,12),q(e,.035,.1,.02,16777215,.07,.12,.095),q(e,.1,.022,.02,2764856,0,.3,0),q(e,.035,.1,.025,2764856,-.13,.26,0,0,0,.25),q(e,.035,.1,.025,2764856,.13,.26,0,0,0,-.25),e}function o_(t){let n=new el;return Vg(n,.095,15920347,0,.135,0,10,8).scale.set(1,1.3,1),Hg(n,.1,.1,.038,e[t].color,0,.135,0,10),q(n,.03,.022,.02,14208176,.04,.215,.065,0,0,.4),q(n,.026,.02,.02,14208176,-.055,.075,.055,0,0,-.3),n}function s_(e){let t=new el;return Vg(t,.098,e,0,.12,0,10,8).scale.set(1,1.05,1),Hg(t,.101,.101,.055,9421311,0,.118,0,10),q(t,.058,.085,.058,15134197,0,.245,0),q(t,.074,.05,.074,7117785,0,.305,0),q(t,.022,.06,.022,16777215,-.052,.15,.07,0,0,.3),t}function c_(e){let t=new el;Vg(t,.095,e,0,.115,.01,8,6).scale.set(1.1,.75,1.4),q(t,.035,.025,.19,Ug(e,.62),0,.175,.01),Vg(t,.055,Ug(e,.55),0,.11,-.14,8,6),q(t,.021,.021,.015,16769902,-.028,.135,-.186),q(t,.021,.021,.015,16769902,.028,.135,-.186),q(t,.013,.09,.013,Ug(e,.48),-.03,.2,-.15,-.5,0,-.25),q(t,.013,.09,.013,Ug(e,.48),.03,.2,-.15,-.5,0,.25);for(let n of[-.05,.035])q(t,.09,.018,.018,Ug(e,.48),-.11,.07,n),q(t,.09,.018,.018,Ug(e,.48),.11,.07,n);return t}function l_(){let e=new el,t=12173508;return q(e,.07,.13,.08,9410461,-.055,.065,0),q(e,.07,.13,.08,9410461,.055,.065,0),q(e,.2,.2,.12,t,0,.225,0),q(e,.07,.25,.085,Ug(t,.9),-.145,.2,0),q(e,.07,.25,.085,Ug(t,.9),.145,.2,0),q(e,.13,.12,.12,Ug(t,1.08),0,.385,0),q(e,.028,.024,.014,13121327,-.035,.4,-.063),q(e,.028,.024,.014,13121327,.035,.4,-.063),q(e,.042,.055,.055,Ug(t,.86),0,.36,-.075),q(e,.028,.17,.028,5212746,.055,.25,.065,0,0,.28),q(e,.022,.1,.022,5212746,-.06,.12,.06,.2,0,-.2),e}function u_(e){let t=new el,n=Ug(e,.76);q(t,.17,.12,.17,e,0,.065,0),q(t,.17,.12,.17,n,0,.185,0),q(t,.17,.12,.17,e,0,.305,0),q(t,.21,.04,.21,n,0,.385,0);for(let e of[-.045,.045])q(t,.022,.34,.022,12884572,e,.19,-.098);for(let e of[.09,.17,.25,.33])q(t,.115,.022,.022,12884572,0,e,-.102);return t}function d_(e){let t=new el;return q(t,.22,.22,.13,e,0,.22,0),q(t,.1,.09,.15,Ug(e,1.2),-.16,.29,0),q(t,.1,.09,.15,Ug(e,1.2),.16,.29,0),q(t,.085,.12,.115,Ug(e,.82),-.06,.07,0),q(t,.085,.12,.115,Ug(e,.82),.06,.07,0),q(t,.035,.2,.02,Ug(e,1.3),0,.23,.075),t}function f_(e){let t=new el;return q(t,.18,.18,.18,e,0,.11,0),q(t,.06,.06,.015,Ug(e,1.35),-.04,.16,.095),q(t,.035,.06,.035,3488322,0,.23,0),t}function p_(t,n){let r=new el,i=N[t],a=Kg(t,n),o=Ne(t,n);return o===null?t===`knockback_stick`?Jg(a):i.tool===`axe`?Yg(a):i.tool===`pickaxe`?Xg(a):i.tool===`shears`?Zg(a):i.ranged?Qg(a,t===`punch_bow`?16754342:t===`power_bow`?16769162:15592941):t===`arrows`?$g(n):t===`apple`?e_(a):i.use===`speed`||i.use===`jump`||i.use===`invisibility`?t_(a):t===`fireball`?n_():t===`tnt`?r_():t===`ender_pearl`?i_(a):t===`water_bucket`?a_():t===`bridge_egg`?o_(n):t===`magic_milk`?s_(a):t===`bed_bug`?c_(a):t===`iron_golem`?l_():t===`pop_up_tower`?u_(e[n].color):i.armor?d_(a):i.damage?qg(a):f_(a):(r.add(Gg(o)),r)}var m_=new Map,h_=e=>`#${(e&16777215).toString(16).padStart(6,`0`)}`,g_=e=>parseInt(e.slice(1),16);function __(e,t){let n=Math.min(255,Math.max(0,Math.round((e>>16&255)*t))),r=Math.min(255,Math.max(0,Math.round((e>>8&255)*t))),i=Math.min(255,Math.max(0,Math.round((e&255)*t)));return n<<16|r<<8|i}var v_=`#1b1f27`,y_=`#7a5230`,b_=`#4a3019`,x_=`#aeb8c4`,S_=class{rects=[];rect(e,t,n,r,i){n<=0||r<=0||this.rects.push(`<rect x="${e}" y="${t}" width="${n}" height="${r}" fill="${i}"/>`)}dot(e,t,n){this.rect(e,t,1,1,n)}url(){let e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${this.rects.join(``)}</svg>`;return`data:image/svg+xml,${encodeURIComponent(e)}`}};function C_(e){let t=new S_;for(let n=0;n<16;n++)for(let r=0;r<16;r++){let[i,a,o]=Fg(e,r,n);t.rect(r,n,1,1,`rgb(${i},${a},${o})`)}return t.url()}function w_(e){let t=new S_,n=h_(__(e,1.42)),r=h_(e),i=h_(__(e,.7));for(let e=0;e<9;e++)t.rect(10-e,1+e,4,4,v_);for(let e=0;e<8;e++)t.rect(11-e,1+e,3,3,r),t.rect(13-e,2+e,1,2,i),e<7&&t.dot(11-e,1+e,n);return t.rect(2,9,7,4,v_),t.rect(3,10,5,1,`#f0c419`),t.rect(3,11,5,1,`#b98d18`),t.rect(0,12,5,4,v_),t.rect(1,12,2,3,y_),t.rect(1,13,2,1,b_),t.rect(2,14,2,2,`#c9a23a`),t.url()}function T_(e){let t=new S_,n=h_(e),r=h_(__(e,1.38)),i=h_(__(e,.68));return t.rect(5,2,4,13,v_),t.rect(6,3,2,11,y_),t.rect(6,8,2,2,b_),t.rect(6,14,2,1,`#c9a23a`),t.rect(5,1,11,8,v_),t.rect(8,2,5,6,n),t.rect(11,2,3,2,r),t.rect(11,5,3,3,i),t.rect(13,2,2,6,r),t.rect(14,3,1,4,`#f4f8ff`),t.rect(5,3,3,4,i),t.rect(7,3,2,4,`#5b3d22`),t.url()}function E_(e){let t=new S_,n=h_(e),r=h_(__(e,1.4)),i=h_(__(e,.68));for(let e=0;e<10;e++)t.rect(3+e,12-e,3,3,v_);for(let e=0;e<9;e++)t.rect(4+e,12-e,2,2,y_),(e===2||e===5)&&t.dot(4+e,12-e,b_);return t.rect(2,2,12,3,v_),t.rect(0,4,4,6,v_),t.rect(12,4,4,6,v_),t.rect(3,3,10,2,n),t.rect(1,5,3,4,n),t.rect(12,5,3,4,n),t.rect(4,3,7,1,r),t.rect(1,6,2,3,r),t.rect(13,6,2,3,i),t.rect(6,5,4,3,`#5b3d22`),t.rect(7,5,2,2,`#8a5a36`),t.url()}function D_(){let e=new S_;for(let t=0;t<9;t++)e.rect(1+t,10-t,3,3,v_),e.rect(10-t,10-t,3,3,v_);for(let t=0;t<8;t++)e.rect(2+t,10-t,2,2,t>5?`#eef4fa`:`#c9d2da`),e.rect(10-t,10-t,2,2,t>5?`#dfe7ef`:`#9da8b4`);return e.rect(7,6,3,3,`#2b3340`),e.rect(7,7,2,1,`#7a8796`),e.rect(1,11,5,5,v_),e.rect(11,11,5,5,v_),e.rect(2,12,3,1,`#c4483b`),e.rect(11,12,3,1,`#9c3a2f`),e.rect(2,12,2,3,`#c4483b`),e.rect(12,12,2,3,`#9c3a2f`),e.rect(4,14,2,1,`#8f2f26`),e.rect(11,14,2,1,`#70261f`),e.url()}function O_(e){let t=new S_,n=h_(e),r=h_(__(e,1.32)),i=[[11,1],[9,2],[7,3],[6,4],[5,6],[4,8],[5,10],[6,12],[7,13],[9,14],[11,15]];for(let[e,n]of i)t.rect(e-1,n-1,4,4,v_);for(let[e,r]of i)t.rect(e,r-1,2,3,n);for(let[e,n]of i)t.dot(e,n,r);return t.rect(11,2,1,12,`#e8edf3`),t.rect(3,7,3,4,`#5b3d22`),t.rect(3,7,3,1,r),t.url()}function k_(t){let n=new S_;for(let e=0;e<9;e++)n.rect(3+e,11-e,2,2,v_),n.dot(4+e,11-e,`#b8894f`);return n.rect(10,1,5,5,v_),n.rect(11,2,3,3,`#c6ccd2`),n.rect(2,10,4,4,v_),n.rect(3,11,2,2,`#f2f2f2`),n.dot(6,11,h_(e[t].color)),n.url()}function A_(e){let t=new S_,n=h_(e),r=h_(__(e,1.3)),i=h_(__(e,.7));return t.rect(4,2,8,12,v_),t.rect(1,3,4,5,v_),t.rect(11,3,4,5,v_),t.rect(4,4,8,9,n),t.rect(2,4,3,3,r),t.rect(11,4,3,3,r),t.rect(2,6,3,1,i),t.rect(11,6,3,1,i),t.rect(6,2,4,2,`#111a2a`),t.rect(5,4,6,2,i),t.rect(7,6,2,6,r),t.rect(4,11,8,2,i),t.rect(5,12,2,2,h_(__(e,.55))),t.rect(9,12,2,2,h_(__(e,.55))),t.dot(3,5,`#ffffff`),t.dot(12,5,`#ffffff`),t.url()}function j_(e){let t=new S_,n=h_(e),r=h_(__(e,1.45)),i=h_(__(e,.66));t.rect(5,0,6,2,v_),t.rect(6,0,4,1,`#b8894f`),t.rect(6,1,4,1,`#7a5230`),t.rect(5,2,6,4,v_),t.rect(6,2,4,4,`#cfeaf7`),t.rect(7,3,1,3,`#9fc4d6`);for(let e=6;e<=14;e++){let n=e===6?3:e===7?2:e>=12?e===14?4:2:1;t.rect(1+n,e,14-n*2,1,v_)}return t.rect(4,8,8,5,n),t.rect(3,9,10,3,n),t.rect(4,13,8,1,i),t.rect(5,9,3,1,r),t.rect(5,10,1,2,r),t.rect(10,11,2,2,r),t.dot(7,11,`#ffffff`),t.dot(11,8,`#ffffff`),t.url()}function M_(e){let t=new S_,n=h_(e),r=h_(__(e,1.35));return t.rect(4,4,8,10,v_),t.rect(3,6,10,6,v_),t.rect(5,5,6,8,n),t.rect(4,7,8,4,n),t.rect(5,6,2,3,r),t.rect(7,2,2,3,`#5b3d22`),t.rect(9,2,4,2,`#4f9a3a`),t.rect(8,2,1,1,`#7ac65a`),t.url()}function N_(){let e=new S_;return e.rect(4,0,8,1,`#2b3340`),e.rect(3,1,1,4,`#2b3340`),e.rect(12,1,1,4,`#2b3340`),e.rect(5,0,6,1,`#d7dee7`),e.rect(2,4,12,2,`#2b3340`),e.rect(3,4,2,2,`#3a82f0`),e.rect(5,4,6,2,`#4b93f9`),e.rect(11,4,2,2,`#3a82f0`),e.rect(4,5,8,1,`#9fd0ff`),e.rect(6,4,2,1,`#e8f6ff`),e.rect(3,6,10,8,`#2b3340`),e.rect(4,6,8,7,x_),e.rect(4,6,8,1,`#eef3f8`),e.rect(4,7,1,6,`#d8e0e8`),e.rect(11,7,1,6,`#7b8794`),e.rect(6,9,1,3,`#5f6a78`),e.rect(9,9,1,3,`#8e99a6`),e.rect(4,12,8,1,`#85909c`),e.rect(5,13,6,1,`#2b3340`),e.rect(4,8,2,2,`#ffffff`),e.dot(12,6,`#d8e0e8`),e.url()}function P_(){let e=new S_;return e.rect(5,5,6,8,v_),e.rect(4,6,8,6,v_),e.rect(3,8,10,3,v_),e.rect(5,6,6,6,`#ff8a2b`),e.rect(4,7,8,4,`#ff8a2b`),e.rect(6,7,4,4,`#ffd23a`),e.rect(7,8,2,2,`#fff6c2`),e.rect(4,9,2,1,`#ffb31f`),e.rect(10,9,2,1,`#ff5a1a`),e.rect(9,2,3,3,`#ffb31f`),e.rect(11,3,3,2,`#ff5a1a`),e.rect(7,1,2,3,`#ffd23a`),e.rect(5,3,2,2,`#ff8a2b`),e.rect(2,5,2,2,`#ff5a1a`),e.url()}function F_(){let e=new S_;return e.rect(2,4,12,11,v_),e.rect(3,5,10,9,`#d0382a`),e.rect(3,8,10,3,`#f2efe8`),e.rect(4,8,3,1,`#1b1f27`),e.dot(5,9,`#1b1f27`),e.dot(5,10,`#1b1f27`),e.rect(8,8,1,3,`#1b1f27`),e.rect(10,8,1,3,`#1b1f27`),e.dot(9,9,`#1b1f27`),e.rect(12,8,2,1,`#1b1f27`),e.dot(12,9,`#1b1f27`),e.dot(12,10,`#1b1f27`),e.rect(7,2,1,3,`#4a4640`),e.rect(8,1,3,2,`#ffd23a`),e.rect(3,5,10,1,`#e66a4e`),e.url()}function I_(){let e=new S_;return e.rect(4,3,8,10,`#0d242a`),e.rect(3,5,10,6,`#0d242a`),e.rect(5,4,6,8,`#1f575e`),e.rect(4,6,8,4,`#1f575e`),e.rect(5,6,3,1,`#3d8f8c`),e.rect(9,9,2,2,`#3d8f8c`),e.rect(7,6,3,4,`#7fd6cc`),e.rect(8,7,1,2,`#d9fff8`),e.rect(4,5,1,2,`#5fb3ae`),e.rect(11,10,1,2,`#123a40`),e.dot(6,4,`#8fe2da`),e.dot(11,6,`#eafffb`),e.url()}function L_(t){let n=new S_;return n.rect(5,2,6,12,`#3b3428`),n.rect(3,5,10,7,`#3b3428`),n.rect(6,3,4,10,`#f2ecdb`),n.rect(4,6,8,5,`#f2ecdb`),n.rect(4,8,8,2,h_(e[t].color)),n.rect(5,4,2,2,`#ffffff`),n.dot(9,6,`#d8ccb0`),n.dot(6,11,`#d8ccb0`),n.url()}function R_(){let e=new S_;return e.rect(5,1,6,2,v_),e.rect(6,1,4,1,`#6c9bd9`),e.rect(6,3,4,3,`#e6edf5`),e.rect(4,6,8,8,v_),e.rect(5,6,6,7,`#f7fbff`),e.rect(4,8,8,3,`#8fc1ff`),e.rect(6,8,4,1,`#cfeaf7`),e.rect(5,11,2,2,`#ffffff`),e.url()}function z_(){let e=new S_;return e.rect(4,5,8,7,`#2a1638`),e.rect(5,4,6,8,`#7a4fa0`),e.rect(6,5,2,2,`#b083d6`),e.rect(6,11,4,3,`#4d2f66`),e.dot(6,12,`#ffe36e`),e.dot(9,12,`#ffe36e`),e.rect(3,4,1,3,`#4d2f66`),e.rect(12,4,1,3,`#4d2f66`),e.dot(2,7,`#4d2f66`),e.dot(13,7,`#4d2f66`),e.dot(2,10,`#4d2f66`),e.dot(13,10,`#4d2f66`),e.url()}function B_(){let e=new S_;return e.rect(4,3,8,11,`#2b3036`),e.rect(5,4,6,9,`#c6cdd2`),e.rect(2,5,2,7,`#9aa3aa`),e.rect(12,5,2,7,`#9aa3aa`),e.rect(5,14,2,1,`#7f888f`),e.rect(9,14,2,1,`#7f888f`),e.rect(5,5,6,3,`#dfe5e8`),e.dot(6,6,`#c8372f`),e.dot(9,6,`#c8372f`),e.rect(10,9,1,4,`#4f8a4a`),e.rect(5,10,1,3,`#4f8a4a`),e.url()}function V_(t){let n=new S_,r=h_(e[t].color),i=h_(__(e[t].color,.7));return n.rect(3,11,10,3,v_),n.rect(4,11,8,2,r),n.rect(4,7,8,4,v_),n.rect(5,8,6,2,i),n.rect(5,4,6,3,v_),n.rect(6,5,4,1,r),n.rect(3,2,10,2,v_),n.rect(4,2,8,1,i),n.rect(7,4,2,9,`#c49a5c`),n.dot(7,6,`#5b3d22`),n.dot(8,8,`#5b3d22`),n.dot(7,10,`#5b3d22`),n.url()}function H_(){let e=new S_;return e.rect(5,4,3,11,v_),e.rect(6,5,1,9,y_),e.rect(4,1,8,5,v_),e.rect(5,2,6,3,`#c9d2da`),e.rect(6,2,3,1,`#f1f5f8`),e.rect(5,8,3,1,`#353a42`),e.url()}function U_(e,t=0){let n=`${e}:${t}`,r=m_.get(n);if(r)return r;let i=Ne(e,t),a;if(i!==null)a=C_(i);else{let n=g_(N[e].color);a=e===`knockback_stick`?H_():e===`water_bucket`?N_():e===`tnt`?F_():e===`fireball`?P_():e===`ender_pearl`?I_():e===`bridge_egg`?L_(t):e===`magic_milk`?R_():e===`bed_bug`?z_():e===`iron_golem`?B_():e===`pop_up_tower`?V_(t):e===`apple`?M_(n):e===`arrows`?k_(t):e===`shears`?D_():e.endsWith(`_axe`)?T_(n):e.endsWith(`_pickaxe`)?E_(n):e.endsWith(`_bow`)?O_(n):e.endsWith(`_potion`)?j_(n):e.endsWith(`_armor`)?A_(n):w_(n)}return m_.set(n,a),a}var W_=`
  <h2>How to play</h2>
  <p>Protect your bed, break theirs. While your bed stands you come back 3 seconds after dying.
  Without it you are out. The last team standing wins.</p>
  <table>
    <tr><td>W A S D <small>(default)</small></td><td>move. Change the movement keys, mouse sensitivity, field of view, invert Y, volume and sky theme in <b>Options</b> on the main menu</td></tr>
    <tr><td>Space <small>(default)</small></td><td>jump (sprint and jump to go further)</td></tr>
    <tr><td>Shift <small>(default)</small></td><td>sneak: slow, and you cannot fall off edges</td></tr>
    <tr><td>Ctrl or R <small>(default)</small></td><td>sprint: a sprinting hit knocks further</td></tr>
    <tr><td>Mouse</td><td>move the mouse to look around; if the browser will not capture it, hold a button and drag on the game instead</td></tr>
    <tr><td>Left click</td><td>hit (a hit while falling is critical), or hold to break a placed block or an enemy bed</td></tr>
    <tr><td>Right click</td><td>open your own purple shop block under the <b>SHOP</b> sign, place a block, or use an item</td></tr>
    <tr><td>1 to 9, wheel</td><td>choose a hotbar slot</td></tr>
    <tr><td>E</td><td>open your inventory: your hotbar and your 9-slot backpack. Click an item, then click another slot to move or swap it. Chests are not opened from here: right-click your base's team chest or ender chest block while standing near it to open that chest</td></tr>
    <tr><td>Shop</td><td>look at the purple block under the <b>SHOP</b> sign at your base and right-click it. Quick buy 1-6, click any item, Tab or ←/→ for the team upgrades, × to close</td></tr>
    <tr><td>Tab</td><td>hold to see every team and player; in the shop, switch tabs</td></tr>
    <tr><td>H</td><td>show or hide this help</td></tr>
    <tr><td>F</td><td>full screen</td></tr>
    <tr><td>V</td><td>switch between third person (default) and first person</td></tr>
    <tr><td>X</td><td>after you are out: leave or re-enter the free spectator camera</td></tr>
    <tr><td>Esc or P</td><td>pause; the pause menu also has the view choice</td></tr>
    <tr><td>Custom rules</td><td>in the main menu, set the match clock (before sudden death), starting iron and gold, generator speed, block bundles, one-hit beds, TNT on or off, fireball power and starting wool. Generators get faster a third and two thirds of the way through the clock, so a shorter match speeds up sooner. Starting wool and resources come once, on the first spawn. Everyone in a room sees the host's rules in the lobby</td></tr>
    <tr><td>Lobby</td><td>the host can set a room password, rename teams, change rules and kick guests. Guests pick a team, press <b>Ready</b> and vote for the next map. The host can start with any number of ready players</td></tr>
    <tr><td>Bots</td><td><b>Easy</b> bots walk and trade hits: they do not sprint, circle you, save themselves from falls with blocks or water, or rush with TNT. <b>Normal</b> and <b>Hard</b> bots do those tricks, and Hard bots do them faster. No bot god-bridges: every bot stops at the edge and places one block at a time. Easy bots pause about a second per block, Normal about 0.7 seconds and Hard about 0.4 seconds. Defenders on every level build a box around their bed, buy stronger blocks, repair holes after a short wait, buy traps and water, and on higher levels use pop-up towers and sponge</td></tr>
    <tr><td>Rematch</td><td>the end screen has a <b>Rematch</b> button. In a room the host starts the rematch for everyone; a guest can press Rematch to ask the host</td></tr>
    <tr><td>Resources</td><td>iron and gold have no cap. Diamonds and emeralds cap at 99</td></tr>
  </table>`,G_=[`Blocks`,`Melee`,`Armor`,`Tools`,`Ranged`,`Items`];function K_(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}function q_(e,t){return`<span class="price"><i class="res ${t}"></i>${e}</span>`}function J_(e,t){let n=N[e].name;return t>1?`${n} x${t}`:n}var Y_=`
  <div class="roomcode panel"></div><div class="hurt"></div>
  <div class="crosshair"></div><div class="progress"></div><div class="lookhint panel">Click the game to look around · if the mouse stays free, <b>hold a button and drag</b></div>
  <div class="title"><b></b><span></span></div><div class="banner"></div>
  <div class="clock panel" title="Time left"></div><div class="gen panel" title="Time until the gem generators get faster: tiers climb a third and two thirds of the way through the match clock"></div><div class="teams panel"></div><div class="log"></div>
  <div class="tablist panel" hidden></div>
  <div class="bottom"><div class="stats"><div class="streak panel"></div><div class="health panel"></div><div class="iron panel"></div></div><div class="hotbar"></div></div>
  <div class="shop panel">${`
  <div class="shop-top">
    <div class="shop-head"><h3>Shop</h3><div class="wallet"></div><button type="button" class="close" data-close="1" title="Close">×</button></div>
    <div class="shop-tabs" role="tablist" aria-label="Shop tabs">
      <button type="button" data-tab="items" class="tab on" role="tab" aria-selected="true" tabindex="0">Items</button>
      <button type="button" data-tab="upgrades" class="tab" role="tab" aria-selected="false" tabindex="-1">Team upgrades <small>◆</small></button>
    </div>
  </div>
  <div class="shop-items" role="tabpanel">${(()=>{let e=(e,t)=>{let n=F[e];return`<button class="offer" data-offer="${e}" title="${J_(n.item,n.count)} for ${n.price} ${n.currency}">
      ${t===void 0?``:`<b class="key">${t}</b>`}
      <span class="swatch" data-item="${n.item}" style="background-image:url('${U_(n.item,0)}')"></span>
      <span class="name">${J_(n.item,n.count)}</span>
      <span class="price-slot" data-price="${e}"></span>
    </button>`};return`<h4>Quick buy</h4><div class="offers quick">${I.map((t,n)=>e(L(t),n+1)).join(``)}</div>${G_.map(t=>`<h4>${t}</h4><div class="offers">${F.map((e,t)=>({o:e,i:t})).filter(({o:e})=>e.category===t).map(({i:t})=>e(t)).join(``)}</div>`).join(``)}`})()}</div>
  <div class="shop-upgrades" role="tabpanel" hidden>${`<h4>Team upgrades</h4>${$e.map(e=>`<div class="up-row" data-upgrade-row="${e.id}">
    <div class="up-text"><b>${e.name}</b><span class="up-status"></span><small>${e.description}</small></div>
    <span class="price-slot up-price" data-upgrade-price="${e.id}"></span>
    <button class="buy-up" data-upgrade="${e.id}">Buy</button>
  </div>`).join(``)}<h4>Traps <span class="muted">(3 slots)</span></h4>${tt.map(e=>`<div class="up-row trap" data-trap-row="${e.id}">
    <div class="up-text"><b>${e.name}</b><span class="up-status"></span><small>${e.description}</small></div>
    <span class="price-slot up-price" data-trap-price="${e.id}"></span>
    <button class="buy-up" data-trap="${e.id}">Buy</button>
  </div>`).join(``)}
    <p>Diamonds buy these for your whole team. Sharpness, Protection, Haste, Forge and Heal Pool stay all match.
    Traps fire when an enemy reaches your island.</p>`}</div>
  <p class="shop-hint">1-6 quick buy · click to buy · Tab or ←/→ switch tab · × close<br>2 teams pay Solo/Doubles prices; 3 or 4 teams pay the 3s/4s prices.</p>`}</div>
  <div class="inventory panel">
    <div class="inv-head"><h3>Inventory</h3><button type="button" class="close" data-inv-close="1" title="Close">×</button></div>
    <div class="inv-body"></div>
    <p class="inv-hint">Click an item, then click another slot to move or swap it. E or × closes. Chests open only when you right-click the chest block at your base.</p>
  </div>
  <div class="help panel">${W_}</div>`,X_={info:``,kill:`kill`,bed:`bed`,win:`win`,error:`error`},Z_=8,Q_=6,$_=1e4,ev=class{shopOpen=!1;inventoryOpen=!1;inventoryChest=null;root;ui;itemsTab;upgradesTab;itemsPane;upgradesPane;wallet;offerPrice=new Map;offerButtons=new Map;upgradeRows=new Map;trapRows=new Map;chatRows=[];chatTimers=[];chatAt=0;hotbarKey=``;lookHintShown=!1;titleTimer=0;markerTimer=0;shopKey=``;teamsKey=``;clockKey=``;genKey=``;tabKey=``;tabClock=null;tabShown=!1;iconTeam=-1;shopTab=`items`;invBody;invKey=``;invPick=null;onBuy;onUpgrade;onMove;constructor(e,t,n,r=()=>{},i=()=>{},a=()=>{}){this.onBuy=t,this.onUpgrade=n,this.onMove=i,this.root=document.createElement(`div`),this.root.className=`hud`,this.root.innerHTML=Y_,e.appendChild(this.root);let o=e=>this.root.querySelector(`.${e}`);this.ui={health:o(`health`),iron:o(`iron`),streak:o(`streak`),hotbar:o(`hotbar`),clock:o(`clock`),gen:o(`gen`),teams:o(`teams`),tablist:o(`tablist`),banner:o(`banner`),log:o(`log`),progress:o(`progress`),shop:o(`shop`),inventory:o(`inventory`),help:o(`help`),crosshair:o(`crosshair`),hurt:o(`hurt`),title:o(`title`),roomcode:o(`roomcode`),lookhint:o(`lookhint`)};for(let e=0;e<Z_;e++){let e=document.createElement(`div`);e.className=`line`,e.hidden=!0;for(let t=0;t<Q_;t++){let t=document.createElement(`span`);t.hidden=!0,e.appendChild(t)}this.ui.log.appendChild(e),this.chatRows.push(e),this.chatTimers.push(0)}this.itemsTab=this.ui.shop.querySelector(`[data-tab="items"]`),this.upgradesTab=this.ui.shop.querySelector(`[data-tab="upgrades"]`),this.itemsPane=this.ui.shop.querySelector(`.shop-items`),this.upgradesPane=this.ui.shop.querySelector(`.shop-upgrades`),this.wallet=this.ui.shop.querySelector(`.wallet`);for(let e of this.ui.shop.querySelectorAll(`[data-price]`)){let t=Number(e.dataset.price);this.offerPrice.set(t,[...this.offerPrice.get(t)??[],e])}for(let e of this.ui.shop.querySelectorAll(`[data-offer]`)){let t=Number(e.dataset.offer);this.offerButtons.set(t,[...this.offerButtons.get(t)??[],e])}for(let e of $e){let t=this.ui.shop.querySelector(`[data-upgrade-row="${e.id}"]`);this.upgradeRows.set(e.id,{status:t.querySelector(`.up-status`),price:t.querySelector(`.up-price`),button:t.querySelector(`button`)})}for(let e of tt){let t=this.ui.shop.querySelector(`[data-trap-row="${e.id}"]`);this.trapRows.set(e.id,{status:t.querySelector(`.up-status`),price:t.querySelector(`.up-price`),button:t.querySelector(`button`)})}this.setTab(`items`),this.ui.shop.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`[data-close]`)){this.toggleShop(!1),r();return}let n=t.closest(`[data-tab]`);if(n){this.setTab(n.dataset.tab);return}let i=t.closest(`[data-upgrade]`);if(i){this.onUpgrade(i.dataset.upgrade);return}let a=t.closest(`[data-trap]`);if(a){this.onUpgrade(a.dataset.trap);return}let o=t.closest(`[data-offer]`);o&&this.onBuy(Number(o.dataset.offer))}),this.invBody=this.ui.inventory.querySelector(`.inv-body`),this.ui.inventory.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`[data-inv-close]`)){this.toggleInventory(!1),a();return}let n=t.closest(`[data-slot-where]`);if(!n)return;let r=n.dataset.slotWhere,i=Number(n.dataset.slotIndex),o={where:r,index:i};if(!this.invPick){n.classList.contains(`empty`)||(this.invPick=o,this.invKey=``);return}if(this.invPick.where===r&&this.invPick.index===i){this.invPick=null,this.invKey=``;return}let s=this.invPick;this.invPick=null,this.invKey=``,this.onMove(s,o)})}set visible(e){this.root.style.display=e?``:`none`}toggleShop(e=!this.shopOpen){this.shopOpen=e,this.ui.shop.style.display=e?`block`:`none`,this.root.classList.toggle(`shop-open`,e),e&&(this.shopKey=``)}toggleInventory(e=!this.inventoryOpen,t=null){this.inventoryOpen=e,this.inventoryChest=e?t:null,this.ui.inventory.style.display=e?`block`:`none`,this.root.classList.toggle(`inventory-open`,e),this.invPick=null,this.invKey=``}quickOffer(e){return this.shopTab===`items`&&e>=0&&e<I.length?L(I[e]):-1}setTab(e){this.shopTab=e;let t=e===`items`;this.itemsTab.classList.toggle(`on`,t),this.upgradesTab.classList.toggle(`on`,!t),this.itemsTab.setAttribute(`aria-selected`,String(t)),this.upgradesTab.setAttribute(`aria-selected`,String(!t)),this.itemsTab.tabIndex=t?0:-1,this.upgradesTab.tabIndex=t?-1:0,this.itemsPane.hidden=!t,this.upgradesPane.hidden=t,this.shopKey=``}cycleTab(e){let t=[`items`,`upgrades`],n=t.indexOf(this.shopTab);this.setTab(t[(n+(e<0?-1:1)+t.length)%t.length]),(this.shopTab===`items`?this.itemsTab:this.upgradesTab).focus()}setCode(e){this.ui.roomcode.textContent=e?`Room ${e}`:``,this.ui.roomcode.style.display=e?`block`:`none`}setHelp(e){this.ui.help.style.display=e?`block`:`none`}get helpVisible(){return this.ui.help.style.display===`block`}setLookHint(e){e!==this.lookHintShown&&(this.lookHintShown=e,this.ui.lookhint.style.display=e?`block`:`none`)}message(t,n=`info`,r){let i=this.chatRows[this.chatAt],a=this.chatAt;window.clearTimeout(this.chatTimers[a]),i.className=`line ${X_[n]}`,i.hidden=!1;let o=i.children,s=r?.length??0,c=Math.min(s,Q_);for(let n=0;n<Q_;n++){let i=o[n],a=r?.[n];n>=c?(i.hidden=!0,i.textContent=``):(i.hidden=!1,i.textContent=s>Q_&&n===5?r.slice(n).map(e=>e.text).join(``):a?a.text:t,i.style.color=a?.team===void 0?``:e[a.team]?.css??``,i.className=a?.strong?`strong`:``)}if(c===0){let e=o[0];e.hidden=!1,e.textContent=t,e.style.color=``,e.className=``}this.ui.log.appendChild(i),this.chatTimers[a]=window.setTimeout(()=>{i.hidden=!0;for(let e of i.children)e.textContent=``},$_),this.chatAt=(a+1)%Z_}clearLog(){for(let e=0;e<this.chatRows.length;e++){window.clearTimeout(this.chatTimers[e]),this.chatRows[e].hidden=!0;for(let t of this.chatRows[e].children)t.textContent=``}this.chatAt=0}title(e,t=``,n=2e3){this.ui.title.querySelector(`b`).textContent=e,this.ui.title.querySelector(`span`).textContent=t,this.ui.title.classList.add(`show`),clearTimeout(this.titleTimer),this.titleTimer=window.setTimeout(()=>this.ui.title.classList.remove(`show`),n)}hitMarker(e){this.ui.crosshair.classList.remove(`hit`,`crit`),this.ui.crosshair.offsetWidth,this.ui.crosshair.classList.add(`hit`),e&&this.ui.crosshair.classList.add(`crit`),clearTimeout(this.markerTimer),this.markerTimer=window.setTimeout(()=>this.ui.crosshair.classList.remove(`hit`,`crit`),180)}hurt(){this.ui.hurt.classList.remove(`flash`),this.ui.hurt.offsetWidth,this.ui.hurt.classList.add(`flash`)}update(t,n,r,i=!1,a=!1){let o=Math.max(0,Math.ceil(n.health));this.ui.streak.textContent=n.streak>0?`Streak ${n.streak}`:``,this.ui.streak.style.display=n.streak>0?`block`:`none`,this.ui.health.innerHTML=`<span class="bar"><span style="width:${o/20*100}%"></span></span> ${o}`,this.ui.health.classList.toggle(`low`,o<=5);let s=`${n.diamonds>0?` <span class="diamond">${n.diamonds} diamond${n.diamonds===1?``:`s`}</span>`:``}${n.emeralds>0?` <span class="emerald">${n.emeralds} emerald${n.emeralds===1?``:`s`}</span>`:``}`;if(this.ui.iron.innerHTML=`<span class="iron">${n.iron} iron</span> <span class="gold">${n.gold} gold</span>${s}${n.armor>0?` <span class="armor">armor</span>`:``}`,this.ui.progress.style.width=r>0?`${r*60}px`:`0`,this.iconTeam!==n.team){this.iconTeam=n.team;for(let e of this.ui.shop.querySelectorAll(`.swatch[data-item]`))e.style.backgroundImage=`url('${U_(e.dataset.item,n.team)}')`;this.hotbarKey=``}let c=`${n.selected}|${n.team}|${n.inv.map(e=>e?`${e.item}${e.count}`:``).join(`,`)}`;c!==this.hotbarKey&&(this.hotbarKey=c,this.ui.hotbar.innerHTML=n.inv.map((e,t)=>{let r=e?N[e.item]:null,i=e?`<i style="background-image:url('${U_(e.item,n.team)}')"></i>`:``,a=e&&e.count>1?`<b>${e.count}</b>`:``;return`<div class="slot${t===n.selected?` selected`:``}" title="${r?.name??``}">${i}${a}</div>`}).join(``));let l=t.timeLeft,u=t.suddenDeath?`SUDDEN DEATH`:K_(l);u!==this.clockKey&&(this.clockKey=u,this.ui.clock.textContent=u,this.ui.clock.classList.toggle(`sudden`,t.suddenDeath),this.ui.clock.title=t.suddenDeath?`All beds are gone`:`Time until sudden death`);let d=t.generatorTier(),f=t.nextGeneratorTierIn,p=f===null?`Gens T${d+1} · max`:`Gens T${d+1} · T${d+2} in ${K_(f)}`;p!==this.genKey&&(this.genKey=p,this.ui.gen.textContent=p);let m=t.beds.map(()=>0),h=t.beds.map(()=>0);for(let e of t.players.values())m[e.team]++,e.eliminated||h[e.team]++;let g=`${n.team}|${t.teamNames.join(`,`)}|${t.beds.map(e=>+!!e).join(``)}|${m.join(`,`)}|${h.join(`,`)}`;g!==this.teamsKey&&(this.teamsKey=g,this.ui.teams.innerHTML=t.beds.map((r,i)=>{let a=m[i]===0?`empty`:h[i]===0?`out`:r?`bed, ${h[i]}`:`no bed, ${h[i]}`,o=i===n.team?` (you)`:``;return`<div class="team${m[i]&&!h[i]?` out`:``}"><i style="background:${e[i].css}"></i>${t.teamName(i)}${o}<span>${a}</span></div>`}).join(``));let _=``;n.eliminated?_=i?`Spectating · WASD fly · Space/Shift up/down · Ctrl faster · X leave`:`You are out · X to spectate`:n.respawnAt!==null&&(_=`Respawning in ${Math.ceil((n.respawnAt-t.tickCount)/20)}`),this.ui.banner.classList.toggle(`spectate`,i&&n.eliminated),this.root.classList.toggle(`spectating`,i&&n.eliminated),this.ui.banner.textContent=_,a!==this.tabShown&&(this.tabShown=a,this.ui.tablist.hidden=!a,a&&(this.tabKey=``)),a&&this.updateTabList(t,n),this.shopOpen&&this.updateShop(t,n),this.inventoryOpen&&this.updateInventory(t,n)}updateInventory(e,t){let n=e.teamChests[t.team]??[],r=e=>e.map(e=>e?`${e.item}:${e.count}`:`-`).join(`,`),i=this.inventoryChest,a=`${t.team}|${t.selected}|${r(t.inv)}|${r(t.bag)}|${i??``}|${i===`team`?r(n):``}|${i===`ender`?r(t.ender):``}|${this.invPick?`${this.invPick.where}:${this.invPick.index}`:``}`;if(a===this.invKey)return;this.invKey=a;let o=(e,n,r=-1)=>`<div class="inv-slots">${Array.from({length:n.length},(i,a)=>{let o=n[a]??null,s=this.invPick?.where===e&&this.invPick.index===a,c=[`inv-slot`];o||c.push(`empty`),s&&c.push(`picked`),a===r&&c.push(`active`);let l=o?`<i style="background-image:url('${U_(o.item,t.team)}')"></i>`:``,u=o&&o.count>1?`<b>${o.count}</b>`:``,d=o?`${N[o.item].name} x${o.count}`:`Empty slot`;return`<button type="button" class="${c.join(` `)}" data-slot-where="${e}" data-slot-index="${a}" title="${d}">${l}${u}</button>`}).join(``)}</div>`,s=i===`team`?`<h4>Team chest <span class="muted">(shared · ${n.length} slots)</span></h4>${o(`team`,n)}`:i===`ender`?`<h4>Ender chest <span class="muted">(yours)</span></h4>${o(`ender`,t.ender)}`:``;this.invBody.innerHTML=`
      <h4>Hotbar</h4>${o(`hotbar`,t.inv,t.selected)}
      <h4>Backpack</h4>${o(`bag`,t.bag)}
      ${s}`}updateTabList(t,n){let r=[...t.players.values()],i=t.beds.map(()=>0);for(let e of r)e.eliminated||i[e.team]++;let a=[n.id,t.teamNames.join(`,`),t.beds.map(e=>+!!e).join(``),i.join(`,`),r.map(e=>`${e.id}:${e.team}:${e.kills}:${+!!e.alive}:${+!!e.eliminated}`).join(`,`)].join(`|`),o=`${t.teamCount} teams · ${K_(t.timeLeft)} left`;if(a===this.tabKey){this.tabClock&&this.tabClock.textContent!==o&&(this.tabClock.textContent=o);return}this.tabKey=a;let s=`<div class="tablist-head"><b>Off Bedwars</b><span class="tablist-clock">${o}</span></div><div class="tablist-grid">`;for(let a=0;a<t.teamCount;a++){let o=r.filter(e=>e.team===a).sort((e,t)=>t.kills-e.kills||e.name.localeCompare(t.name)),c=o.length===0?`empty`:t.beds[a]?`bed · ${i[a]} in`:`no bed · ${i[a]} in`;s+=`<section class="tab-team${o.length===0?` empty`:``}"><h4><i style="background:${e[a].css}"></i>${t.teamName(a)}<span>${c}</span></h4>`,o.length===0&&(s+=`<div class="tab-empty">No players</div>`);for(let e of o){let t=e.eliminated?` out`:e.alive?``:` dead`;s+=`<div class="tab-player${e===n?` you`:``}${t}"><span class="name">${e.name}${e===n?` (you)`:``}</span><span class="kills">${e.kills} ${e.kills===1?`kill`:`kills`}</span></div>`}s+=`</section>`}s+=`</div><div class="tablist-hint">Hold Tab to keep this open</div>`,this.ui.tablist.innerHTML=s,this.tabClock=this.ui.tablist.querySelector(`.tablist-clock`)}updateShop(e,t){let n=e.upgrades[t.team],r=`${t.iron}|${t.gold}|${t.diamonds}|${t.emeralds}|${e.teamCount}|${n.sharpness}|${n.protection}|${n.haste}|${n.forge}|${n.healPool}|${n.traps.join(`,`)}|${e.blockMultiplier}|${e.tntEnabled}|${this.shopTab}`;if(r===this.shopKey)return;this.shopKey=r;let i=`${e.blockMultiplier>1?` · blocks ×${e.blockMultiplier}`:``}${e.tntEnabled?``:` · TNT off`}`;this.wallet.innerHTML=`<span class="mode">${e.teamCount>2?`3s/4s prices`:`Solo/Doubles prices`}${i}</span><span class="iron">${t.iron} iron</span><span class="gold">${t.gold} gold</span><span class="diamond">${t.diamonds} diamonds</span><span class="emerald">${t.emeralds} emeralds</span>`;for(let[n,r]of F.entries()){let i=Oe(r,e.teamCount),a=r.currency===`iron`?t.iron:r.currency===`gold`?t.gold:t.emeralds;for(let e of this.offerPrice.get(n)??[])e.innerHTML=q_(i,r.currency);for(let e of this.offerButtons.get(n)??[])e.classList.toggle(`cant`,a<i),e.title=`${J_(r.item,r.count)} for ${i} ${r.currency}`}for(let r of $e){let i=this.upgradeRows.get(r.id),a=it(r,ot(n,r.id),e.teamCount);i.status.textContent=st(n,r.id),i.price.innerHTML=Number.isFinite(a)?q_(a,`diamond`):`<span class="maxed">MAX</span>`,i.button.disabled=!Number.isFinite(a),i.button.classList.toggle(`cant`,Number.isFinite(a)&&t.diamonds<a)}for(let e of tt){let r=this.trapRows.get(e.id),i=n.traps.includes(e.id),a=n.traps.length>=3,o=a?1/0:at(n.traps.length);r.status.textContent=i?`Ready at your base`:a?`No free slot`:`${n.traps.length}/3 slots used`,r.price.innerHTML=Number.isFinite(o)?q_(o,`diamond`):`<span class="maxed">—</span>`,r.button.disabled=i||a,r.button.textContent=i?`Set`:`Buy`,r.button.classList.toggle(`cant`,Number.isFinite(o)&&t.diamonds<o)}}},tv=class{scene;models=new Map;constructor(e){this.scene=e}update(e){let t=new Set;for(let n of e){t.add(n.id);let e=this.models.get(n.id);e&&e.kind===n.kind||(e&&this.scene.remove(e.group),e={group:this.create(n),kind:n.kind},this.models.set(n.id,e),this.scene.add(e.group)),e.group.position.set(n.x,n.y,n.z),e.group.rotation.y=n.yaw}for(let[e,n]of this.models)t.has(e)||(this.scene.remove(n.group),this.models.delete(e))}clear(){for(let e of this.models.values())this.scene.remove(e.group);this.models.clear()}create(t){let n=new el,r=new Fu({color:e[t.team].color});if(t.kind===`bug`){let e=new W(new Dd(.42,.22,.5),new Fu({color:7161232}));e.position.y=.15;let t=new W(new Dd(.26,.2,.2),new Fu({color:4206671}));t.position.set(0,.2,-.33);let i=new W(new Dd(.44,.06,.12),r);i.position.set(0,.27,-.2),n.add(e,t,i)}else{let e=new Fu({color:12173508}),t=new W(new Dd(.85,.95,.55),e);t.position.y=1;let i=new W(new Dd(.5,.48,.5),e);i.position.y=1.75;let a=new W(new Dd(.25,1.05,.3),e);a.position.set(-.58,1,0);let o=a.clone();o.position.x=.58;let s=new W(new Dd(.88,.18,.58),r);s.position.y=.72;let c=new W(new Dd(.34,.06,.02),new Fu({color:3355443}));c.position.set(0,1.8,-.26),n.add(t,i,a,o,s,c)}return n}},nv=15262159,rv=5214095,iv=15853768,av=8015776,ov=class{scene;models=[];constructor(e){this.scene=e}update(e){for(;this.models.length<e.length;){let e=new el,t=new W(new Dd(1,1,1),new Fu({color:nv}));e.add(t),e.visible=!1,this.scene.add(e),this.models.push({group:e,body:t,kind:null})}for(let t=0;t<this.models.length;t++){let n=this.models[t],r=e[t];if(!r||r.kind===`fireball`)n.group.visible=!1;else{if(n.kind!==r.kind){n.kind=r.kind;let e=n.body.material;n.body.geometry.dispose(),r.kind===`arrow`?(n.body.geometry=new Dd(.06,.06,.55),e.color.setHex(nv)):r.kind===`pearl`?(n.body.geometry=new zd(.17,8,6),e.color.setHex(rv)):r.kind===`bridge`?(n.body.geometry=new zd(.2,8,6),e.color.setHex(iv)):(n.body.geometry=new Dd(.24,.2,.3),e.color.setHex(av))}n.group.visible=!0,n.group.position.set(r.x,r.y,r.z),r.kind===`arrow`?(n.group.rotation.y=Math.atan2(-r.vx,-r.vz),n.group.rotation.x=Math.atan2(r.vy,Math.hypot(r.vx,r.vz)||1)):n.group.rotation.set(0,0,0)}}}clear(){for(let e of this.models)e.group.visible=!1}},sv=[`forward`,`back`,`left`,`right`,`jump`,`sneak`,`sprint`],cv={forward:`Move forward`,back:`Move back`,left:`Strafe left`,right:`Strafe right`,jump:`Jump`,sneak:`Sneak`,sprint:`Sprint`},lv={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,jump:`Space`,sneak:`ShiftLeft`,sprint:`ControlLeft`},uv={forward:[`KeyW`,`ArrowUp`],back:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],jump:[`Space`],sneak:[`ShiftLeft`,`ShiftRight`],sprint:[`ControlLeft`,`KeyR`]},dv=.003,fv=5e-4,pv=.01;({...lv});function mv(e){let t={...lv};if(!e||typeof e!=`object`)return t;for(let n of sv){let r=e[n];typeof r==`string`&&r.length>0&&r.length<=32&&(t[n]=r)}return t}var hv={Space:`Space`,Enter:`Enter`,NumpadEnter:`Enter`,Escape:`Esc`,Tab:`Tab`,Backspace:`Backspace`,Delete:`Delete`,Insert:`Insert`,Home:`Home`,End:`End`,PageUp:`Page Up`,PageDown:`Page Down`,CapsLock:`Caps Lock`,ShiftLeft:`Left Shift`,ShiftRight:`Right Shift`,ControlLeft:`Left Ctrl`,ControlRight:`Right Ctrl`,AltLeft:`Left Alt`,AltRight:`Right Alt`,MetaLeft:`Left Meta`,MetaRight:`Right Meta`,ArrowUp:`Up Arrow`,ArrowDown:`Down Arrow`,ArrowLeft:`Left Arrow`,ArrowRight:`Right Arrow`,Semicolon:`;`,Equal:`=`,Comma:`,`,Minus:`-`,Period:`.`,Slash:`/`,Backquote:"`",BracketLeft:`[`,Backslash:`\\`,BracketRight:`]`,Quote:`'`,NumpadAdd:`Num +`,NumpadSubtract:`Num -`,NumpadMultiply:`Num *`,NumpadDivide:`Num /`,NumpadDecimal:`Num .`};function gv(e){return hv[e]?hv[e]:/^Key[A-Z]$/.test(e)?e.slice(3):/^Digit[0-9]$/.test(e)?e.slice(5):/^Numpad[0-9]$/.test(e)?`Num ${e.slice(6)}`:(/^F([1-9]|1[0-9]|2[0-4])$/.test(e),e)}var _v=300,vv=4,yv=120;function bv(e){let t=e;if(!t||!t.tagName)return!1;let n=t.tagName;return n===`INPUT`||n===`TEXTAREA`||n===`SELECT`||t.isContentEditable}var xv=class{yaw=0;pitch=0;buttons=new Set;locked=!1;onUnlock=null;holding=!1;request=0;canvas;held=new Set;sensitivity=dv;invertY=!1;keys={...lv};forwardAt=-1e9;autoSprint=!1;press=null;drag=null;constructor(e,t){this.canvas=e,document.addEventListener(`pointerlockchange`,()=>this.onLockChange()),document.addEventListener(`pointerlockerror`,()=>{this.locked||(this.holding=!1)}),window.addEventListener(`keydown`,e=>{if(!bv(e.target)){if((this.codes(`jump`).includes(e.code)||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat){if(this.codes(`forward`).includes(e.code)){let e=performance.now();e-this.forwardAt<_v&&(this.autoSprint=!0),this.forwardAt=e}t.onKey(e.code)}this.held.add(e.code)}}),window.addEventListener(`keyup`,e=>{this.held.delete(e.code),this.codes(`forward`).includes(e.code)&&(this.autoSprint=!1)}),window.addEventListener(`blur`,()=>{this.endPress(),this.held.clear(),this.buttons.clear(),this.autoSprint=!1}),window.addEventListener(`mousedown`,n=>{if(n.target!==e||this.press)return;if(this.locked){this.press={button:n.button,x:n.clientX,y:n.clientY,dragging:!1,acted:!0,timer:0},this.buttons.add(n.button),t.onPress(n.button);return}let r={button:n.button,x:n.clientX,y:n.clientY,dragging:!1,acted:!1,timer:0};r.timer=window.setTimeout(()=>{this.press!==r||r.dragging||(r.acted=!0,this.buttons.add(r.button),t.onPress(r.button))},yv),this.press=r,this.drag={x:n.clientX,y:n.clientY}}),window.addEventListener(`mouseup`,e=>{this.buttons.delete(e.button);let n=this.press;n&&e.button===n.button&&(!n.dragging&&!n.acted&&t.onPress(n.button),this.endPress())}),window.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`wheel`,e=>t.onWheel(Math.sign(e.deltaY))),window.addEventListener(`mousemove`,e=>{if(this.locked){this.turn(e.movementX||0,e.movementY||0);return}let t=this.press;if(!t){this.drag=null;return}if(!e.buttons){this.endPress();return}let n=this.drag;if(this.drag={x:e.clientX,y:e.clientY},!t.dragging){if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<vv)return;t.dragging=!0,clearTimeout(t.timer),this.buttons.delete(t.button)}n&&this.turn(e.clientX-n.x,e.clientY-n.y)})}setOptions(e){e.sensitivity!==void 0&&Number.isFinite(e.sensitivity)&&(this.sensitivity=Math.max(fv,Math.min(pv,e.sensitivity))),e.invertY!==void 0&&(this.invertY=!!e.invertY),e.keys&&(this.keys=mv({...this.keys,...e.keys}))}getOptions(){return{sensitivity:this.sensitivity,invertY:this.invertY,keys:{...this.keys}}}codes(e){let t=this.keys[e];return t===lv[e]?uv[e]:[t]}lock(){this.holding=!0;let e=++this.request;try{let t=this.canvas.requestPointerLock();t&&typeof t.catch==`function`&&t.catch(()=>{e===this.request&&!this.locked&&(this.holding=!1)})}catch{this.holding=!1}}unlock(){this.holding=!1,this.request++,document.pointerLockElement===this.canvas&&document.exitPointerLock()}onLockChange(){let e=this.locked;this.locked=document.pointerLockElement===this.canvas,this.locked?this.holding||document.exitPointerLock():(this.endPress(),this.drag=null,e&&this.holding&&this.onUnlock?.(),this.holding=!1)}endPress(){let e=this.press;e&&(clearTimeout(e.timer),this.buttons.delete(e.button),this.press=null,this.drag=null)}turn(e,t){let n=this.invertY?-1:1;this.yaw-=e*this.sensitivity,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch-t*this.sensitivity*n))}down(e){return this.codes(e).some(e=>this.held.has(e))}moveInput(){let e=(e,t)=>!!e-+!!t;return{forward:e(this.down(`forward`),this.down(`back`)),strafe:e(this.down(`right`),this.down(`left`)),jump:this.down(`jump`),sneak:this.down(`sneak`),sprint:this.down(`sprint`)||this.autoSprint,yaw:this.yaw,pitch:this.pitch}}},Sv=`off-bedwars:dev`,Cv=`xyzzy`,wv=e=>e.trim().toLowerCase()===Cv;function Tv(){try{return localStorage.getItem(Sv)===`1`}catch{return!1}}function Ev(){try{localStorage.setItem(Sv,`1`)}catch{}}function Dv(){try{localStorage.removeItem(Sv)}catch{}}function Ov(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function kv(e){let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var Av=[{id:`match`,label:`Match`},{id:`bodies`,label:`Bodies`},{id:`cheats`,label:`Cheats`},{id:`bots`,label:`Bots`},{id:`teams`,label:`Teams`}],jv=class{hooks;cheats={frozen:!1,flight:!1,freecam:!1,botsAsleep:!1};el;opener;shown=!1;active=!1;closed=!1;tab=`match`;bodyQuery=``;bodyTeam=`all`;giveAmount=8;notice=``;liveAt=-1e9;constructor(e,t){this.hooks=t,this.el=document.createElement(`aside`),this.el.className=`dev`,this.el.setAttribute(`aria-label`,`Developer console`),this.el.style.display=`none`,e.appendChild(this.el),this.opener=document.createElement(`button`),this.opener.className=`dev-open panel`,this.opener.textContent=`DEV`,this.opener.title=`Open the dev console`,this.active=Tv(),this.opener.style.display=this.active?``:`none`,this.opener.addEventListener(`click`,()=>this.show()),e.appendChild(this.opener),this.el.addEventListener(`click`,e=>this.onClick(e)),this.el.addEventListener(`change`,e=>this.onChange(e)),this.el.addEventListener(`input`,e=>this.onInput(e)),this.el.addEventListener(`keydown`,e=>{e.code!==`F8`&&(e.code===`Escape`?(e.preventDefault(),e.stopPropagation(),this.hide()):e.stopPropagation())})}get open(){return this.shown}get hidden(){return this.closed}activate(){this.active=!0,this.show()}show(){this.shown||(this.shown=!0,this.active=!0,this.closed=!1,this.el.style.display=``,this.opener.style.display=`none`,this.hooks.opened()),this.draw()}hide(){this.shown&&(this.shown=!1,this.closed=!0,this.el.style.display=`none`,this.opener.style.display=this.active?``:`none`,this.hooks.closed())}toggle(){this.shown?this.hide():this.show()}forget(){this.hooks.clearPersonas(),Object.assign(this.cheats,{frozen:!1,flight:!1,freecam:!1,botsAsleep:!1}),this.active=!1,this.hide(),this.closed=!1,Dv()}live(e){if(!this.shown||e-this.liveAt<250)return;this.liveAt=e;let t=this.hooks.status();this.setText(`clock`,kv(t.timeLeft)),this.setText(`phase`,t.phase===`over`?`match over`:t.suddenDeath?`sudden death`:`playing`),this.setText(`bodies`,String(t.players)),this.setText(`purse`,t.purse?`${t.purse.iron} iron · ${t.purse.gold} gold · ${t.purse.diamonds} diamonds · ${t.purse.emeralds} emeralds`:`no body (menu background)`);let n=[...this.el.querySelectorAll(`[data-body-row]`)];this.setText(`body-count`,String(n.filter(e=>!e.hidden).length))}setText(e,t){this.el.querySelectorAll(`[data-live="${e}"]`).forEach(e=>{e.textContent!==t&&(e.textContent=t)})}flash(e){this.notice=e,this.setText(`notice`,e)}draw(){let e=this.el.querySelector(`.dev-pane`)?.scrollTop??0,t=this.hooks.status(),n=this.hooks.players(),r=Av.find(e=>e.id===this.tab)??Av[0],i=r.id===`bodies`?this.bodiesHTML(t,n):r.id===`cheats`?this.cheatsHTML(t):r.id===`bots`?this.botsHTML(t,n):r.id===`teams`?this.teamsHTML(t):this.matchHTML(t);this.el.innerHTML=`
      <header class="dev-head">
        <div class="dev-title"><span class="dev-badge">DEV</span><b>Console</b><span class="dev-phase" data-live="phase">${t.phase===`over`?`match over`:t.suddenDeath?`sudden death`:`playing`}</span></div>
        <div class="dev-head-actions">
          <button type="button" class="dev-btn tiny" data-act="refresh" title="Redraw the panel">↻</button>
          <button type="button" class="dev-btn tiny" data-act="hide">Hide</button>
          <button type="button" class="dev-btn tiny danger" data-act="forget">Forget</button>
        </div>
      </header>
      <div class="dev-chips">
        <span class="dev-chip"><small>Map</small><b>${zt[t.map]}</b></span>
        <span class="dev-chip"><small>Clock</small><b data-live="clock">${kv(t.timeLeft)}</b></span>
        <span class="dev-chip"><small>Bodies</small><b data-live="bodies">${t.players}</b></span>
        <span class="dev-chip"><small>Mode</small><b>${t.inMatch?`live match`:`menu showcase`}</b></span>
      </div>
      <nav class="dev-tabs" role="tablist" aria-label="Dev console tabs">
        ${Av.map(e=>`<button type="button" role="tab" aria-selected="${e.id===r.id}" class="dev-tab ${e.id===r.id?`on`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)}
      </nav>
      <div class="dev-pane">${i}</div>
      <footer class="dev-foot"><span class="dev-notice" data-live="notice">${Ov(this.notice||`F8 toggles · Esc hides`)}</span><span>This page only</span></footer>`;let a=this.el.querySelector(`.dev-pane`);a&&(a.scrollTop=e),r.id===`bodies`&&this.filterBodies()}matchHTML(t){let n=this.cheats,r=(e,t,r)=>`<button type="button" class="dev-toggle ${n[e]?`on`:``}" data-act="cheat" data-cheat="${e}" aria-pressed="${n[e]}"><b>${t}</b><small>${r}</small></button>`,i=t.beds.map((t,n)=>`<span class="dev-bed ${t?`on`:`off`}"><i style="background:${e[n]?.css??`#888`}"></i>${e[n]?.name??`Team ${n+1}`} ${t?`bed up`:`bed out`}</span>`).join(``),a=t.beds.filter(Boolean).length;return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Live switches</h4><span class="dev-hint">${t.inMatch?`work on this page`:`menu background`}</span></div>
        <div class="dev-grid two">${r(`frozen`,`Freeze`,`stop the clock`)}${r(`flight`,`Fly`,`Space up · Shift down`)}${r(`freecam`,`Freecam`,`WASD free camera`)}${r(`botsAsleep`,`Sleep bots`,`bodies stand still`)}</div>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Clock</h4><span class="dev-hint">Tick ${t.tick}</span></div>
        <div class="dev-btn-row">
          <button type="button" class="dev-btn" data-act="skip" data-seconds="30">+30 s</button>
          <button type="button" class="dev-btn" data-act="skip" data-seconds="120">+2 min</button>
          <button type="button" class="dev-btn danger" data-act="sudden-death">Sudden death</button>
        </div>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Your body</h4><span class="dev-hint" data-live="purse">${t.purse?`${t.purse.iron} iron · ${t.purse.gold} gold · ${t.purse.diamonds} diamonds · ${t.purse.emeralds} emeralds`:`no body (menu background)`}</span></div>
        <div class="dev-btn-row">
          <button type="button" class="dev-btn" data-act="heal">Heal full</button>
          <button type="button" class="dev-btn" data-act="release">Release control</button>
          <button type="button" class="dev-btn danger" data-act="clear-placed">Clear placed blocks</button>
        </div>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Beds</h4><span class="dev-hint">${a}/${t.teamCount} up</span></div>
        <div class="dev-bed-row">${i}</div>
      </section>`}bodiesHTML(t,n){let r=this.bodyTeam===`all`?n:n.filter(e=>String(e.team)===this.bodyTeam),i=Array.from({length:t.teamCount},(e,t)=>t).filter(e=>r.some(t=>t.team===e)).map(t=>{let n=r.filter(e=>e.team===t).sort((e,t)=>Number(t.mine)-Number(e.mine)||e.id-t.id),i=e[t]?.name??`Team ${t+1}`;return`<div class="dev-team-group">
          <div class="dev-team-title"><i style="background:${e[t]?.css??`#888`}"></i>${i}<span>${n.length}</span></div>
          ${n.map(e=>this.playerRow(e)).join(``)}
        </div>`}).join(``),a=`<select class="dev-select" data-body-team aria-label="Filter by team">
        <option value="all"${this.bodyTeam===`all`?` selected`:``}>All teams</option>
        ${Array.from({length:t.teamCount},(t,n)=>`<option value="${n}"${this.bodyTeam===String(n)?` selected`:``}>${e[n]?.name??`Team ${n+1}`}</option>`).join(``)}
      </select>`;return`
      <div class="dev-toolbar">
        <input class="dev-search" type="search" placeholder="Filter by name…" value="${Ov(this.bodyQuery)}" aria-label="Filter bodies by name" />
        ${a}
        <span class="dev-hint" data-live="body-count">${r.length}</span>
      </div>
      ${i||`<p class="dev-empty">No bodies match. Start a match or clear the filter.</p>`}
      <p class="dev-hint">Click a body to drive it with your mouse and keys. The AI stops until you release it or take another body.</p>`}playerRow(t){let n=e[t.team]?.css??`#888`,r=t.mine?`controlled`:t.bot===null?t.eliminated?`out`:`human`:`${t.role??`bot`} · bot ${t.bot}`,i=t.kills>0?` · ${t.kills} kill${t.kills===1?``:`s`}`:``,a=(t.alive?`${Math.round(t.health)} hp`:t.eliminated?`out`:`dead`)+i,o=t.bot===null?``:`<select class="dev-persona${t.forced?` forced`:``}" data-persona="${t.id}" title="${Ov(t.personaAbout)}">
          <option value=""${t.forced?``:` selected`}>auto${t.forced?``:`: ${Ov(t.persona)}`}</option>
          ${un.map(e=>`<option value="${e.id}"${e.id===t.forced?` selected`:``}>${Ov(e.name)}</option>`).join(``)}
        </select>`;return`<div class="dev-player" data-body-row data-name="${Ov(t.name.toLowerCase())}">
      <button type="button" class="dev-take${t.mine?` on`:``}" data-act="take" data-id="${t.id}" title="Take control of ${Ov(t.name)}">
        <i style="background:${n}"></i>
        <span class="dev-player-name">${Ov(t.name)}</span>
        <span class="dev-player-tag">${Ov(r)}</span>
        <span class="dev-player-hp${t.alive&&t.health<=6?` low`:``}">${a}</span>
      </button>
      ${o}
    </div>`}cheatsHTML(e){let t=e.purse??{iron:0,gold:0,diamonds:0,emeralds:0},n=(e,n,r)=>`<label class="dev-res"><span>${n}</span><input class="dev-res-input" type="number" min="0"${r===void 0?``:` max="${r}"`} step="1" value="${t[e]}" data-res="${e}" /></label>`,r=(e,t,n)=>`<button type="button" class="dev-btn tall" data-act="kit" data-kit="${e}"><b>${t}</b><small>${n}</small></button>`,i=[1,8,64].map(e=>`<button type="button" class="dev-btn tiny${this.giveAmount===e?` on`:``}" data-act="amount" data-amount="${e}">×${e}</button>`).join(``),a=Object.keys(N).map(e=>{let t=N[e];return`<button type="button" class="dev-item" data-act="item" data-item="${e}" title="Give ${Ov(t.name)}"><i style="background:${t.color}"></i><span>${Ov(t.name)}</span></button>`}).join(``);return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Kits for your body</h4><span class="dev-hint">refills your purse or bag</span></div>
        <div class="dev-grid two">
          ${r(`build`,`Blocks`,`64 wool + 8 obsidian`)}
          ${r(`gear`,`Battle gear`,`armour, sword, apples, items`)}
          ${r(`rich`,`Iron + gold`,`both purses to full`)}
          ${r(`diamonds`,`Gems`,`99 diamonds + 99 emeralds`)}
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
      </section>`}botsHTML(t,n){let r=this.hooks.skill(),i=n.filter(e=>e.bot!==null),a=n.filter(e=>e.forced!==null).length,o=[1,25,60,95,100].map(e=>`<button type="button" class="dev-btn${r===e?` on`:``}" data-act="preset" data-skill="${e}">${e===1?`1`:e===100?`100`:e}</button>`).join(``),s=un.map(e=>{let t=i.filter(t=>t.persona===e.name).length;return`<div class="dev-mix"><div><b>${Ov(e.name)}</b><span>${t}</span></div><small>${Ov(e.about)}</small></div>`}).join(``),c=Array.from({length:t.teamCount},(t,n)=>`<button type="button" class="dev-btn" data-act="addbot" data-team="${n}"><i class="dev-inline-dot" style="background:${e[n]?.css??`#888`}"></i>+ ${e[n]?.name??`Team ${n+1}`}</button>`).join(``);return`
      <section class="dev-card">
        <div class="dev-card-head"><h4>Bot skill</h4><span class="dev-value"><b id="dev-skill-value">${r}</b> · <span id="dev-skill-word">${Bn(r)}</span></span></div>
        <input class="dev-range" type="range" min="1" max="100" step="1" value="${r}" aria-label="Bot skill" />
        <div class="dev-btn-row">${o}</div>
        <p class="dev-hint">1 helpless · 25 easy · 60 normal · 95 hard · 100 impossible. Moves every bot at once.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Add a bot</h4><span class="dev-hint">${t.bots} on the field</span></div>
        <div class="dev-btn-row">${c}</div>
        <p class="dev-hint">Joins at the current skill and gets its own role from the squad planner.</p>
      </section>
      <section class="dev-card">
        <div class="dev-card-head"><h4>Personality mix</h4><span class="dev-hint">${a} forced</span></div>
        <div class="dev-mix-list">${s}</div>
        <div class="dev-btn-row"><button type="button" class="dev-btn" data-act="clear-personas" ${a===0?`disabled`:``}>Clear forced personalities</button></div>
        <p class="dev-hint">A bot's personality comes from its id. Forcing one from the Bodies tab changes its job until you clear it.</p>
      </section>`}teamsHTML(t){return`${Array.from({length:t.teamCount},(n,r)=>{let i=t.upgrades[r],a=t.beds[r],o=$e.map(e=>{let t=ot(i,e.id),n=(t,n,i)=>`<button type="button" class="dev-step" data-act="up-step" data-team="${r}" data-up="${e.id}" data-delta="${t}" ${i?`disabled`:``} aria-label="${n}">${t<0?`−`:`+`}</button>`;return`<div class="dev-up-row">
          <span class="dev-up-name">${Ov(e.name)}</span>
          <span class="dev-up-status">${Ov(st(i,e.id))}</span>
          <span class="dev-stepper">${n(-1,`Lower ${e.name}`,t<=0)}<b>${t}/${e.max}</b>${n(1,`Raise ${e.name}`,t>=e.max)}</span>
        </div>`}).join(``),s=tt.map(e=>{let t=i.traps.includes(e.id);return`<button type="button" class="dev-trap${t?` on`:``}" data-act="trap-toggle" data-team="${r}" data-trap="${e.id}" title="${Ov(e.description)}" aria-pressed="${t}">${Ov(e.name)}</button>`}).join(``),c=i.traps.length<3?` · next ${at(i.traps.length)}◆`:``;return`<section class="dev-card dev-team-card">
        <div class="dev-card-head">
          <h4><i class="dev-inline-dot" style="background:${e[r]?.css??`#888`}"></i>${e[r]?.name??`Team ${r+1}`}</h4>
          <span class="dev-team-actions">
            <button type="button" class="dev-btn tiny" data-act="all-up" data-team="${r}">Max</button>
            <button type="button" class="dev-btn tiny" data-act="reset-up" data-team="${r}">Clear</button>
            <button type="button" class="dev-btn tiny ${a?`on`:`danger`}" data-act="bed-toggle" data-team="${r}">${a?`Bed up`:`Bed out`}</button>
          </span>
        </div>
        <div class="dev-up-list">${o}</div>
        <div class="dev-card-head sub"><h4>Traps</h4><span class="dev-hint">${i.traps.length}/3 queued${c}</span></div>
        <div class="dev-traps">${s}</div>
      </section>`}).join(``)}<p class="dev-hint">Upgrades and beds change this page's match only. Max fills every upgrade to its top level and queues three traps.</p>`}filterBodies(){let e=this.bodyQuery.trim().toLowerCase();this.el.querySelectorAll(`[data-body-row]`).forEach(t=>{t.hidden=e!==``&&!(t.dataset.name??``).includes(e)});let t=[...this.el.querySelectorAll(`[data-body-row]`)].filter(e=>!e.hidden).length;this.setText(`body-count`,String(t))}onClick(t){let n=t.target.closest(`button`);if(!n||!this.el.contains(n))return;let r=n.dataset;if(r.tab)this.tab=r.tab,this.draw();else if(r.act===`cheat`&&r.cheat){let e=r.cheat;this.cheats[e]=!this.cheats[e],n.classList.toggle(`on`,this.cheats[e]),n.setAttribute(`aria-pressed`,String(this.cheats[e])),this.flash(`${r.cheat} ${this.cheats[e]?`on`:`off`}`)}else switch(r.act){case`hide`:this.hide();return;case`forget`:this.forget();return;case`refresh`:this.draw();return;case`take`:this.hooks.control(Number(r.id)),this.flash(`Controlling body ${r.id}`),this.draw();return;case`release`:this.hooks.release(),this.flash(`Body released`),this.draw();return;case`kit`:{let e=r.kit;this.hooks.give(e),this.flash(`Gave ${e} kit`);return}case`apply-res`:{let e={iron:0,gold:0,diamonds:0,emeralds:0};this.el.querySelectorAll(`.dev-res-input`).forEach(t=>{let n=t.dataset.res,r=Math.max(0,Math.round(Number(t.value)||0));e[n]=n===`diamonds`||n===`emeralds`?Math.min(99,r):r,t.value=String(e[n])}),this.hooks.setResources(e),this.flash(`Resources set`);return}case`max-res`:this.hooks.setResources({iron:120,gold:99,diamonds:99,emeralds:99}),this.flash(`Purses filled`),this.draw();return;case`amount`:this.giveAmount=Number(r.amount)||1,this.draw();return;case`item`:{let e=r.item,t=this.giveAmount;this.hooks.giveItem(e,t),this.flash(`Gave ${N[e].name} ×${t}`);return}case`preset`:{let e=Number(r.skill);this.hooks.setSkill(e),this.draw(),this.flash(`Bot skill ${e} · ${Bn(e)}`);return}case`addbot`:{let t=Number(r.team);this.hooks.addBot(t),this.flash(`Added a bot to ${e[t]?.name??`team ${t+1}`}`),this.draw();return}case`clear-personas`:this.hooks.clearPersonas(),this.flash(`Forced personalities cleared`),this.draw();return;case`skip`:{let e=Number(r.seconds)||0;this.hooks.skip(e),this.flash(`Skipped ${e} s`),this.draw();return}case`sudden-death`:this.hooks.suddenDeath(),this.flash(`Sudden death started`),this.draw();return;case`heal`:this.hooks.heal(),this.flash(`Body healed`);return;case`clear-placed`:this.hooks.clearPlaced(),this.flash(`Placed blocks cleared`);return;case`up-step`:{let e=Number(r.team),t=r.up,n=ot(this.hooks.status().upgrades[e],t)+Number(r.delta);this.hooks.setUpgrade(e,t,n),this.draw();return}case`trap-toggle`:{let e=Number(r.team),t=r.trap,n=!this.hooks.status().upgrades[e].traps.includes(t);this.hooks.setTrap(e,t,n),this.draw();return}case`all-up`:this.hooks.giveAllUpgrades(Number(r.team)),this.draw();return;case`reset-up`:this.hooks.resetUpgrades(Number(r.team)),this.draw();return;case`bed-toggle`:{let e=Number(r.team),t=!this.hooks.status().beds[e];this.hooks.setBed(e,t),this.draw();return}}}onChange(e){let t=e.target;if(t instanceof HTMLSelectElement&&t.classList.contains(`dev-persona`)){let e=un.find(e=>e.id===t.value)?.id??null;this.hooks.setPersona(Number(t.dataset.persona),e),this.flash(e?`Forced ${e}`:`Personality restored to auto`),this.draw()}else t instanceof HTMLSelectElement&&t.hasAttribute(`data-body-team`)&&(this.bodyTeam=t.value,this.draw())}onInput(e){let t=e.target;if(t instanceof HTMLInputElement&&t.classList.contains(`dev-range`)){let e=Math.max(1,Math.min(100,Math.round(Number(t.value)||1)));this.hooks.setSkill(e);let n=this.el.querySelector(`#dev-skill-value`),r=this.el.querySelector(`#dev-skill-word`);n&&(n.textContent=String(e)),r&&(r.textContent=Bn(e)),this.el.querySelectorAll(`[data-act="preset"]`).forEach(t=>t.classList.toggle(`on`,Number(t.dataset.skill)===e))}else t instanceof HTMLInputElement&&t.classList.contains(`dev-search`)&&(this.bodyQuery=t.value,this.filterBodies())}},Mv=.7,Nv=dv,Pv=[{id:`day`,label:`Day`},{id:`sunset`,label:`Sunset`},{id:`night`,label:`Night`}];function Fv(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Iv(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var Lv=(e,t,n,r)=>Math.max(t,Math.min(n,typeof e==`number`&&Number.isFinite(e)?e:r)),Rv=(e,t,n,r)=>Math.round(Lv(e,t,n,r)),zv={name:``,teams:4,botsPerTeam:[0,1,1,1],team:0,skill:60,map:`isles`,relay:``,sensitivity:Nv,fov:75,invertY:!1,volume:Mv,skyTheme:`day`,keys:{...lv},matchMinutes:10,startingIron:0,startingGold:0,generatorSpeed:1,blockMultiplier:1,oneHitBeds:!1,tntEnabled:!0,fireballPower:1,startingBlocks:0};function Bv(e){return{matchMinutes:e.matchMinutes,startingIron:e.startingIron,startingGold:e.startingGold,generatorSpeed:e.generatorSpeed,blockMultiplier:e.blockMultiplier,oneHitBeds:e.oneHitBeds,tntEnabled:e.tntEnabled,fireballPower:e.fireballPower,startingBlocks:e.startingBlocks}}function Vv(e){let t=e??{},n=typeof t.generatorSpeed==`number`&&Number.isFinite(t.generatorSpeed)?t.generatorSpeed:1,r=typeof t.fireballPower==`number`&&Number.isFinite(t.fireballPower)?t.fireballPower:1;return{matchMinutes:Rv(t.matchMinutes,2,30,10),startingIron:Rv(t.startingIron,0,120,0),startingGold:Rv(t.startingGold,0,99,0),generatorSpeed:Math.max(fe,Math.min(4,n)),blockMultiplier:Rv(t.blockMultiplier,1,4,1),oneHitBeds:t.oneHitBeds===!0,tntEnabled:t.tntEnabled!==!1,fireballPower:Math.round(Lv(r,pe,2,1)*100)/100,startingBlocks:Rv(t.startingBlocks,0,64,0)}}var Hv=`bedwars-lite:settings`,Uv=`bedwars-lite:code`,Wv=`bedwars-lite:record`,Gv=zv,Kv=e=>Math.max(1,Math.floor(100/e));function qv(e,t){let n=Kv(t),r=[];for(let i=0;i<t;i++)r.push(Math.max(0,Math.min(n,Math.round(e[i]??0))));return r}function Jv(e,t){let n=Array(t).fill(0);for(let t=0;t<e;t++)n[n.indexOf(Math.min(...n))]++;return n}function Yv(){return{...Gv,botsPerTeam:[...Gv.botsPerTeam],keys:{...Gv.keys}}}function Xv(){try{let e=JSON.parse(localStorage.getItem(Hv)??`{}`),t=e.teams===2?2:e.teams===3?3:4,n=Array.isArray(e.botsPerTeam)?qv(e.botsPerTeam,t):qv(Jv(Number.isInteger(e.bots)?e.bots:Gv.botsPerTeam.reduce((e,t)=>e+t,0),t),t),r=Number.isFinite(e.skill)?Math.round(e.skill):zn[e.level??`normal`]??Gv.skill,i=Vv(e);return{name:typeof e.name==`string`?e.name.slice(0,16):Gv.name,teams:t,botsPerTeam:n,team:Math.max(0,Math.min(t-1,Math.round(e.team??0))),skill:Math.max(1,Math.min(100,r)),map:Rt.includes(e.map)?e.map:Gv.map,relay:typeof e.relay==`string`?e.relay.slice(0,200):Gv.relay,sensitivity:Lv(e.sensitivity,fv,pv,Gv.sensitivity),fov:Rv(e.fov,50,110,Gv.fov),invertY:e.invertY===!0,volume:Lv(e.volume,0,1,Gv.volume),skyTheme:e.skyTheme===`sunset`||e.skyTheme===`night`?e.skyTheme:`day`,keys:mv(e.keys),...i}}catch{return Yv()}}function Zv(e){try{localStorage.setItem(Hv,JSON.stringify(e))}catch{}}function Qv(){try{let e=JSON.parse(localStorage.getItem(Wv)??`{}`),t=Math.max(0,Math.round(Number(e.wins)||0)),n=Math.max(0,Math.round(Number(e.losses)||0)),r=Math.max(0,Math.round(Number(e.streak)||0));return{wins:t,losses:n,streak:r,bestStreak:Math.max(r,Math.round(Number(e.bestStreak)||0))}}catch{return{wins:0,losses:0,streak:0,bestStreak:0}}}function $v(e){try{localStorage.setItem(Wv,JSON.stringify(e))}catch{}}function ey(e){let t=Qv();return e?(t.wins++,t.streak++,t.bestStreak=Math.max(t.bestStreak,t.streak)):(t.losses++,t.streak=0),$v(t),t}function ty(e){let t=e.bestStreak>0?` · best streak ${e.bestStreak}`:``;return`Record: <b>${e.wins}W</b> · <b>${e.losses}L</b> · win streak <b>${e.streak}</b>${t}`}function ny(){try{return pa(localStorage.getItem(Uv)??``)}catch{return``}}function ry(e){try{localStorage.setItem(Uv,e)}catch{}}function iy(t){let n=e=>`${e} ${e===1?`bot`:`bots`}`,r=t.botsPerTeam[t.team]??0,i=r>0?`You and ${n(r)}`:`You`,a=t.botsPerTeam.filter((e,n)=>n!==t.team&&e>0);if(a.length===0)return`${i}, alone on ${e[t.team].name}`;if(a.length===1)return`${i} against ${n(a[0])}`;let o=a.every(e=>e===a[0]);return`${i} against ${a.length} teams ${o?`of ${n(a[0])}`:`(${a.join(`, `)} bots)`}`}var ay=(e,t,n,r=e=>String(e))=>`<div class="choice" data-name="${e}">${t.map(e=>`<button type="button" data-value="${e}" class="${e===n?`on`:``}">${r(e)}</button>`).join(``)}</div>`,oy=`Default keys: WASD move · Space jump · Shift sneak · Ctrl sprint · E inventory · V view · P pause · H help. Rebind keys in Options.`,sy=e=>`×${Number(e.toFixed(2))}`,cy=e=>`${e} min`,ly=e=>`${e} iron`,uy=e=>`${e} gold`,dy=e=>`${e} wool`;function fy(e){let t=`Clock ${e.matchMinutes} min · Start ${e.startingIron} iron, ${e.startingGold} gold · Generators ${sy(e.generatorSpeed)}`,n=[];return e.blockMultiplier!==1&&n.push(`Block bundles ${sy(e.blockMultiplier)}`),e.oneHitBeds&&n.push(`One-hit beds`),e.tntEnabled||n.push(`TNT off`),e.fireballPower!==1&&n.push(`Fireball power ${sy(e.fireballPower)}`),e.startingBlocks>0&&n.push(`Starting wool ${e.startingBlocks}`),n.length>0?`${t} · ${n.join(` · `)}`:t}var py=[{key:`matchMinutes`,label:`Match clock`,min:2,max:30,step:1,text:cy},{key:`startingIron`,label:`Starting iron`,min:0,max:120,step:1,text:ly},{key:`startingGold`,label:`Starting gold`,min:0,max:99,step:1,text:uy},{key:`generatorSpeed`,label:`Generator speed`,min:fe,max:4,step:.25,text:sy},{key:`blockMultiplier`,label:`Block bundles`,min:1,max:4,step:1,text:sy},{key:`fireballPower`,label:`Fireball power`,min:pe,max:2,step:.25,text:sy},{key:`startingBlocks`,label:`Starting wool`,min:0,max:64,step:1,text:dy}],my=[{key:`oneHitBeds`,label:`One-hit beds`},{key:`tntEnabled`,label:`TNT`}];function hy(e){return n(e?.teamNames)}var gy=class{el;capture=null;endCounted=new WeakSet;endIds=new Set;constructor(e){this.el=document.createElement(`div`),this.el.className=`screen`,e.appendChild(this.el)}get open(){return this.el.style.display!==`none`}stopCapture(){this.capture&&window.removeEventListener(`keydown`,this.capture,!0),this.capture=null}hide(){this.stopCapture(),this.el.style.display=`none`,this.el.innerHTML=``}start(t,n=``){this.stopCapture();let r=Xv(),i=ny().slice(0,4),a=`main`,o=null,s=``,c=()=>Array.from({length:r.teams},(e,t)=>t),l=()=>{Zv(r),t.apply?.(r)},u=e=>{this.stopCapture(),o=e,g();let t=t=>{if(t.preventDefault(),t.stopImmediatePropagation(),t.repeat)return;if(t.code===`Escape`){o=null,this.stopCapture(),g();return}let n=sv.find(n=>n!==e&&r.keys[n]===t.code);n&&(r.keys[n]=r.keys[e]),r.keys[e]=t.code,o=null,this.stopCapture(),l(),g()};this.capture=t,window.addEventListener(`keydown`,t,!0)},d=(e,t,n,r,i)=>`<input class="${e}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" />`,f=(e,t,n)=>`<div class="option-row"><span>${e}</span>${t}<b class="option-value">${n}</b></div>`,p=()=>{let o=Qv(),l=Vv(r);this.el.innerHTML=`
        <div class="card">
          <h1>Off <em>Bedwars</em></h1>
          <p class="tag">Protect your bed. Break theirs. Last team standing wins.</p>
          <p class="notice">${n?Fv(n):``}</p>
          <p class="record-line">${ty(o)}</p>
          <label>Your name<input class="name" maxlength="16" placeholder="Player" value="${r.name.replace(/"/g,``)}" /></label>
          <label>Teams</label>${ay(`teams`,[2,3,4],r.teams)}
          <label>Your team</label>${ay(`team`,c(),r.team,t=>e[t].name)}
          <label>Bots per team <span class="hint">up to 100 all told, ${Kv(r.teams)} a team</span></label>
          <div class="bots-grid">${c().map(t=>`<label class="team-bots"><i style="background:${e[t].css}"></i>${e[t].name}<input class="bots" data-team="${t}" type="number" min="0" max="${Kv(r.teams)}" step="1" value="${r.botsPerTeam[t]??0}" /></label>`).join(``)}</div>
          <label>Difficulty</label>${ay(`difficulty`,[25,60,95],r.skill,e=>e===25?`Easy`:e===60?`Normal`:`Hard`)}
          <p class="hint skill-hint"><b>Easy</b> bots do not sprint, circle you, clutch falls with blocks or water, or rush with TNT. <b>Normal</b> and <b>Hard</b> bots do all of that. No bot god-bridges: every bot stops and places one block at a time. Defenders at every level box their bed, repair holes, buy traps and water, and use pop-up towers on higher levels.</p>
          <label>Bot skill <b class="skill-word">${r.skill} · ${Bn(r.skill)}</b></label>
          <input class="skill" type="range" min="1" max="100" step="1" value="${r.skill}" />
          <label>Map</label>${ay(`map`,[...Rt],r.map,e=>zt[e])}
          <p class="hint rules-summary">${fy(l)}</p>
          <div class="choice menu-nav"><button type="button" class="options secondary">Options</button><button type="button" class="rules secondary">Custom rules</button></div>
          <p class="lineup">${iy(r)}</p>
          <p class="hint">${oy}</p>
          <button type="button" class="play">Play</button>
          <label>Room code <span class="hint">four letters or digits, any case</span><input class="code" maxlength="8" placeholder="ABCD" value="${i}" autocomplete="off" /></label>
          <label>Join password <span class="hint">optional: only if the host set a room password</span><input class="join-password" maxlength="24" placeholder="Room password" value="${s.replace(/"/g,``)}" autocomplete="off" /></label>
          <label>Relay server <span class="hint">optional: leave blank for the public relay, or enter your own for private rooms</span><input class="relay" maxlength="200" placeholder="wss://your-relay.example" value="${r.relay.replace(/"/g,``)}" /></label>
          <div class="choice"><button type="button" class="host">Host a match</button><button type="button" class="join secondary">Join a match</button></div>
          <p class="hint">With the relay blank, hosted rooms use a public relay so friends on other computers can join with your code. Enter your own relay to use it instead.</p>
        </div>`;let u=this.el.querySelector(`.name`),d=this.el.querySelector(`.code`),f=this.el.querySelector(`.join-password`),p=this.el.querySelector(`.relay`);this.el.querySelectorAll(`.bots`).forEach(e=>{e.addEventListener(`input`,()=>{let t=Number(e.dataset.team);r.botsPerTeam[t]=Math.max(0,Math.min(Kv(r.teams),Math.round(Number(e.value)||0))),this.el.querySelector(`.lineup`).textContent=iy(r)}),e.addEventListener(`change`,()=>e.value=String(r.botsPerTeam[Number(e.dataset.team)]??0)),e.addEventListener(`keydown`,e=>e.stopPropagation())});let m=this.el.querySelector(`.skill`);m.addEventListener(`input`,()=>{r.skill=Math.max(1,Math.min(100,Math.round(Number(m.value)||1))),this.el.querySelector(`.skill-word`).textContent=`${r.skill} · ${Bn(r.skill)}`,this.el.querySelectorAll(`.choice[data-name="difficulty"] button`).forEach(e=>e.classList.toggle(`on`,Number(e.dataset.value)===r.skill))}),m.addEventListener(`keydown`,e=>e.stopPropagation()),u.addEventListener(`input`,()=>{r.name=u.value,t.dev(u.value)}),u.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&_(t.play)});let h=()=>{if(i.length!==4){let e=this.el.querySelector(`.notice`);e&&(e.textContent=`Enter the 4-letter room code from the host.`)}else _(e=>t.join(e,i,s.trim()))};d.addEventListener(`input`,()=>{i=pa(d.value).slice(0,4),d.value!==i&&(d.value=i),ry(i)}),d.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&h()}),f.addEventListener(`input`,()=>s=f.value.slice(0,24)),f.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&h()}),p.addEventListener(`input`,()=>r.relay=p.value.trim()),this.el.querySelectorAll(`.choice[data-name]`).forEach(e=>e.addEventListener(`click`,t=>{let n=t.target.closest(`button`)?.dataset.value;n!==void 0&&(e.dataset.name===`teams`&&(r.teams=Number(n)===2?2:Number(n)===3?3:4,r.botsPerTeam=qv(r.botsPerTeam,r.teams),r.team=Math.min(r.team,r.teams-1)),e.dataset.name===`team`&&(r.team=Number(n)),e.dataset.name===`map`&&(r.map=n),e.dataset.name===`difficulty`&&(r.skill=Number(n)),g())})),this.el.querySelector(`.play`).addEventListener(`click`,()=>_(t.play)),this.el.querySelector(`.host`).addEventListener(`click`,()=>_(t.host)),this.el.querySelector(`.join`).addEventListener(`click`,h),this.el.querySelector(`.options`).addEventListener(`click`,()=>{a=`options`,g()}),this.el.querySelector(`.rules`).addEventListener(`click`,()=>{a=`rules`,g()})},m=()=>{this.el.innerHTML=`
        <div class="card options-card">
          <h2>Options</h2>
          <p class="tag">Local to this browser. Changes save at once.</p>
          <h3 class="section-title">Look and sound</h3>
          ${f(`Sensitivity`,d(`opt-sensitivity`,r.sensitivity,fv,pv,5e-4),r.sensitivity.toFixed(4))}
          ${f(`Field of view`,d(`opt-fov`,r.fov,50,110,1),`${r.fov}°`)}
          ${f(`Invert Y`,`<button type="button" class="opt-invert toggle${r.invertY?` on`:``}">${r.invertY?`On`:`Off`}</button>`,``)}
          ${f(`Volume`,d(`opt-volume`,r.volume,0,1,.05),`${Math.round(r.volume*100)}%`)}
          ${f(`Sky theme`,`<div class="choice sky-choice" data-name="sky-theme">${Pv.map(e=>`<button type="button" data-value="${e.id}" class="${r.skyTheme===e.id?`on`:``}">${e.label}</button>`).join(``)}</div>`,``)}
          <h3 class="section-title">Keys</h3>
          <p class="hint">Click a key, then press the new key. Escape cancels. A key already in use is swapped.</p>
          <div class="key-grid">${sv.map(e=>`<div class="key-row"><span>${cv[e]}</span><button type="button" class="key-btn${o===e?` listening`:``}" data-key="${e}">${o===e?`Press a key…`:Fv(gv(r.keys[e]))}</button></div>`).join(``)}</div>
          <p class="hint">Arrow keys, R and Right Shift stay as extra keys for their default actions until you rebind them.</p>
          <button type="button" class="reset-keys secondary">Reset keys</button>
          <button type="button" class="back">Back</button>
        </div>`;let e=(e,t)=>{let n=this.el.querySelector(e),r=n.parentElement.querySelector(`.option-value`);n.addEventListener(`input`,()=>{t(Number(n.value),r),l()}),n.addEventListener(`keydown`,e=>e.stopPropagation())};e(`.opt-sensitivity`,(e,t)=>{r.sensitivity=Lv(e,fv,pv,Nv),t.textContent=r.sensitivity.toFixed(4)}),e(`.opt-fov`,(e,t)=>{r.fov=Rv(e,50,110,75),t.textContent=`${r.fov}°`}),e(`.opt-volume`,(e,t)=>{r.volume=Lv(e,0,1,Mv),t.textContent=`${Math.round(r.volume*100)}%`});let t=this.el.querySelector(`.opt-invert`);t.addEventListener(`click`,()=>{r.invertY=!r.invertY,t.textContent=r.invertY?`On`:`Off`,t.classList.toggle(`on`,r.invertY),l()}),this.el.querySelectorAll(`.choice[data-name="sky-theme"] button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.value;(t===`day`||t===`sunset`||t===`night`)&&(r.skyTheme=t,l(),g())})),this.el.querySelectorAll(`.key-btn`).forEach(e=>e.addEventListener(`click`,()=>u(e.dataset.key))),this.el.querySelector(`.reset-keys`).addEventListener(`click`,()=>{r.keys={...lv},l(),g()}),this.el.querySelector(`.back`).addEventListener(`click`,()=>{this.stopCapture(),o=null,a=`main`,g()})},h=()=>{let e=Vv(r);this.el.innerHTML=`
        <div class="card options-card">
          <h2>Custom rules</h2>
          <p class="tag">Used for solo matches and for rooms you host. Guests see the same rules in the lobby.</p>
          <h3 class="section-title">Match</h3>
          ${py.slice(0,4).map(t=>f(t.label,d(`rule-${t.key}`,e[t.key],t.min,t.max,t.step),t.text(e[t.key]))).join(``)}
          <h3 class="section-title">Party rules</h3>
          ${py.slice(4).map(t=>f(t.label,d(`rule-${t.key}`,e[t.key],t.min,t.max,t.step),t.text(e[t.key]))).join(``)}
          ${my.map(t=>f(t.label,`<button type="button" class="rule-toggle toggle${e[t.key]?` on`:``}" data-rule="${t.key}">${e[t.key]?`On`:`Off`}</button>`,``)).join(``)}
          <p class="hint">Generator tiers climb at a third and two thirds of the match clock, so a shorter match speeds up sooner. Starting resources and starting wool are given once, at the first spawn; a respawn starts empty. Block bundles multiply the count from block shop offers; fireball power scales the blast; one-hit beds break in one tap.</p>
          <button type="button" class="reset-rules secondary">Reset rules</button>
          <button type="button" class="back">Back</button>
        </div>`;for(let e of py){let t=this.el.querySelector(`.rule-${e.key}`),n=t.parentElement.querySelector(`.option-value`);t.addEventListener(`input`,()=>{let i=Math.max(e.min,Math.min(e.max,Number(t.value)));r[e.key]=e.key===`generatorSpeed`||e.key===`fireballPower`?Math.round(i*100)/100:Math.round(i),n.textContent=e.text(r[e.key]),l()}),t.addEventListener(`keydown`,e=>e.stopPropagation())}this.el.querySelectorAll(`.rule-toggle`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.rule;r[t]=!r[t],l(),g()})),this.el.querySelector(`.reset-rules`).addEventListener(`click`,()=>{r.matchMinutes=Gv.matchMinutes,r.startingIron=Gv.startingIron,r.startingGold=Gv.startingGold,r.generatorSpeed=Gv.generatorSpeed,r.blockMultiplier=Gv.blockMultiplier,r.oneHitBeds=Gv.oneHitBeds,r.tntEnabled=Gv.tntEnabled,r.fireballPower=Gv.fireballPower,r.startingBlocks=Gv.startingBlocks,l(),g()}),this.el.querySelector(`.back`).addEventListener(`click`,()=>{a=`main`,g()})},g=()=>{a===`options`?m():a===`rules`?h():p()},_=e=>{this.stopCapture(),r.name=r.name.trim(),Zv(r),ry(i),t.apply?.(r),this.hide(),e(r)};this.el.style.display=``,g()}connecting(e,t){this.el.style.display=``,this.el.innerHTML=`
      <div class="card small">
        <h2>Joining room <em>${Fv(e)}</em></h2>
        <p class="tag">Waiting for the host to answer…</p>
        <button class="leave secondary">Cancel</button>
      </div>`,this.el.querySelector(`.leave`).addEventListener(`click`,t)}lobby(n,r,i){let a=n.players.find(e=>e.host),o=n.players.find(e=>e.id===r),s=r===n.hostId,c=n.settings,l=Vv(c),u=hy(c),d=t=>u[t]??e[t]?.name??`Team ${t+1}`,f=c.skill<=35?`Easy`:c.skill<=70?`Normal`:`Hard`,p=Array.from({length:c.teams},(e,t)=>t),m=n.players.filter(e=>!e.host&&!e.ready).length,h=m===0,g=new Map(Rt.map(e=>[e,0]));for(let e of n.players)e.vote&&g.has(e.vote)&&g.set(e.vote,(g.get(e.vote)??0)+1);let _=Math.max(...g.values()),v=_>0?Rt.filter(e=>g.get(e)===_):[],y=o?.vote??null,b=_===0?`No votes yet. Host map ${zt[c.map]} is the fallback.`:v.length===1?`${zt[v[0]]} leads with ${_} vote${_===1?``:`s`}.`:`Tie between ${v.map(e=>zt[e]).join(`, `)}. The host's vote breaks a tie, then the host map.`,x=n.players.map(t=>{let n=t.host?`<span class="ready-badge host">host</span>`:t.ready?`<span class="ready-badge yes">ready</span>`:`<span class="ready-badge no">not ready</span>`,i=t.vote?`<span class="vote-badge">vote: ${Fv(zt[t.vote])}</span>`:``,a=s&&!t.host?`<button type="button" class="kick" data-kick="${t.id}">Kick</button>`:``;return`<div class="lobby-player"><i style="background:${e[t.team]?.css??`#888`}"></i><span class="lp-name">${Fv(t.name)}</span>${t.id===r?`<span class="you-badge">you</span>`:``}<span class="lp-team">${Fv(d(t.team))}</span>${n}${i}${a}</div>`}).join(``),S=(e,t,n)=>{let r=py.find(t=>t.key===e);return`<div class="lobby-setting"><span>${t}</span><input class="lobby-rule" data-rule="${e}" type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${l[e]}" /><b class="rule-value" data-rule-value="${e}">${n}</b></div>`},C=(e,t)=>`<div class="lobby-setting"><span>${t}</span><button type="button" class="lobby-toggle toggle${l[e]?` on`:``}" data-toggle="${e}">${l[e]?`On`:`Off`}</button><b class="rule-value">${l[e]?`On`:`Off`}</b></div>`,w=`<div class="lobby-setting"><span>Host map</span>${ay(`lobby-map`,[...Rt],c.map,e=>zt[e])}</div>`,T=s?`<div class="lobby-setting lobby-lock"><span>Room password</span><input class="lobby-password" maxlength="24" placeholder="${n.locked?`Password set; type a new one`:`Open room; no password`}" autocomplete="off" /><b class="rule-value">${n.locked?`Password on`:`Open`}</b></div>`:`<p class="hint lobby-lock-line">Room password: <b>${n.locked?`on`:`off`}</b></p>`,E=`<div class="lobby-section lobby-team-pick"><label class="lobby-subhead">Your team</label><div class="choice" data-name="lobby-team-pick">${p.map(t=>`<button type="button" data-value="${t}" class="${o?.team===t?`on`:``}"><i style="background:${e[t].css}"></i>${Fv(d(t))}</button>`).join(``)}</div></div>`,D=`<div class="lobby-section map-votes"><label class="lobby-subhead">Next map vote</label><div class="map-votes-grid">${Rt.map(e=>`<button type="button" class="map-vote${y===e?` on`:``}" data-map="${e}"><span>${zt[e]}</span><b>${g.get(e)??0}</b></button>`).join(``)}</div><p class="hint">${b}</p></div>`,O=s?`<div class="lobby-setting"><span>Teams</span>${ay(`lobby-teams`,[2,3,4],c.teams)}</div>
        <div class="lobby-setting"><span>Bots per team</span><div class="lobby-bots">${p.map(t=>`<label class="team-bots"><i style="background:${e[t].css}"></i>${Fv(d(t))}<input class="lobby-bot" data-team="${t}" type="number" min="0" max="${Kv(c.teams)}" step="1" value="${c.botsPerTeam[t]??0}" /></label>`).join(``)}</div></div>
        <div class="lobby-setting"><span>Difficulty</span>${ay(`lobby-skill`,[25,60,95],c.skill,e=>e===25?`Easy`:e===60?`Normal`:`Hard`)}</div>
        ${w}
        <label class="lobby-subhead">Team names</label>
        <div class="team-names-grid">${p.map(t=>`<label class="team-name-row"><i style="background:${e[t].css}"></i><input class="lobby-team-name" data-team="${t}" maxlength="12" value="${Fv(u[t])}" /></label>`).join(``)}</div>
        <p class="hint">Team names show in the lobby, HUD and match messages. Blank names use the default colours.</p>
        <label class="lobby-subhead">Custom rules</label>
        ${S(`matchMinutes`,`Match clock`,cy(l.matchMinutes))}
        ${S(`startingIron`,`Starting iron`,ly(l.startingIron))}
        ${S(`startingGold`,`Starting gold`,uy(l.startingGold))}
        ${S(`generatorSpeed`,`Generator speed`,sy(l.generatorSpeed))}
        ${S(`blockMultiplier`,`Block bundles`,sy(l.blockMultiplier))}
        ${S(`fireballPower`,`Fireball power`,sy(l.fireballPower))}
        ${S(`startingBlocks`,`Starting wool`,dy(l.startingBlocks))}
        ${C(`oneHitBeds`,`One-hit beds`)}
        ${C(`tntEnabled`,`TNT`)}`:`<div class="lobby-readonly">
          <p>Teams: <b>${c.teams}</b></p>
          <p>Bots per team: ${Fv(c.botsPerTeam.join(` · `))}</p>
          <p>Difficulty: <b>${Bn(c.skill)}</b> (${c.skill})</p>
          <p>Host map: <b>${zt[c.map]}</b></p>
          <p>Team names: ${p.map(e=>`<b>${Fv(d(e))}</b>`).join(` · `)}</p>
          <p>Match clock: <b>${cy(l.matchMinutes)}</b></p>
          <p>Starting iron: <b>${l.startingIron}</b> · Starting gold: <b>${l.startingGold}</b></p>
          <p>Generator speed: <b>${sy(l.generatorSpeed)}</b></p>
          <p>Block bundles: <b>${sy(l.blockMultiplier)}</b> · Fireball power: <b>${sy(l.fireballPower)}</b></p>
          <p>One-hit beds: <b>${l.oneHitBeds?`On`:`Off`}</b> · TNT: <b>${l.tntEnabled?`On`:`Off`}</b> · Starting wool: <b>${l.startingBlocks}</b></p>
        </div>`;if(this.el.style.display=``,this.el.innerHTML=`
      <div class="card lobby">
        <h2>Room <em>${Fv(n.code)}</em></h2>
        <p class="tag">Host: ${Fv(a?.name??`the host`)}${s?` (you)`:``}</p>
        ${T}
        <label>Players <span class="hint">${n.players.length}/8</span></label>
        <div class="lobby-players">${x}</div>
        ${E}
        ${D}
        <label>Settings</label>
        ${O}
        ${s?`<button class="start"${h?``:` disabled`}>Start match</button>${h?``:`<p class="hint waiting">Waiting for guests to be ready (${m})</p>`}`:`<p class="hint waiting">${o?.ready?`Ready · waiting for the host to start`:`Press Ready when you are set`} · ${Fv(f)} bots · ${Fv(zt[c.map])}</p><button type="button" class="ready-btn${o?.ready?` on`:``}">${o?.ready?`Not ready`:`I'm ready`}</button>`}
        <button class="leave secondary">Leave room</button>
      </div>`,this.el.querySelectorAll(`.lobby-team-pick button`).forEach(e=>e.addEventListener(`click`,()=>i.setTeam(Number(e.dataset.value)))),this.el.querySelectorAll(`.map-vote`).forEach(e=>e.addEventListener(`click`,()=>i.vote(e.dataset.map))),this.el.querySelectorAll(`.kick`).forEach(e=>e.addEventListener(`click`,()=>i.kick(Number(e.dataset.kick)))),this.el.querySelector(`.ready-btn`)?.addEventListener(`click`,()=>i.ready(o?.ready!==!0)),s){let e=this.el.querySelector(`.lobby-password`);e&&(e.addEventListener(`change`,()=>{let t=e.value;e.value=``,i.password(t)}),e.addEventListener(`keydown`,t=>{t.stopPropagation(),t.key===`Enter`&&(t.preventDefault(),e.blur())})),this.el.querySelectorAll(`.lobby-team-name`).forEach(e=>{let n=Number(e.dataset.team);e.addEventListener(`change`,()=>{let r=u.slice();r[n]=t(e.value,n),i.change({teamNames:r})}),e.addEventListener(`keydown`,t=>{t.stopPropagation(),t.key===`Enter`&&(t.preventDefault(),e.blur())})});let n=()=>{let e=[...c.botsPerTeam];this.el.querySelectorAll(`.lobby-bot`).forEach(t=>{let n=Number(t.dataset.team);e[n]=Math.max(0,Math.min(Kv(c.teams),Math.round(Number(t.value)||0)))}),i.change({botsPerTeam:e})},r=this.el.querySelector(`.start`),a=()=>{h&&(n(),i.start())};r.addEventListener(`pointerdown`,a),r.addEventListener(`click`,a),r.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),a())}),this.el.querySelectorAll(`.lobby-bot`).forEach(e=>{e.addEventListener(`change`,()=>{let t=[...c.botsPerTeam],n=Number(e.dataset.team);t[n]=Math.max(0,Math.min(Kv(c.teams),Math.round(Number(e.value)||0))),i.change({botsPerTeam:t})}),e.addEventListener(`keydown`,e=>e.stopPropagation())}),this.el.querySelectorAll(`.choice[data-name^="lobby-"]`).forEach(e=>e.addEventListener(`click`,t=>{let n=t.target.closest(`button`)?.dataset.value;n!==void 0&&(e.dataset.name===`lobby-teams`&&i.change({teams:Number(n)===2?2:Number(n)===3?3:4}),e.dataset.name===`lobby-skill`&&i.change({skill:Number(n)}),e.dataset.name===`lobby-map`&&i.change({map:n}))})),this.el.querySelectorAll(`.lobby-rule`).forEach(e=>{let t=e.dataset.rule,n=py.find(e=>e.key===t);e.addEventListener(`input`,()=>{let r=this.el.querySelector(`[data-rule-value="${t}"]`);r&&(r.textContent=n.text(Number(e.value)))}),e.addEventListener(`change`,()=>{let n=Number(e.value),r=t===`generatorSpeed`||t===`fireballPower`?Math.round(n*100)/100:Math.round(n);i.change({[t]:r})}),e.addEventListener(`keydown`,e=>e.stopPropagation())}),this.el.querySelectorAll(`.lobby-toggle`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.toggle;i.change({[t]:!l[t]})}))}this.el.querySelector(`.leave`).addEventListener(`click`,i.leave)}pause(e){this.el.style.display=``,this.el.innerHTML=`
      <div class="card small">
        <h2>Paused</h2>
        <label>View</label>${ay(`pause-view`,[`third`,`first`],e.view,e=>e===`first`?`First person`:`Third person`)}
        <button class="resume">Back to the game</button>
        <button class="restart secondary">Restart the match</button>
        <button class="menu secondary">Main menu</button>
      </div>`,this.el.querySelector(`.resume`).addEventListener(`click`,e.resume),this.el.querySelector(`.restart`).addEventListener(`click`,e.restart),this.el.querySelector(`.menu`).addEventListener(`click`,()=>e.menu());let t=this.el.querySelector(`.choice[data-name="pause-view"]`);t.addEventListener(`click`,n=>{let r=n.target.closest(`button`)?.dataset.value;(r===`third`||r===`first`)&&(e.setView(r),t.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.value===r)))})}hostLost(e,t){this.el.style.display=``,this.el.innerHTML=`
      <div class="card small">
        <h2 class="lost">Host left</h2>
        <p>${Fv(e)}</p>
        <p class="hint">No page is running the match now. Leave the room to play again.</p>
        <button class="leave">Leave room</button>
      </div>`,this.el.querySelector(`.leave`).addEventListener(`click`,t)}end(e,t,n){let r,i;if(`winnerName`in e)r=e,i=e;else{let a=e,o=t,s=n??{menu:()=>{}},c=[...a.players.values()].sort((e,t)=>t.kills-e.kills)[0];r={won:a.winner===o.team,winnerName:a.winner===null?null:a.teamName(a.winner),kills:o.kills,bedsBroken:o.bedsBroken??0,damageDealt:o.damageDealt??0,seconds:Math.round(a.tickCount/20),teamCount:a.teamCount,bestKills:c&&c.kills>0&&c!==o?{name:c.name,kills:c.kills}:null,again:s.again,menu:s.menu},i=a}let a=r.record===!1||this.endCounted.has(i)||r.id!==void 0&&this.endIds.has(r.id),o;a?o=Qv():(o=ey(r.won),this.endCounted.add(i),r.id!==void 0&&this.endIds.add(r.id));let s=r.won?`Victory!`:`Defeat`,c=r.winnerName===null?`Nobody wins.`:`${Fv(r.winnerName)} wins.`,l=r.bestKills&&r.bestKills.kills>0?`<p>Most kills: <b>${Fv(r.bestKills.name)}</b> with ${r.bestKills.kills}</p>`:``;this.el.style.display=``,this.el.innerHTML=`
      <div class="card small end-card">
        <h2 class="${r.won?`won`:`lost`}">${s}</h2>
        <p>${c}</p>
        ${r.placement?`<p class="summary-place">${Fv(r.placement)}</p>`:``}
        <div class="summary-stats">
          <div><span>Kills</span><b>${r.kills}</b></div>
          <div><span>Beds broken</span><b>${r.bedsBroken}</b></div>
          <div><span>Damage dealt</span><b>${Math.round(r.damageDealt)}</b></div>
          <div><span>Match time</span><b>${Iv(r.seconds)}</b></div>
        </div>
        ${l}
        <p class="record-line">${ty(o)}</p>
        ${r.again?`<button class="again">Rematch <small>Enter</small></button>`:``}
        <button class="menu secondary">${r.again?`Change settings`:`Main menu`}</button>
      </div>`,this.el.querySelector(`.again`)?.addEventListener(`click`,()=>r.again?.()),this.el.querySelector(`.menu`).addEventListener(`click`,()=>r.menu())}};function _y(e,t,n,r,i=.24){let a=new el;a.position.set(t,n,0);let o=new W(new Dd(i,r,i),e);return o.position.y=-r/2,a.add(o),a}function vy(e,t,n,r){let i=e.material.map?.image??document.createElement(`canvas`);i.width=256,i.height=80;let a=i.getContext(`2d`);if(a.clearRect(0,0,256,80),a.fillStyle=`rgba(0, 0, 0, 0.5)`,a.fillRect(0,4,256,44),a.font=`bold 30px ui-monospace, Menlo, monospace`,a.textAlign=`center`,a.fillStyle=n,a.fillText(t,128,37),a.fillStyle=`rgba(0, 0, 0, 0.6)`,a.fillRect(48,56,160,14),a.fillStyle=r>20/3?`#e04848`:`#ff9a3c`,a.fillRect(50,58,156*Math.max(0,r)/20,10),!e.material.map){let t=new Cd(i);t.colorSpace=As,e.material.map=t}e.material.map.needsUpdate=!0}var yy=40,by=12,xy=44,Sy=12,Cy=class{scene;models=new Map;constructor(e){this.scene=e}update(t,n,r,i,a,o,s,c=!1){let l=new Set,u=[];for(let e of t)l.add(e.id),u.push({p:e,d:s?Math.hypot(e.x-s.x,e.z-s.z):0});u.sort((e,t)=>e.d-t.d);let d=0,f=0;for(let{p:t,d:s}of u){let l=this.models.get(t.id)??this.create(t),u=t.invisUntil>i,p=t.alive&&!u&&!(c&&t.id===n)&&(s<=by||d<yy);p&&d++;let m=p&&t.id!==n&&s<xy&&f<Sy;if(m&&f++,l.group.visible=p,l.tag.visible=m,!p)continue;let h=r.get(t.id)??t;l.group.position.set(h.x+(t.x-h.x)*a,h.y+(t.y-h.y)*a,h.z+(t.z-h.z)*a);let g=t.yaw-l.group.rotation.y;g=Math.atan2(Math.sin(g),Math.cos(g)),l.group.rotation.y+=g*Math.min(1,o*15),l.head.rotation.x=t.pitch*.8;let _=Math.hypot(l.group.position.x-l.last.x,l.group.position.z-l.last.z);l.last.copy(l.group.position),l.walk+=_*3;let v=Math.min(1,_/Math.max(o,.001)/4)*.8,y=Math.sin(l.walk)*v;l.legs[0].rotation.x=y,l.legs[1].rotation.x=-y,l.arms[0].rotation.x=-y*.7;let b=(i+a-t.swingTick)/6;l.arms[1].rotation.x=b<1?Math.sin(b*Math.PI)*1.6+.3:y*.7,l.group.scale.y=t.sneaking?.88:1,l.flash.forEach((e,n)=>e.color.setHex(t.hurtTicks>0?16777215:l.colors[n])),Math.ceil(t.health)!==l.tagHealth&&(l.tagHealth=Math.ceil(t.health),vy(l.tag,t.name,e[t.team].css,t.health)),this.hold(l,t)}for(let e of this.models.keys())l.has(e)||this.remove(e)}clear(){for(let e of[...this.models.keys()])this.remove(e)}hold(e,t){let n=t.inv[t.selected],r=n?n.item:``;r!==e.itemKey&&(e.item&&e.arms[1].remove(e.item),e.item=n?p_(n.item,t.team):null,e.item&&(e.item.position.set(0,-.62,-.06),e.item.rotation.x=-Math.PI/2,e.arms[1].add(e.item)),e.itemKey=r)}create(t){let n=e[t.team],r=new Fu({color:n.color}),i=new Fu({color:zg}),a=new Fu({color:2763317}),o=new el,s=[_y(a,-.13,.72,.72),_y(a,.13,.72,.72)],c=[_y(i,-.37,1.38,.68,.22),_y(i,.37,1.38,.68,.22)],l=new W(new Dd(.5,.7,.28),r);l.position.y=1.07;for(let e of c){let t=new W(new Dd(.24,.24,.24),r);t.position.y=-.1,e.add(t)}let u=new el;u.position.y=1.42;let d=new W(new Dd(.44,.44,.44),i);d.position.y=.22;let f=new W(new Dd(.3,.07,.02),a);f.position.set(0,.24,-.225);let p=new W(new Dd(.46,.12,.46),new Fu({color:4862498}));p.position.y=.42,u.add(d,f,p);let m=new Ou(new mu({depthTest:!1}));m.scale.set(1.6,.5,1),m.position.y=2.25,vy(m,t.name,n.css,t.health),o.add(l,u,...s,...c,m),o.position.set(t.x,t.y,t.z),o.rotation.y=t.yaw,this.scene.add(o);let h={group:o,head:u,arms:c,legs:s,flash:[r,i],colors:[n.color,zg],tag:m,tagHealth:Math.ceil(t.health),item:null,itemKey:``,walk:0,last:o.position.clone()};return this.models.set(t.id,h),h}remove(e){let t=this.models.get(e);t&&this.scene.remove(t.group),this.models.delete(e)}},wy=[{dir:[1,0,0],shade:.8,corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],uv:[[0,0],[0,1],[1,1],[1,0]]},{dir:[-1,0,0],shade:.8,corners:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],uv:[[0,0],[0,1],[1,1],[1,0]]},{dir:[0,1,0],shade:1,corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],uv:[[0,0],[1,0],[1,1],[0,1]]},{dir:[0,-1,0],shade:.5,corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],uv:[[0,0],[1,0],[1,1],[0,1]]},{dir:[0,0,1],shade:.65,corners:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],uv:[[0,0],[0,1],[1,1],[1,0]]},{dir:[0,0,-1],shade:.65,corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],uv:[[0,0],[0,1],[1,1],[1,0]]}],Ty=[1,.8,.66,.52],Ey=.01;function Dy(e,t,n,r,i,a){let[o,s,c]=i.dir,l=[];for(let e=0;e<3;e++){if(i.dir[e]!==0)continue;let t=[0,0,0];t[e]=a[e]===1?1:-1,l.push(t)}let[u,d]=l,f=(i,a,l)=>+!!v(e.get(t+o+i,n+s+a,r+c+l)),p=f(u[0],u[1],u[2]),m=f(d[0],d[1],d[2]);return p&&m?3:p+m+f(u[0]+d[0],u[1]+d[1],u[2]+d[2])}function Oy(e,t,n,r){let i=[],a=[],o=[],s=[];for(let c=n*16;c<(n+1)*16;c++)for(let n=r*16;n<(r+1)*16;n++)for(let r=t*16;r<(t+1)*16;r++){let t=e.get(r,c,n);if(t===0||_(t)>=0)continue;let l=g(t),u=.94+((r*73856093^c*19349663^n*83492791)&7)/80,[d,f]=Pg(t),p=(d+Ey)/128,m=(d+16-Ey)/128,h=(f+Ey)/Ag,y=(f+16-Ey)/Ag;for(let t of wy){let[d,f,g]=t.dir;if(v(e.get(r+d,c+f,n+g))&&!(f===1&&l.height<1))continue;let _=i.length/3,b=t.corners.map(i=>l.height<1?0:Dy(e,r,c,n,t,i));for(let e=0;e<4;e++){let[s,d,f]=t.corners[e];i.push(r+s,c+d*l.height,n+f);let g=t.shade*u*Ty[b[e]];a.push(g,g,g),o.push(t.uv[e][0]?m:p,t.uv[e][1]?y:h)}b[0]+b[2]>b[1]+b[3]?s.push(_+1,_+2,_+3,_+1,_+3,_):s.push(_,_+1,_+2,_,_+2,_+3)}}if(s.length===0)return null;let c=new iu;return c.setAttribute(`position`,new Kl(i,3)),c.setAttribute(`color`,new Kl(a,3)),c.setAttribute(`uv`,new Kl(o,2)),c.setIndex(s),c.computeBoundingSphere(),c}var ky=5214176,Ay=12574965,jy={day:{top:5214176,horizon:12574965,sun:16774856,cloud:16777215,cloudOpacity:.85},sunset:{top:3753359,horizon:16752235,sun:16765562,cloud:16765626,cloudOpacity:.8},night:{top:462116,horizon:2240604,sun:14411519,cloud:7175336,cloudOpacity:.55}},My=16;function Ny(){let e=new Jd({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new sl(ky)},horizon:{value:new sl(Ay)}},vertexShader:`varying vec3 dir; void main() { dir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 horizon; varying vec3 dir;
      void main() {
        gl_FragColor = vec4(mix(horizon, top, pow(clamp(dir.y, 0.0, 1.0), 0.6)), 1.0);
        #include <colorspace_fragment>
      }`}),t=new W(new zd(250,24,12),e);t.renderOrder=-1;let n=new W(new Ld(28,28),new Fu({color:16774856,fog:!1,depthWrite:!1}));return n.position.set(90,170,-120),n.lookAt(0,0,0),t.add(n),{dome:t,material:e,sun:n}}var Py=class{mesh;base=[];m=new Ec;constructor(){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;for(let e=0;e<36;e++)this.base.push({x:t()*240,y:52+t()*4,z:t()*240-80,w:8+t()*14,d:6+t()*10});let n=new Fu({color:16777215,transparent:!0,opacity:.85});this.mesh=new id(new Dd(1,1,1),n,this.base.length)}update(e){this.base.forEach((t,n)=>{this.m.makeScale(t.w,1.5,t.d).setPosition((t.x+e*.6)%240-80,t.y,t.z),this.mesh.setMatrixAt(n,this.m)}),this.mesh.instanceMatrix.needsUpdate=!0}},Fy=class{scene=new ul;camera=new Tf(75,1,.05,400);gl;world=null;chunks=new Map;dirty=new Set;material=new Fu({vertexColors:!0,map:Rg()});outline;crack;skyInfo=Ny();sky=this.skyInfo.dome;clouds=new Py;fog=new ll(Ay,100,280);constructor(e){this.gl=new sg({antialias:!0}),this.gl.setPixelRatio(Math.min(devicePixelRatio,2)),e.appendChild(this.gl.domElement),this.scene.background=new sl(Ay),this.scene.fog=this.fog,this.camera.rotation.order=`YXZ`,this.scene.add(this.camera,this.sky,this.clouds.mesh);let t=new Fd(new Dd(1.002,1.002,1.002));this.outline=new xd(t,new ld({color:1118481})),this.crack=new W(new Dd(1.004,1.004,1.004),new Fu({color:0,transparent:!0,depthWrite:!1})),this.outline.visible=this.crack.visible=!1,this.scene.add(this.outline,this.crack),addEventListener(`resize`,()=>this.resize()),this.resize()}setSkyTheme(e){let t=jy[e]??jy.day;this.skyInfo.material.uniforms.top.value.setHex(t.top),this.skyInfo.material.uniforms.horizon.value.setHex(t.horizon),this.skyInfo.sun.material.color.setHex(t.sun),this.fog.color.setHex(t.horizon),this.scene.background=new sl(t.horizon);let n=this.clouds.mesh.material;n.color.setHex(t.cloud),n.opacity=t.cloudOpacity}setFov(e){Number.isFinite(e)&&(this.camera.fov=Math.max(30,Math.min(120,e)),this.camera.updateProjectionMatrix())}setWorld(e){for(let e of this.chunks.values())e.geometry.dispose(),this.scene.remove(e);this.chunks.clear(),this.dirty.clear(),this.world=e;for(let t=0;t<e.sy/16;t++)for(let n=0;n<e.sz/16;n++)for(let r=0;r<e.sx/16;r++)this.dirty.add(`${r},${t},${n}`)}setSpectator(e){this.scene.fog=e?null:this.fog}markBlock(e,t,n){for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)this.dirty.add(`${Math.floor((e+a)/16)},${Math.floor((t+r)/16)},${Math.floor((n+i)/16)}`)}showTarget(e,t=0){this.outline.visible=e!==null,this.crack.visible=e!==null&&t>0,e&&(this.outline.position.set(e.x+.5,e.y+.5,e.z+.5),this.crack.position.copy(this.outline.position),this.crack.material.opacity=t*.55)}render(e){let t=0;for(let e of this.dirty){if(t++>=My)break;this.dirty.delete(e),this.rebuild(e)}this.sky.position.copy(this.camera.position),this.clouds.update(e/1e3),this.gl.render(this.scene,this.camera)}rebuild(e){let t=this.chunks.get(e);t&&(t.geometry.dispose(),this.scene.remove(t),this.chunks.delete(e));let[n,r,i]=e.split(`,`).map(Number);if(!this.world||n<0||r<0||i<0)return;let a=Oy(this.world,n,r,i);if(!a)return;let o=new W(a,this.material);this.chunks.set(e,o),this.scene.add(o)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.gl.setSize(innerWidth,innerHeight)}},Iy=.7,Ly=class{ctx=null;master=null;noise=null;volume=Iy;unlock(){let e=this.context();e&&e.state===`suspended`&&e.resume().catch(()=>{})}setVolume(e){Number.isFinite(e)&&(this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume))}play(e,t=1){let n=Number.isFinite(t)?Math.max(0,Math.min(1,t)):1;if(n<=0||this.volume<=0)return;let r=this.context();r&&(r.state===`suspended`?r.resume().then(()=>{this.ctx===r&&this.schedule(r,e,n)}).catch(()=>{}):this.schedule(r,e,n))}context(){if(this.ctx)return this.ctx;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;try{let t=new e,n=t.createGain();n.gain.value=this.volume,n.connect(t.destination),this.ctx=t,this.master=n,this.noise=null}catch{this.ctx=null,this.master=null}return this.ctx}tone(e,t,n,r,i,a=`sine`,o){let s=this.master;if(!s)return;let c=e.createOscillator(),l=e.createGain();c.type=a,c.frequency.setValueAtTime(Math.max(20,t),n),o!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),n+r),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),n+Math.min(.015,r*.3)),l.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(l),l.connect(s),c.start(n),c.stop(n+r+.03),c.onended=()=>{c.disconnect(),l.disconnect()}}burst(e,t,n,r,i,a=`lowpass`,o=0){let s=this.master;if(!s)return;let c=e.createBufferSource();c.buffer=this.noiseBuffer(e);let l=e.createBiquadFilter();l.type=a,l.frequency.setValueAtTime(i,t);let u=e.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),t+Math.min(.01,n*.25)),u.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l),l.connect(u),u.connect(s),c.start(t,o),c.stop(t+n+.03),c.onended=()=>{c.disconnect(),l.disconnect(),u.disconnect()}}noiseBuffer(e){if(this.noise)return this.noise;let t=Math.max(1,Math.floor(e.sampleRate)),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=123456789;for(let e=0;e<t;e++)i=Math.imul(i,1664525)+1013904223|0,r[e]=(i>>>8)/8388608*.8-.4;return this.noise=n,n}schedule(e,t,n){let r=e.currentTime+.005,i=e=>e*n;switch(t){case`bed`:this.tone(e,660,r,.16,i(.09)),this.tone(e,440,r+.14,.24,i(.08));break;case`pickup`:this.tone(e,880,r,.07,i(.045)),this.tone(e,1320,r+.045,.09,i(.035));break;case`hit`:this.tone(e,170,r,.075,i(.1),`triangle`,85),this.burst(e,r,.05,i(.06),900,`lowpass`);break;case`crit`:this.tone(e,190,r,.075,i(.1),`triangle`,95),this.burst(e,r,.05,i(.06),1100,`lowpass`),this.tone(e,1400,r+.01,.09,i(.045),`triangle`,1600);break;case`hurt`:this.tone(e,330,r,.17,i(.075),`sawtooth`,150),this.tone(e,110,r,.09,i(.08),`triangle`,70);break;case`break`:this.burst(e,r,.14,i(.1),850,`bandpass`),this.tone(e,115,r,.09,i(.07),`triangle`,70);break;case`place`:this.tone(e,240,r,.045,i(.06),`triangle`,190),this.burst(e,r,.03,i(.035),1600,`lowpass`);break;case`explosion`:this.tone(e,90,r,.55,i(.16),`sine`,32),this.burst(e,r,.5,i(.14),420,`lowpass`),this.burst(e,r,.18,i(.07),1600,`bandpass`,.3);break;case`shoot`:this.tone(e,520,r,.14,i(.06),`triangle`,240),this.burst(e,r,.09,i(.05),2400,`highpass`);break;case`throw`:this.burst(e,r,.17,i(.055),1200,`bandpass`),this.tone(e,280,r,.18,i(.04),`sawtooth`,620);break;case`buy`:this.tone(e,660,r,.08,i(.055)),this.tone(e,990,r+.07,.12,i(.05));break;case`click`:this.tone(e,540,r,.026,i(.05),`square`);break;case`win`:this.tone(e,523,r,.16,i(.075),`triangle`),this.tone(e,659,r+.13,.16,i(.075),`triangle`),this.tone(e,784,r+.26,.16,i(.075),`triangle`),this.tone(e,1047,r+.39,.34,i(.085),`triangle`);break;case`lose`:this.tone(e,392,r,.2,i(.065),`triangle`),this.tone(e,330,r+.18,.2,i(.065),`triangle`),this.tone(e,262,r+.36,.22,i(.065),`triangle`),this.tone(e,196,r+.56,.34,i(.07),`triangle`);break;case`splash`:this.burst(e,r,.26,i(.09),1100,`bandpass`),this.tone(e,700,r,.09,i(.04),`sine`,380),this.tone(e,900,r+.08,.07,i(.03),`sine`,520);break;case`eat`:this.burst(e,r,.07,i(.07),800,`lowpass`),this.burst(e,r+.1,.07,i(.055),650,`lowpass`,.2);break;case`trap`:this.tone(e,180,r,.11,i(.07),`square`,160),this.tone(e,160,r+.14,.12,i(.06),`square`,140),this.burst(e,r,.05,i(.05),1200,`bandpass`);break;case`golem`:this.tone(e,110,r,.3,i(.1),`sawtooth`,68),this.tone(e,70,r,.22,i(.09),`triangle`,48);break;case`tower`:this.tone(e,130,r,.12,i(.1),`square`,60),this.burst(e,r,.07,i(.06),700,`lowpass`)}}},Ry=4.6,zy=.9,By=34,Vy=.75,Hy=.3,Uy={x:0,y:0,z:0},Wy=!1,Gy=`third`,Ky=!1,qy=!1,Jy={x:0,y:0,z:0},Yy=14,Xy=28,Zy=document.getElementById(`app`);if(!document.createElement(`canvas`).getContext(`webgl2`))throw Zy.innerHTML=`<p style="margin:40px;font:18px sans-serif;color:#fff">This game needs WebGL 2. Turn on hardware acceleration in your browser, or try another browser.</p>`,Error(`WebGL 2 is not available`);var Qy=new Fy(Zy),$y=new Cy(Qy.scene),eb=new tv(Qy.scene),tb=new ov(Qy.scene),nb=new _g(Qy.scene),rb=new mg(Qy.scene),ib=new kg(Qy.scene),ab=new bg(Qy.scene),J=new ev(Zy,e=>gx(e),e=>_x(e),()=>{X===`play`&&!J.inventoryOpen&&Y.lock()},(e,t)=>Cx(e,t),()=>{X===`play`&&!J.shopOpen&&Y.lock()}),ob=new gy(Zy),sb=new Ly,Y=new xv(Qy.gl.domElement,{onKey:bx,onPress:vx,onWheel:yx});window.addEventListener(`pointerdown`,()=>sb.unlock(),{once:!0}),window.addEventListener(`keydown`,()=>sb.unlock(),{once:!0}),Qy.gl.domElement.addEventListener(`mousedown`,()=>{X!==`play`||J.shopOpen||J.inventoryOpen||ub.open||Y.locked||Y.lock()});var cb=-1e9,lb=0;Y.onUnlock=()=>{X!==`play`||J.shopOpen||J.inventoryOpen||performance.now()-cb<1500||ex()};var ub=new jv(Zy,{status:()=>({phase:Z.phase,suddenDeath:Z.suddenDeath,tick:Z.tickCount,timeLeft:Z.timeLeft,map:Z.options.map,teamCount:Z.teamCount,beds:[...Z.beds],upgrades:Z.upgrades.map(e=>({...e,traps:[...e.traps]})),inMatch:X===`play`||X===`paused`||X===`over`,youId:Q?.id??null,players:Z.players.size,bots:[...Z.players.values()].filter(e=>e.bot!==null).length,purse:Q?{iron:Q.iron,gold:Q.gold,diamonds:Q.diamonds,emeralds:Q.emeralds}:null}),players:()=>[...Z.players.values()].map(e=>({id:e.id,name:e.name,team:e.team,bot:e.bot,mine:e===Q,persona:vn(Z,e).name,personaAbout:vn(Z,e).about,forced:bn(e),role:e.bot===null?null:jn(Z,e),health:e.health,alive:e.alive,eliminated:e.eliminated,kills:e.kills})),control:e=>fb(e),release:()=>pb(),give:e=>mb(e),giveItem:(e,t)=>gb(e,t),setResources:e=>_b(e),heal:()=>vb(),skill:()=>Z?.options.skill??60,setSkill:e=>{for(let t of Z.players.values())t.bot!==null&&(t.bot=e);Z.options.skill=e},setPersona:(e,t)=>{let n=Z.players.get(e);n&&(yn(n,t),An(Z))},clearPersonas:()=>{for(let e of Z.players.values())yn(e,null);An(Z)},addBot:e=>yb(e),skip:e=>bb(e),suddenDeath:()=>{Z.phase===`playing`&&Z.startSuddenDeath()},clearPlaced:()=>{Z.world.clearPlaced(),Z.changes.length=0,Qy.setWorld(Z.world)},setUpgrade:(e,t,n)=>xb(e,t,n),setTrap:(e,t,n)=>Sb(e,t,n),giveAllUpgrades:e=>Cb(e),resetUpgrades:e=>wb(e),setBed:(e,t)=>Tb(e,t),opened:()=>{X===`play`&&Y.locked&&Y.unlock()},closed:()=>{X===`play`&&!J.shopOpen&&!J.inventoryOpen&&Y.lock()}});function db(e){wv(e)&&(Ev(),ub.activate())}function fb(e){let t=Z.players.get(e);t&&(pb(),Q&&(Q.noGravity=!1),Db={you:Q,bot:t.bot},t.bot=null,Q=t,Xb())}function pb(){Db&&(Q&&(Q.noGravity=!1,Q.bot=Db.bot),Q=Db.you,Db=null,Q&&Xb())}function mb(e){Q&&(e===`build`?(je(Q.inv,`wool`,64),je(Q.inv,`obsidian`,8)):e===`diamonds`?(Q.diamonds=99,Q.emeralds=99):e===`gear`?(Q.armor=Math.max(Q.armor,.25),Q.armorItem=`iron_armor`,Q.permanentArmor=!0,je(Q.inv,`iron_sword`,1),je(Q.inv,`apple`,2),je(Q.inv,`fireball`,2),je(Q.inv,`water_bucket`,1),je(Q.inv,`ender_pearl`,1),je(Q.inv,`tnt`,2)):(Q.iron=120,Q.gold=99,je(Q.inv,`fireball`,4),je(Q.inv,`tnt`,2)))}var hb=0;function gb(e,t){if(!Q)return;let n=N[e];if(n.armor){Q.armor=Math.max(Q.armor,n.armor),Q.armorItem=e,Q.permanentArmor=!0;return}let r=!n.damage&&!n.tool&&!n.ranged;je(Q.inv,e,r?Math.max(1,Math.round(t)):1),n.tool&&!Q.tools.includes(e)&&Q.tools.push(e)}function _b(e){Q&&(Q.iron=Math.max(0,Math.round(e.iron)||0),Q.gold=Math.max(0,Math.round(e.gold)||0),Q.diamonds=Math.max(0,Math.min(99,Math.round(e.diamonds)||0)),Q.emeralds=Math.max(0,Math.min(99,Math.round(e.emeralds)||0)))}function vb(){Q&&Q.alive&&(Q.health=20)}function yb(e){if(!Z||Z.phase!==`playing`)return;let t=Math.max(0,Math.min(Z.teamCount-1,Math.floor(e)));Z.join(`Dev Bot ${++hb}`,Z.options.skill,t)}function bb(e){if(!Z||Z.phase!==`playing`)return;let t=Math.max(1,Math.round(e*20)),n=Z.tickCount;Z.tickCount=n+t;for(let e of Z.gens)e.next+=t,e.nextGold!==void 0&&(e.nextGold+=t);Z.forgeGems=Z.forgeGems.map(e=>e>n?e+t:e)}function xb(e,t,n){let r=Z.upgrades[e];if(!r)return;let i=$e.find(e=>e.id===t);if(!i)return;let a=Math.max(0,Math.min(i.max,Math.round(n)||0));if(t===`heal_pool`)r.healPool=a>0;else if(t===`sharpness`)r.sharpness=a>0;else if(t===`protection`)r.protection=a;else if(t===`haste`)r.haste=a;else if(t===`forge`){let t=r.forge;r.forge=a,a>=3?(t<3||Z.forgeGems[e]<=Z.tickCount)&&(Z.forgeGems[e]=Z.tickCount+(a>=4?30:60)*20):Z.forgeGems[e]=0}}function Sb(e,t,n){let r=Z.upgrades[e];r&&(n?!r.traps.includes(t)&&r.traps.length<3&&r.traps.push(t):r.traps=r.traps.filter(e=>e!==t))}function Cb(e){for(let t of $e)xb(e,t.id,t.max);for(let t of tt){let n=Z.upgrades[e];if(n.traps.length>=3)break;n.traps.includes(t.id)||n.traps.push(t.id)}}function wb(e){Z.upgrades[e]=Qe(),Z.forgeGems[e]=0}function Tb(e,t){if(Z.beds[e]!==t){if(t){Z.beds[e]=!0;for(let[t,n,i]of Z.bedCells(e))Z.setBlock(t,n,i,r+e)}else Z.bedDestroyed(e)}}var X=`menu`,Eb=null,Z,Q=null,Db=null,$=null,Ob=new Map,kb=null,Ab=0,jb=0,Mb={block:null,player:null,mob:null},Nb=0,Pb=0;function Fb(){if($)return;let e=Rt[Nb++%Rt.length];Z=new ca({teams:4,bots:0,map:e});for(let e of[`Rook`,`Vex`,`Moss`,`Pike`])Z.join(e,60);Lb(),Pb=performance.now()}var Ib=8e3;function Lb(){Qy.setWorld(Z.world),$y.clear(),eb.clear(),tb.clear(),nb.clear(),rb.clear(),ib.clear(),Ob.clear(),kb=null}function Rb(e){try{e?localStorage.setItem(ba,e):localStorage.removeItem(ba)}catch{}}function zb(e){$?.close(e),$=null}function Bb(e=``){typeof e!=`string`&&(e=``),X=`menu`,Q=null,Db=null,Ky=!1,qy=!1,Qy.setSpectator(!1),Y.unlock(),zb(`The room was closed.`),J.visible=!1,J.setCode(null),J.toggleShop(!1),J.toggleInventory(!1),Fb(),ob.start({play:Ub,host:Wb,join:Yb,dev:db,apply:Vb},e),Tv()&&!ub.hidden&&wv(Xv().name)&&ub.activate()}function Vb(e){Y.setOptions({sensitivity:e.sensitivity,invertY:e.invertY,keys:e.keys}),Qy.setFov(e.fov),Qy.setSkyTheme(e.skyTheme),sb.setVolume(e.volume)}function Hb(e,t){Lb(),J.clearLog(),Gy=`third`,Ky=!1,qy=!1,Qy.setSpectator(!1),Xb(),ob.hide(),J.visible=!0,J.toggleInventory(!1),J.toggleShop(!1),J.setHelp(!1),J.title(e,t,2500),J.message(`Move the mouse to look around`,`info`),X=`play`,ub.open?Y.unlock():Y.lock()}function Ub(e){Eb=e,zb(`The match was closed.`),Z=new ca({teams:e.teams,botsPerTeam:e.botsPerTeam,team:e.team,skill:e.skill,map:e.map,...Bv(e)}),Q=Z.start(e.name||`You`),J.setCode(null),Hb(`Protect your bed!`,`${Z.teamName(Q.team)} team · ${e.map}`)}function Wb(e){Eb=e,zb(`The room was closed.`),Rb(e.relay);let t=fa(),n=oo.hostLobby(t,{teams:e.teams,botsPerTeam:[...e.botsPerTeam],skill:e.skill,map:e.map,...Bv(e)},e.name||`You`,e.team);$=n,n.onLobby=()=>Kb(),n.onRematch=()=>{$===n&&n.room&&(Z=n.room,Q=Z.players.get(n.playerId)??null,J.setCode(n.code),Hb(`Rematch`,`Protect your bed!`))},n.onJoined=e=>{X===`play`&&J.message(e,`info`)},n.onClosed=e=>{$===n&&($=null,Bb(e))},n.setVisible(document.visibilityState===`visible`),X=`lobby`,J.visible=!1,J.setCode(null),J.toggleInventory(!1),J.toggleShop(!1),Kb()}function Gb(){let e=$,t=e?.lobby;if(!e||!t)return;let n=t.players.find(t=>t.id===e.playerId);if(!n)return;let r=e.startMatch();r&&(Eb={...Eb??Xv(),name:n.name,teams:t.settings.teams,botsPerTeam:[...t.settings.botsPerTeam],team:n.team,skill:t.settings.skill,map:r.options.map,relay:Eb?.relay??``,...Vv(t.settings)},Z=r,Q=r.players.get(e.playerId)??null,J.setCode(e.code),Hb(`Room ${e.code}`,`Protect your bed!`))}function Kb(){let e=$,t=e?.lobby;e&&t&&(X=`lobby`,J.toggleInventory(!1),J.toggleShop(!1),ob.lobby(t,e.playerId,{start:Gb,leave:qb,change:t=>e.updateLobby(t),ready:t=>e.setReady(t),setTeam:t=>e.setTeam(t),vote:t=>e.voteMap(t),kick:t=>e.kickPlayer(t),password:t=>e.setPassword(t)}))}function qb(){let e=$;$=null,e?.close(e.owner?`The host left the room.`:void 0),Bb()}function Jb(e=`The host's tab closed or stopped answering, so the match stopped.`){X!==`menu`&&X!==`connecting`&&X!==`lobby`&&X!==`over`&&X!==`lost`&&(X=`lost`,Ky=!1,Qy.setSpectator(!1),Y.unlock(),J.toggleShop(!1),J.toggleInventory(!1),J.visible=!1,ob.hostLost(e,qb))}function Yb(e,t,n=``){Eb=e,zb(`The room was closed.`),Rb(e.relay),X=`connecting`,J.visible=!1,J.setCode(null),ob.connecting(t,()=>{let e=$;$=null,e?.close(),Bb()});let r=oo.join(t,e.name||`Player`,e.team,n);$=r,r.onLobby=()=>Kb(),r.onJoined=e=>{X===`play`&&J.message(e,`info`)},r.onReady=()=>{$===r&&r.room&&(Z=r.room,Q=Z.players.get(r.playerId)??null,J.setCode(r.code),Hb(Q?`${Z.teamName(Q.team)} team`:`Joined`,`Protect your bed!`))},r.onClosed=(e,t)=>{$===r&&($=null,t&&(X===`play`||X===`paused`)?Jb(e):Bb(e))},r.onHostLost=()=>{$===r&&Jb()},r.setVisible(document.visibilityState===`visible`),r.lobby&&Kb()}function Xb(){Q&&(Y.yaw=Q.yaw,Y.pitch=0)}function Zb(){Q&&(Ky=!0,qy=!1,Jy.x=Q.x,Jy.y=Q.y+1.6,Jy.z=Q.z,Y.yaw=Q.yaw,Y.pitch=-.5,Wy=!1,Qy.setSpectator(!0),J.message(`Spectating · WASD fly · Space/Shift up/down · X leave`,`info`))}function Qb(e=!1){Ky=!1,e&&(qy=!0),Qy.setSpectator(!1),Wy=!1}function $b(){!Q||!Q.eliminated?(Ky&&Qb(),qy=!1):X===`play`&&!Ky&&!qy&&Zb()}function ex(){X===`play`&&(X=`paused`,Y.unlock(),J.toggleShop(!1),J.toggleInventory(!1),ob.pause({resume:tx,restart:()=>Eb&&Ub(Eb),menu:Bb,view:Gy,setView:e=>{Gy=e,Wy=!1}}))}function tx(){X===`paused`&&(ob.hide(),X=`play`,Y.lock())}window.addEventListener(`blur`,()=>{X===`play`&&!$&&ex()});var nx=!1;window.addEventListener(`keydown`,e=>{e.code!==`Tab`||X!==`play`||ub.open||e.ctrlKey||e.metaKey||e.altKey||(e.preventDefault(),!e.repeat&&(J.shopOpen?J.cycleTab(e.shiftKey?-1:1):nx=!0))},!0),window.addEventListener(`keyup`,e=>{e.code===`Tab`&&(nx=!1)}),window.addEventListener(`blur`,()=>nx=!1),document.addEventListener(`visibilitychange`,()=>$?.setVisible(document.visibilityState===`visible`)),window.addEventListener(`beforeunload`,()=>{$?.owner&&$.close(`The host closed the tab. The room is closed.`)});function rx(){if($)return ix();let e=new Map;for(let t of Z.players.values())Ob.set(t.id,{x:t.x,y:t.y,z:t.z}),e.set(t.id,t.alive);if(Q){let e=X===`play`&&(J.shopOpen||J.inventoryOpen||ub.open);Q.input=X===`play`&&!e?Y.moveInput():{...Pe,yaw:Y.yaw,pitch:Y.pitch},X===`play`&&!e&&lx(Q)}Z.tick(),ax(e),cx(),$b(),Q&&J.update(Z,Q,kb?kb.ticks/kb.need:0,Ky,nx&&!J.shopOpen),Z.phase===`over`&&(X===`menu`||X===`connecting`?Fb():Q&&X!==`over`&&ox(Q))}function ix(){let e=$;if(!e?.room)return;Z!==e.room&&(Z=e.room,Q=Z.players.get(e.playerId)??null,Lb(),Xb());let t=new Map;for(let e of Z.players.values())t.set(e.id,e.alive),Ob.set(e.id,{x:e.x,y:e.y,z:e.z});if(Q){let e=X===`play`&&(J.shopOpen||J.inventoryOpen||ub.open);Q.input=X===`play`&&!e?Y.moveInput():{...Pe,yaw:Y.yaw,pitch:Y.pitch},X===`play`&&!e&&lx(Q)}Q?e.step(Q.input,Q.selected):e.step(Pe,0);let n=e.nextSnapshot();n&&(va(Z,n),Q=Z.players.get(e.playerId)??null),e.consumeRefresh()&&Qy.setWorld(Z.world),Q?(ax(t),cx(),$b(),J.update(Z,Q,kb?kb.ticks/kb.need:0,Ky,nx&&!J.shopOpen),Z.phase===`over`&&X!==`over`&&X!==`menu`&&ox(Q)):(J.message(`You are no longer in this match.`,`error`),Bb())}function ax(t){for(let n of Z.players.values()){let r=Ob.get(n.id);r&&(Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z)>4&&Ob.set(n.id,{x:n.x,y:n.y,z:n.z}),t.get(n.id)&&!n.alive&&(ab.burst(r.x,r.y+1,r.z,e[n.team].color,30,4,.16,.8),n===Q&&J.title(`You died`,n.eliminated?`Your bed is gone: you are out`:`Respawning in 3 seconds`,2500)),n===Q&&t.get(n.id)===!1&&n.alive&&Xb())}}function ox(e){X=`over`,Ky=!1,Qy.setSpectator(!1),Y.unlock(),J.toggleShop(!1),J.toggleInventory(!1);let t=[...Z.players.values()].filter(t=>t!==e).filter(t=>t.kills>e.kills).reduce((e,t)=>!e||t.kills>e.kills?{name:t.name,kills:t.kills}:e,null);ob.end({won:Z.winner===e.team,winnerName:Z.winner===null?null:`${Z.teamName(Z.winner)} team`,kills:e.kills,bedsBroken:e.bedsBroken,damageDealt:Math.round(e.damageDealt),seconds:Math.min(Z.tickCount,Z.matchTicks)/20,teamCount:Z.teamCount,bestKills:t,id:`${Date.now()}-${Z.tickCount}-${e.id}`,again:sx,menu:Bb})}function sx(){let e=$;if(Eb){if(!e)Ub(Eb);else if(e.room&&e.room.phase===`over`){if(e.owner){let t=e.rematch();if(!t)return;Z=t,Q=t.players.get(e.playerId)??null,J.setCode(e.code),Hb(`Rematch`,`Protect your bed!`)}else e.requestRematch(),J.message(`Rematch requested from the host`,`info`)}}}function cx(){for(let e of Z.events)!Q||e.to!==void 0&&e.to!==Q.id||(J.message(e.text,e.kind,e.parts),e.sound&&sb.play(e.sound),e.kind===`win`&&Q&&sb.play(Z.winner!==null&&Z.winner===Q.team?`win`:`lose`),(e.text.includes(`It's a Trap!`)||e.text.includes(`trap: you are slowed`)||e.text.includes(`trap: your mining is slowed`))&&sb.play(`trap`,.8),e.text.includes(`Iron golem summoned`)&&sb.play(`golem`,.7),e.text.includes(`Pop-up tower placed`)&&sb.play(`tower`,.7),e.text.includes(`Water placed`)&&sb.play(`splash`,.6),e.kind===`bed`&&J.title(e.text.startsWith(Z.teamName(Q.team))?`Your bed was destroyed!`:`Bed destroyed!`,e.text,2500));let e=(e,t,n,r)=>{if(!Q)return 0;let i=Math.hypot(e-Q.x,t-(Q.y+1),n-Q.z);return i>=r?0:1-i/r};for(let t of Z.hits){let n=Z.players.get(t.target);if(n){ab.burst(n.x,n.y+1.2,n.z,13114910,8,2.5,.09),t.crit&&ab.burst(n.x,n.y+1.4,n.z,16767050,10,3.5,.07);let r=e(n.x,n.y,n.z,36);r>0&&sb.play(t.crit?`crit`:t.target===Q?.id?`hurt`:`hit`,.25+r*.55)}Q&&t.by===Q.id&&J.hitMarker(t.crit),Q&&t.target===Q.id&&J.hurt()}for(let t of Z.changes)if(Qy.markBlock(t.x,t.y,t.z),t.before!==0&&t.after===0){if(ab.burst(t.x+.5,t.y+.5,t.z+.5,g(t.before).color,16,3),t.before!==r&&t.before!==r+1&&t.before!==r+2&&t.before!==r+3){let n=e(t.x+.5,t.y+.5,t.z+.5,28);n>0&&sb.play(`break`,.2+n*.55)}}else if(t.before===0&&t.after!==0){let n=e(t.x+.5,t.y+.5,t.z+.5,24);n>0&&sb.play(`place`,.15+n*.5)}for(let t of Z.blasts){ab.burst(t.x,t.y,t.z,16752688,30,8,.24,1);let n=e(t.x,t.y,t.z,60);n>0&&sb.play(`explosion`,.3+n*.6)}Z.blasts.length=0;for(let e of Z.pickups)ab.burst(e.x,e.y+.1,e.z,xg[e.kind],9,2.4,.085,.25),Q&&e.by===Q.id&&sb.play(`pickup`);Z.events.length=Z.hits.length=Z.changes.length=Z.pickups.length=0}function lx(e){let t=Mb.block;if(Y.buttons.has(0)&&t&&!Mb.player&&!Mb.mob&&ux(e,t)){let n=Z.world.get(t.x,t.y,t.z),r=gt(Z,e,n);Number.isFinite(r)?(kb&&kb.x===t.x&&kb.y===t.y&&kb.z===t.z&&kb.need===r||(kb={x:t.x,y:t.y,z:t.z,ticks:0,need:r}),kb.ticks%6==0&&(e.swingTick=Z.tickCount),++kb.ticks>=r&&(fx(e,t.x,t.y,t.z),kb=null)):(Z.tickCount>=Ab&&(Z.say(`Obsidian needs a pickaxe: the shop sells them`,`error`,e.id),Ab=Z.tickCount+100),kb=null)}else kb=null;Y.buttons.has(2)&&++jb%4==0&&dx(e)}function ux(e,t){let n=_(Z.world.get(t.x,t.y,t.z));return n>=0?n!==e.team:mt(Z,t.x,t.y,t.z)}function dx(e){let t=Mb.block,n=t?_t(Z,t.x,t.y,t.z):null;if(n){n.team===e.team?vt(Z,e,n.kind)?Sx(!0,n.kind):J.message(`Too far from the chest`,`error`):J.message(n.kind===`team`?`That team chest belongs to another team`:`That ender chest belongs to another team`,`error`);return}let r=t?Xt(Z.map,t.x,t.y,t.z):-1;if(r>=0){r===e.team&&xx(!0);return}let i=e.inv[e.selected];if(i){if(Ne(i.item,e.team)!==null)t&&px(t.x+t.face[0],t.y+t.face[1],t.z+t.face[2]);else if(N[i.item].heal||N[i.item].use||N[i.item].ranged){let t=N[i.item];t.ranged?sb.play(`shoot`,.8):t.heal||t.use===`speed`||t.use===`jump`||t.use===`invisibility`||t.use===`milk`?sb.play(`eat`,.7):t.use===`tnt`?sb.play(`place`,.7):t.use!==`water`&&t.use!==`tower`&&t.use!==`golem`&&sb.play(`throw`,.8),$?$.use():Tt(Z,e)}}}function fx(e,t,n,r){$?$.breakBlock(t,n,r):bt(Z,e,t,n,r)}function px(e,t,n){$?$.place(e,t,n):Q&&pt(Z,Q,e,t,n)}function mx(e,t){$?$.hit(t):xt(Z,e,t)}function hx(e,t){$?$.hitMob(t):Ct(Z,e,t)}function gx(e){$?($.buy(e),sb.play(`click`,.6)):Q&&Ot(Z,Q,e)&&sb.play(`buy`)}function _x(e){$?$.upgrade(e):Q&&kt(Z,Q,e)}function vx(e){X!==`play`||!Q?.alive||J.shopOpen||J.inventoryOpen||ub.open||(e===0&&(Q.swingTick=Z.tickCount,Mb.mob?hx(Q,Mb.mob.id):Mb.player&&mx(Q,Mb.player.id)),e===2&&(jb=0,dx(Q)))}function yx(e){X===`play`&&Q&&!ub.open&&(Q.selected=(Q.selected+e+9)%9)}function bx(e){if(e===`F8`&&Tv()){ub.toggle();return}if(e===`Escape`&&ub.open){ub.hide();return}if(ub.open)return;if(e===`KeyF`&&X!==`menu`&&(document.fullscreenElement?(cb=performance.now(),document.exitFullscreen()):document.documentElement.requestFullscreen().catch(()=>{})),e===`KeyV`&&X===`play`&&Q?.alive){Gy=Gy===`third`?`first`:`third`,Wy=!1,J.message(Gy===`first`?`First person view`:`Third person view`,`info`);return}if(e===`KeyX`&&X===`play`&&Q?.eliminated){Ky?(Qb(!0),J.message(`Spectator camera off · X to fly again`,`info`)):Zb();return}if(X===`over`&&e===`Enter`&&Eb){sx();return}if(e===`KeyE`&&X===`play`&&Q?.alive&&!J.shopOpen){Sx(!J.inventoryOpen);return}if(e===`Escape`&&X===`play`&&J.inventoryOpen){Sx(!1);return}if((e===`Escape`||e===`KeyP`)&&X===`play`){ex();return}if(X!==`play`||!Q)return;let t=/^Digit([1-9])$/.exec(e);if(t){let e=Number(t[1])-1;if(J.shopOpen){let t=J.quickOffer(e);t>=0&&gx(t)}else Q.selected=e}else J.shopOpen&&(e===`ArrowLeft`||e===`ArrowRight`)?J.cycleTab(e===`ArrowLeft`?-1:1):e===`KeyH`&&J.setHelp(!J.helpVisible)}function xx(e){e&&J.toggleInventory(!1),J.toggleShop(e),sb.play(`click`,.6),e?Y.unlock():X===`play`&&!J.inventoryOpen&&Y.lock()}function Sx(e,t=null){e&&J.toggleShop(!1),J.toggleInventory(e,t),sb.play(`click`,.6),e?Y.unlock():X===`play`&&!J.shopOpen&&Y.lock()}function Cx(e,t){Q&&($?$.move(e,t):yt(Z,Q,e,t))}function wx(e,t,n){Mb={block:Ze(Z.world,t,n,5),player:null,mob:null};let r=Math.min(re,Mb.block?.distance??1/0);for(let i of Z.players.values()){if(!i.alive||i.team===e.team||i.invisUntil>Z.tickCount)continue;let a=Xe(t,n,Re(i.x,i.y,i.z,i.sneaking),r);a&&(r=a.distance,Mb.player=i)}for(let i of Z.mobs){if(i.team===e.team)continue;let a=Xe(t,n,St(i),r);a&&(r=a.distance,Mb.player=null,Mb.mob=i)}}var Tx=performance.now(),Ex=0;function Dx(e){requestAnimationFrame(Dx);let t=Math.min(e-Tx,120);Ex+=t,Tx=e;let n=ub.cheats.frozen;Z.botsAsleep=ub.cheats.botsAsleep,aa(Z,Q,ub.cheats.flight),X===`menu`&&!$&&!n&&e-Pb>Ib&&Fb();let r=X===`play`||X===`menu`||X===`connecting`||X===`paused`&&$!==null;for(;Ex>=50&&!n;)r&&rx(),Ex-=50;n&&(Ex=0);let i=$&&!$.authority?$.alpha:r?Ex/50:1;if(Q){let e=Ob.get(Q.id)??Q,n=e.x+(Q.x-e.x)*i,r=e.y+(Q.y-e.y)*i,a=e.z+(Q.z-e.z)*i,o=[n,r+ze(Q.sneaking),a],s=qe(Y.yaw,Y.pitch);if(Qy.setSpectator(Ky),Ky){if(X===`play`){let e=Y.moveInput(),[n,r]=Ke(Y.yaw),i=(e.sprint?Xy:Yy)*t/1e3;Jy.x+=(n*e.forward-r*e.strafe)*i,Jy.z+=(r*e.forward+n*e.strafe)*i,Jy.y+=(+!!e.jump-!!e.sneak)*i}Qy.camera.position.set(Jy.x,Jy.y,Jy.z),Qy.camera.rotation.set(Y.pitch,Y.yaw,0)}else if(Gy===`first`)Qy.camera.position.set(o[0],o[1],o[2]),Qy.camera.rotation.set(Y.pitch,Y.yaw,0);else if(ub.cheats.freecam){let e=Y.moveInput(),[t,n]=Ke(Y.yaw),r=.6;Uy.x+=(t*e.forward-n*e.strafe)*r,Uy.z+=(n*e.forward+t*e.strafe)*r,Uy.y+=(e.jump?r:0)-(e.sneak?r:0),Wy=!1,Qy.camera.position.set(Uy.x,Uy.y,Uy.z),Qy.camera.rotation.set(Y.pitch,Y.yaw,0)}else{let e=Ze(Z.world,o,[-s[0],-s[1],-s[2]],5),n=e?Math.max(zy,e.distance-.4):Ry,r=[o[0]-s[0]*n,o[1]-s[1]*n,o[2]-s[2]*n],i=Math.hypot(r[0]-Uy.x,r[1]-Uy.y,r[2]-Uy.z),a=Math.hypot(Uy.x-o[0],Uy.y-o[1],Uy.z-o[2])*n||1,c=((Uy.x-o[0])*(r[0]-o[0])+(Uy.y-o[1])*(r[1]-o[1])+(Uy.z-o[2])*(r[2]-o[2]))/a;if(!Wy||i>12||c<.5)Uy.x=r[0],Uy.y=r[1],Uy.z=r[2],Wy=!0;else{let e=Math.min(By*t/1e3,Vy,i)/(i||1);Uy.x+=(r[0]-Uy.x)*e,Uy.y+=(r[1]-Uy.y)*e,Uy.z+=(r[2]-Uy.z)*e}let l=Math.hypot(Uy.x-o[0],Uy.y-o[1],Uy.z-o[2]);if(l>.001){let e=[(Uy.x-o[0])/l,(Uy.y-o[1])/l,(Uy.z-o[2])/l],t=Ze(Z.world,o,e,l+.05);t&&(l=Math.max(.25,t.distance-Hy),Uy.x=o[0]+e[0]*l,Uy.y=o[1]+e[1]*l,Uy.z=o[2]+e[2]*l)}Qy.camera.position.set(Uy.x,Uy.y,Uy.z),Qy.camera.rotation.set(Y.pitch,Y.yaw,0)}Q.alive&&!Ky?wx(Q,o,s):Mb={block:null,player:null,mob:null},Qy.showTarget(Mb.player||Mb.mob?null:Mb.block,kb?kb.ticks/kb.need:0)}else{let t=e/1e3/20,n=Z.world.sx/2,r=Z.world.sz/2,i=Z.world.sx*.56;Qy.camera.position.set(n+Math.cos(t)*i,Z.world.sy-6,r+Math.sin(t)*i),Qy.camera.lookAt(n,Z.map.middle[1]+4,r),Qy.showTarget(null)}let a=X===`play`&&!J.shopOpen&&!J.inventoryOpen&&!ub.open&&!Y.locked;a?lb===0&&(lb=e):lb=0,J.setLookHint(a&&e-lb>500);for(let e of Z.projectiles)e.kind===`fireball`&&ab.burst(e.x,e.y,e.z,16757575,1,.3,.14,.1);let o=Q?.id??-1;$y.update(Z.players.values(),o,Ob,Z.tickCount,i,t/1e3,Qy.camera.position,Gy===`first`),eb.update(Z.mobs),tb.update(Z.projectiles),nb.update(Z.drops,e/1e3),rb.update(Z),ib.update(Z),ab.update(t/1e3),ub.live(e),Qy.render(e)}Vb(Xv()),Bb(),requestAnimationFrame(Dx);