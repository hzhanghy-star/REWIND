/* Rewind: step-by-step setup flow (add-on).
   Load AFTER the main script:  <script src="setup.js"></script>  (right before </body>) */
(()=>{
Object.assign(P,{
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5-6"/>',
cook:'<path d="M6 13.9A4 4 0 0 1 7 6a5 5 0 0 1 10 0 4 4 0 0 1 1 7.9V20H6z"/><path d="M6 17h12"/>',
film:'<rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
ban:'<circle cx="12" cy="12" r="10"/><path d="M4.9 4.9l14.2 14.2"/>'});

const css=`.sp{display:flex;gap:5px;margin:0 0 16px}.sp i{flex:1;height:5px;border-radius:3px;background:var(--line);transition:background .3s}
.sp i.on{background:linear-gradient(90deg,var(--p),var(--p2))}
.suh{border-radius:28px;padding:20px;color:#1f1535;box-shadow:var(--sh1);border:1px solid rgba(31,21,53,.05)}
.suh .ri{margin-bottom:14px}.suh h1{font-size:25px;margin:0 0 6px}.suh p{font-size:14px;opacity:.75;line-height:1.5}
.fl{display:block;font-size:13px;font-weight:500;margin:20px 0 2px}
.chw{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ch{padding:10px 16px;border-radius:20px;background:var(--soft);border:1px solid var(--line);font-size:14px;transition:background .2s}
.ch:hover{background:var(--c4)}.ch[aria-pressed=true]{background:var(--dk);color:#fff;border-color:transparent}
.sw{width:46px;height:46px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--line),var(--sh1);display:grid;place-items:center;color:#1f1535;transition:box-shadow .15s}
.sw[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--dk)}
.tg{border-radius:24px;padding:14px 14px 16px;min-height:112px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;text-align:left;color:#1f1535;font-size:15px;font-weight:500;box-shadow:var(--sh1);border:1px solid rgba(31,21,53,.06);transition:box-shadow .15s,transform .15s}
.tg:active{transform:scale(.98)}.tg[aria-pressed=true]{box-shadow:0 0 0 2px #1f1535,0 8px 18px rgba(31,21,53,.15)}
.tg .tr{display:flex;justify-content:space-between;width:100%}
.sf{position:sticky;bottom:0;margin:18px -20px -28px;padding:14px 20px 28px;background:var(--surf);border-top:1px solid var(--line)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const YR=new Date().getFullYear(),Y='inputmode="numeric" maxlength="4"';
const D=()=>s.su.d,has=(k,v)=>(D()[k]||[]).includes(v);
const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const F=(k,l,ph,x='')=>`<label class="fl" for="su-${k}">${l}</label><input type="text" id="su-${k}" data-su="${k}" value="${E(D()[k])}" placeholder="${ph}" ${x}>`;
const L=l=>`<span class="fl">${l}</span>`;
const C=(k,o,one)=>`<div class="chw">${o.map(x=>`<button class="ch" data-a="${one?'su-one':'su-chip'}" data-v="${k}|${x}" aria-pressed="${one?D()[k]===x:has(k,x)}">${x}</button>`).join('')}</div>`;
const SV=[['Spotify','#1DB954','--c3'],['Apple Music','linear-gradient(135deg,#fa2d48,#ff7a8a)','--c0']];
const SW=[['Blue','#8ec5f0'],['Purple','#b79cf0'],['Pink','#f6a7c9'],['Red','#e5707a'],['Yellow','#f6d365'],['Green','#9ad88a'],['Orange','#f5a65b'],['White','#f4efe6']];

const SUS=[
{ic:'users',bg:'--c4',t:'Let’s start with them',h:'Just the basics. You can change anything later.',
 b:()=>F('name','Their name','e.g. Joe')+F('born','Year they were born','e.g. 1944',Y)+L('How are you connected?')+C('rel',['Parent','Grandparent','Spouse','Friend','Client'],1)},
{ic:'globe',bg:'--c2',t:'Where they’re from',h:'Place and language bring back the right songs.',
 b:()=>F('grew','Where did they grow up?','Town or city, country')+L('What languages do they speak?')+C('langs',['English','Spanish','French','Mandarin','Cantonese','Punjabi','Hindi','Italian','Portuguese','Polish','Tagalog','Arabic'])+F('langx','Another language','Type here')},
{ic:'music',bg:'--c0',t:'The music they love',h:'Names are enough. Not sure? Leave it blank and we’ll look at the years they were young.',
 b:()=>L('Favourite artists')+C('artists',['Frank Sinatra','Ella Fitzgerald','The Beatles','Elvis Presley','Louis Armstrong','Patsy Cline','Nat King Cole','Judy Garland'])+F('artistsTxt','More artists','Separate with commas')+F('wedding','Wedding song','Song title')+F('radio','Radio stations','e.g. CBC Radio, 680 News')},
{ic:'clock',bg:'--c1',t:'Moments that mattered',h:'Rough years are fine. We use them to find songs from those times.',
 b:()=>F('grad','When did they graduate?','Year',Y)+F('wed','When did they marry?','Year',Y)+F('kids','When did they have children?','Year of the first child',Y)},
{ic:'heart',bg:'--c3',t:'Things they love',h:'Pick as many as you like. These shape the visuals and the memory prompts.',
 b:()=>L('Colours')+`<div class="chw">${SW.map(c=>`<button class="sw" data-a="su-chip" data-v="colors|${c[0]}" aria-pressed="${has('colors',c[0])}" aria-label="${c[0]}" style="background:${c[1]}">${has('colors',c[0])?I('check',18):''}</button>`).join('')}</div>`
  +L('Flowers')+C('flowers',['Roses','Lilacs','Tulips','Daisies','Lavender','Peonies'])+L('Foods')+C('foods',['Apple pie','Fish and chips','Pasta','Soup','Tea and biscuits','Fresh bread'])+L('Scents')+C('scents',['Fresh bread','Lavender','Rain','Pine','Coffee','Cut grass','Vanilla'])},
{ic:'leaf',bg:'--c0',t:'Their everyday life',h:'Did they spend time on any of these?',
 b:()=>`<div class="g2" style="margin-top:16px">${[['Gardened','leaf','--c3'],['Cooked','cook','--c1'],['Danced','music','--c0'],['Morning radio','radio','--c2']].map(x=>{const on=has('does',x[0]);return `<button class="tg" data-a="su-chip" data-v="does|${x[0]}" aria-pressed="${on}" style="background:var(${x[2]})"><span class="tr"><span class="ri">${I(x[1],22)}</span><span class="ck" data-on="${on}">${on?I('check',14):''}</span></span>${x[0]}</button>`}).join('')}</div>`+F('more','Anything else they did every day?','e.g. Sunday walks')},
{ic:'film',bg:'--c2',t:'What they enjoy',h:'Movies, shows and hobbies make good conversation starters.',
 b:()=>F('movies','Favourite movies','e.g. Casablanca')+F('shows','Favourite TV shows','e.g. The Ed Sullivan Show')+F('hobbies','Hobbies','e.g. Knitting, cards, fishing')},
{ic:'ban',bg:'--c1',t:'What to avoid',h:'We’ll keep these out of every playlist and memory prompt.',
 b:()=>F('avSongs','Songs to avoid','Song titles')+F('avMem','Memories to avoid','e.g. The old house')+L('Topics to avoid')+C('avTopics',['Hospitals','War','Losing a loved one','Loud or sudden sounds','Being left alone'])},
{ic:'music',bg:'--c4',t:'Connect your music',h:'Link a music service so songs can play. Optional, and you can do it later.',
 b:()=>`<div style="margin-top:16px">${SV.map(x=>{const on=has('svc',x[0]);return `<button class="pc" data-a="su-svc" data-v="${x[0]}" style="background:var(${x[2]});box-shadow:var(--sh1)"><span class="av2" style="background:${x[1]};color:#fff">${I('music',24)}</span><div><b>${x[0]}</b><span>${on?'Connected':'Tap to connect'}</span></div><i class="ck" data-on="${on}">${on?I('check',14):''}</i></button>`}).join('')}</div><p class="mut" style="line-height:1.5">Demo only. These buttons don’t link a real account yet.</p>`}];

function suView(){const i=s.su.step,n=SUS.length,t=SUS[i];
return `<div class="top"><button class="ic" data-a="su-back" aria-label="Back">${I('back')}</button><span class="mut">Step ${i+1} of ${n}</span>${i?'<button class="btn" data-a="su-skip" style="padding:8px 14px">Skip</button>':'<span style="width:40px"></span>'}</div>
<div class="sp">${SUS.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>
<div class="suh" style="background:var(${t.bg})"><span class="ri">${I(t.ic,24)}</span><h1>${t.t}</h1><p>${t.h}</p></div>
${t.b()}
<div class="sf"><button class="blk" data-a="su-next">${i===n-1?'Finish setup':'Continue'}</button></div>`}

function suDone(){const d=D(),b=+d.born,n=(d.name||'').trim()||'your person',R=[];
const add=(ic,t,v)=>{if(v)R.push(`<div class="dev"><span class="ic">${I(ic,20)}</span><div><b>${t}</b><span class="mut">${E(v)}</span></div></div>`)};
const art=[...(d.artists||[]),...(d.artistsTxt||'').split(',').map(x=>x.trim())].filter(Boolean);
if(b>1900)add('music','Songs we’ll start from',`${b+13} to ${b+28}, their teens and twenties`);
add('heart','Wedding song',d.wedding);add('music','Music service',(d.svc||[]).join(', '));add('globe','Languages',[...(d.langs||[]),d.langx].filter(Boolean).join(', '));
add('users','Favourite artists',art.join(', '));add('leaf','Loved doing',(d.does||[]).join(', '));
add('ban','Keeping away from',[...(d.avTopics||[]),d.avSongs,d.avMem].filter(Boolean).join(', '));
return `<div class="top"><button class="ic" data-a="su-back" aria-label="Back">${I('back')}</button><span class="mut">All done</span><span style="width:40px"></span></div>
<div class="sp">${SUS.map(()=>'<i class="on"></i>').join('')}</div>
<div class="suh" style="background:var(--c3)"><span class="ri">${I('check',24)}</span><h1>Rewind is ready for ${E(n)}</h1><p>We’ll start with the most personal songs, then familiar ones, then a few new ones to try.</p></div>
<div class="card" style="margin-top:14px">${R.join('')||'<p class="mut">No details yet. You can add them any time.</p>'}</div>
<div class="sf"><button class="blk" data-a="su-finish">Open Rewind</button></div>`}

function suFin(){const d=D(),b=+d.born,n=(d.name||'').trim()||'New person';
s.pts.push({n,age:b>1900?YR-b:'–',rel:d.rel||'Family'});s.pt=s.pts.length-1;s.prof=s.prof||{};s.prof[s.pt]=d;
const ar=[...(d.artists||[]),...(d.artistsTxt||'').split(',')].map(x=>x.trim().toLowerCase()).filter(Boolean);
s.songs.forEach(x=>{if(ar.some(a=>x.a.toLowerCase().includes(a)))x.tier=1});
const w=(d.wedding||'').trim();
if(w){let f=s.songs.find(x=>x.t.toLowerCase()===w.toLowerCase());if(!f){f={id:Date.now(),t:w,a:'Wedding song',mood:'Loving',tier:1,st:'Their wedding song.'};s.songs.push(f)}f.tier=1;
 s.caps.push({sid:f.id,by:'You',story:'Their wedding song'+(d.wed?', '+d.wed:'')+'.',img:null,aud:null})}
const av=(d.avSongs||'').toLowerCase();if(av)s.songs.forEach(x=>{if(av.includes(x.t.toLowerCase()))s.flag[x.id]='On the avoid list'});
s.scr='app';s.tab='home';s.su=null;build();draw();say('Profile created for '+n)}

const show=()=>{draw();$('#scr').scrollTop=0};

const _draw=draw;
draw=function(){if(s.scr!=='setup')return _draw();
const sc=$('#scr'),t=sc.scrollTop;sc.innerHTML=s.su.step>=SUS.length?suDone():suView();$('#tabs').innerHTML='';sc.scrollTop=t};

const _pick=pick;
pick=function(){return _pick()+`<button class="btn2" data-a="su-start" style="margin-top:12px">${I('heart',18)} Set up a new profile</button>`};

document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="su-"]');if(!b)return;
const a=b.dataset.a,v=b.dataset.v,u=s.su;
if(a==='su-start'){s.su={step:0,d:{}};s.scr='setup';s.play=false;show()}
else if(a==='su-next'){if(u.step===0&&!(D().name||'').trim())return say('Add their name to continue');u.step++;show()}
else if(a==='su-skip'){u.step++;show()}
else if(a==='su-back'){if(u.step===0)s.scr='pick';else u.step--;show()}
else if(a==='su-finish')suFin();
else if(a==='su-chip'){const[k,o]=v.split('|'),arr=D()[k]=D()[k]||[],i=arr.indexOf(o);i<0?arr.push(o):arr.splice(i,1);draw()}
else if(a==='su-svc'){const arr=D().svc=D().svc||[],i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1);draw();if(i<0)say('Demo only. No account is linked yet.')}
else if(a==='su-one'){const[k,o]=v.split('|');D()[k]=D()[k]===o?'':o;draw()}});

document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.su;if(k&&s.su)s.su.d[k]=e.target.value});

draw();
})();
