{
// ---- settings: the only two lines to change ----
const WA='https://chat.whatsapp.com/H68yjnPQzK174qCr5yNC2F';
const SHEET_URL='https://script.google.com/macros/s/AKfycbw8cD4YvTBAuxgB2mAbTZ_Dd7xyeUrKqfjifA1dWwdFXI_nPrSTSyU0BP7ACU8XKa8Q/exec'; // Google Apps Script web app (see apps-script/Code.gs)
// -------------------------------------------------
const $=id=>document.getElementById(id);
const MEET=location.pathname.endsWith('.html')?'meeting.html':'/meeting'; // clean links on the live site, .html in previews
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('a.wa').forEach(a=>{if(WA){a.href=WA;a.target='_blank';a.rel='noopener'}});
if(SHEET_URL)document.querySelectorAll('.draft').forEach(p=>p.remove());
const send=(fm,extra)=>{if(!SHEET_URL)return;
const d={form:fm.dataset.form,page:location.pathname};
for(const [k,v] of new FormData(fm)){const el=fm.elements[k];const t=el&&el.tagName==='SELECT'&&el.selectedOptions[0]?el.selectedOptions[0].text:v;d[k]=d[k]?d[k]+', '+t:t}
Object.assign(d,extra||{});
if(d.website)return; // spam trap
fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)}).catch(()=>{})};

// old invite links (#from-name on the home page) go to the meeting page
if(!$('reg')&&/^#from-[a-z0-9-]+$/.test(location.hash))location.replace(MEET+location.hash);

// phone menu
const hd=document.querySelector('header'),mb=$('menu-btn');
if(mb){mb.addEventListener('click',()=>{const o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){hd.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}

const fill=(id,html)=>{const el=$(id);if(el)el.innerHTML=html};

const topics=[
["🌱","Planning a family","Getting your body ready, checks worth doing, and when to see a doctor if pregnancy isn't happening.",["When should I start folic acid?","Which tests should we do before trying?","How long is too long to keep trying?"]],
["🤰","Pregnancy","Antenatal care, eating well, warning signs, and getting ready for birth and breastfeeding.",["When should I book antenatal care?","Which pains in pregnancy are normal?","How do I prepare to breastfeed?"]],
["🤱","Breastfeeding","Latch, supply, sore nipples, and what to do when it isn't going to plan.",["Is my baby getting enough milk?","Why does feeding hurt?","How often should a newborn feed?"]],
["👶","Babies and children","Newborn care, safe sleep, growth, and the signs that mean hospital today.",["What's normal in the first two weeks?","How should my baby sleep?","When is a fever a worry?"]],
["💛","Your health","Recovery after birth, your body, your mood, and taking care of yourself too.",["How long does bleeding last after birth?","Is it baby blues or something more?","When can I exercise again?"]],
["🍲","Food and nutrition","Eating well before, during and after pregnancy, with food you already buy.",["Do I need special food to make milk?","What should I avoid in pregnancy?","When should my baby start solids?"]],
["🤔","Myth or fact","Water for newborns, pap at three months, and other advice: what the evidence says.",["Does my baby need water in the heat?","Is the first yellow milk dirty?","Can cold milk give a baby catarrh?"]],
["💼","Work, money and home","Going back to work, expressing milk, childcare, and earning around your family.",["When should I start expressing?","How do I find childcare I can trust?","Can I earn without leaving home?"]]];
fill('topics',topics.map(([e,h,p,q])=>`<article class="topic"><span aria-hidden="true">${e}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><ul>${q.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join(''));

const steps=[
["Weekdays, 9am","Village Morning Gist","One useful tip, checklist or myth-buster."],
["Weekdays, 1pm to 3pm","The Gate is Open","Send in your questions."],
["Weekdays, 8pm","Village Square","Today's questions answered."],
["Fridays, 8pm","Milk Village Meeting","Our live session, sometimes with a guest."],
["Saturdays, 1pm to 3pm","Village Stories","Mums share wins, lessons and hard days."],
["Sundays","Rest day","The group is closed."]];
fill('steps',steps.map(([t,h,p])=>`<li><div class="t">${esc(t)}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join(''));

const week=[["Monday","Myth or fact"],["Tuesday","Planning and pregnancy"],["Wednesday","Breastfeeding and babies"],["Thursday","Your health"],["Friday","Work, money and home"]];
fill('week',week.map(([d,t])=>`<div><b>${esc(d)}</b><span>${esc(t)}</span></div>`).join(''));

const signs=[
["Not feeding well","Refuses the breast, sucks weakly, or is too sleepy to wake for feeds."],
["Fits (convulsions)","Jerking of the arms or legs, the body going stiff, or staring spells where baby doesn't respond."],
["Fast breathing","60 or more breaths in one full minute, counted while baby is calm."],
["Chest pulling in","The lower chest sinks in each time baby breathes in."],
["Too hot or too cold","37.5°C or more, or below 35.5°C, measured under the arm."],
["Moves only when touched, or not at all","Baby is floppy and doesn't move on their own."],
["Yellow too early, or too much","Yellow skin in the first 24 hours, or yellow palms and soles at any age."]];
fill('signs',signs.map(([h,p],i)=>`<li><b>${i+1}</b><div><strong>${esc(h)}</strong><span>${esc(p)}</span></div></li>`).join(''));

const faq=[
["I'm not pregnant and don't have children yet. Is this for me?","Yes. The Milk Village is for women at every stage: planning a family, trying to conceive, pregnant, or raising children. Come early, learn early."],
["Is the Milk Village free?","Yes. The WhatsApp community, the morning tips, the evening answers and the Friday meeting are all free. Some extras, like the antenatal class, will be paid when they launch."],
["Can I get a diagnosis or treatment here?","No. We share general health education. We can't examine your baby or give personal medical advice online. If you're worried, see your doctor, nurse or midwife, or go to the hospital if you see a danger sign."],
["Why is the group closed most of the day?","So it stays calm and nothing gets missed. Questions go in between 1pm and 3pm on weekdays, and answers come at 8pm."],
["I use formula. Am I welcome?","Yes. Every woman is welcome. We share how to breastfeed well, and also how to prepare formula safely, without judgement."],
["Can dads or grandmothers join?","Yes. Anyone helping a mother and baby is welcome."],
["Do you take adverts or sponsors?","We don't promote formula, feeding bottles or teats, in line with the international code on marketing breast-milk substitutes. Any paid partnership is clearly labelled."]];
fill('faq',faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''));

const needs=['Home help','Food','Baby care',"Mum's health"];
fill('mk-need',needs.map(n=>`<label class="tick"><input type="checkbox" name="need" value="${esc(n)}"> ${esc(n)}</label>`).join(''));
const cats=[
["🧹","Home help",["House cleaning","Laundry and ironing","Deep cleaning before baby comes"]],
["🥘","Food",["Cooked meals delivered","Soups and stews in batches","Grocery shopping and delivery"]],
["👶","Baby care",["Nannies and night help","Baby photographers","Car seats and safe sleep items"]],
["🩺","Mum's health",["Postpartum physiotherapy","Postnatal massage","Breast pump sale and rental","Pharmacies"]]];
fill('cats',cats.map(([e,h,l])=>`<article class="cat"><span aria-hidden="true">${e}</span><h3>${esc(h)}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join(''));

document.querySelectorAll('form.interest').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();
if(!fm.checkValidity()){fm.reportValidity();return}
send(fm);const t=fm.nextElementSibling;fm.style.display='none';if(t){t.style.display='block'}}));

const svc=[
["🍳","Cooking","Fresh meals for you and the family, including food that helps you recover"],
["🧽","Cleaning","Sweeping, mopping, dishes and keeping the house tidy"],
["🧺","Laundry","Washing, drying and ironing, including the baby's clothes"],
["👶","Baby help","Holding, settling and changing the baby while you sleep or bathe"],
["🤱","Feeding support","Bringing baby to you, helping you get comfortable, water and snacks for you"],
["🛒","Errands","Market runs, shopping and picking up from the pharmacy"]];
fill('svc',svc.map(([e,h,p])=>`<div class="cat"><span aria-hidden="true">${e}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(''));
const dur=[["A day","Daytime visit, up to 8 hours"],["One week","Daytime, Monday to Saturday"],["Two weeks","Daytime, Monday to Saturday"],["Four weeks","Daytime, Monday to Saturday"],["Live-in","She stays with you, for one to six weeks"]];
fill('dur',dur.map(([h,p])=>`<div><b>${esc(h)}</b><span>${esc(p)}</span></div>`).join(''));
fill('om-svc',svc.map(([e,h])=>`<label class="tick"><input type="checkbox" name="svc" value="${esc(h)}"> ${esc(h)}</label>`).join(''));
const omf=$('om-form');
if(omf)omf.addEventListener('submit',e=>{if(!omf.querySelector('#om-svc input:checked')){e.stopImmediatePropagation();e.preventDefault();$('om-sum').textContent='Tick at least one service you can offer.'}else{$('om-sum').textContent=''}},true);

// registration form (meeting page only)
const f=$('reg');
if(f){
const done=$('done');
const slug=v=>v.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30);
const msg=u=>"Hi sis! I just registered for Nobody told me, the first Milk Village Meeting: a free live session with doctors on what every woman should know before, during and after having a baby. Come with me! Register here: "+u;
let inviteUrl=new URL(MEET,location.href).href;
f.addEventListener('submit',e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}
const name=f.elements.name.value.trim(),n=slug(name);
$('d-name').textContent=name;send(f);
inviteUrl=new URL(MEET+(n?'#from-'+n:''),location.href).href;
$('wa-inv').href='https://wa.me/?text='+encodeURIComponent(msg(inviteUrl));
f.style.display='none';done.style.display='block';done.scrollIntoView({block:'start'})});
$('copy').addEventListener('click',async()=>{const out=$('copied');
try{await navigator.clipboard.writeText(msg(inviteUrl));out.textContent='Invite copied. Paste it into WhatsApp and send it to her.'}catch(err){out.textContent=msg(inviteUrl)}});
const route=()=>{const m=location.hash.match(/^#from-([a-z0-9-]+)$/);if(!m)return;
const who=m[1].split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
const b=$('invited');b.textContent=who+' invited you to the village. Register below to join her at the first meeting.';b.style.display='block';
f.elements.source.value='A friend or sister';$('register').scrollIntoView()};
addEventListener('hashchange',route);route();
}
}
