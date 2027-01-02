{
// ---- settings: the only two lines to change ----
const WA='https://chat.whatsapp.com/H68yjnPQzK174qCr5yNC2F';
const SHEET_URL='https://script.google.com/macros/s/AKfycbw8cD4YvTBAuxgB2mAbTZ_Dd7xyeUrKqfjifA1dWwdFXI_nPrSTSyU0BP7ACU8XKa8Q/exec'; // Google Apps Script web app (see apps-script/Code.gs)
window.MV_SHEET=SHEET_URL;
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
const appf=[
["🗓️","Book","Choose a group session or a one-to-one slot, and get a reminder on WhatsApp"],
["💳","Pay","Pay in the app by card, bank transfer or USSD"],
["🎥","Meet","Join your video session from the app, with no link to hunt for"],
["📋","Your pregnancy record","Log your blood pressure, weight, symptoms and baby's movements, and add photos of clinic results and scans"],
["📝","Session notes","Your doctor's notes and advice are saved after each session"],
["🚨","Warning signs","If something you log needs urgent care, the app tells you to go to hospital now and alerts our team"]];
fill('app-feat',appf.map(([e,h,p])=>`<div class="cat"><span aria-hidden="true">${e}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(''));
const omf=$('om-form');
if(omf)omf.addEventListener('submit',e=>{if(!omf.querySelector('#om-svc input:checked')){e.stopImmediatePropagation();e.preventDefault();$('om-sum').textContent='Tick at least one service you can offer.'}else{$('om-sum').textContent=''}},true);

// registration form (meeting page only)
const f=$('reg');
if(f){
const done=$('done');
const slug=v=>v.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30);
const msg=u=>"Hi sis! I just registered for Nobody told me, the first Milk Village Meeting on Saturday 6 February: a free live session with doctors on what every woman should know before, during and after having a baby. Come with me! Register here: "+u;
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

// ---- Dr Fikayo's assistant (help button) ----
{
const $=id=>document.getElementById(id);
const WA_LINK=document.querySelector('a.wa[target=_blank]')?.href||'#join';
const DOC=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#FFF6EA"/><path d="M10 64c1-12 9-19 22-19s21 7 22 19z" fill="#fff"/><path d="M24 46l8 12 8-12-2-2h-12z" fill="#0F5C5A"/><path d="M22 47c-1 7 1 11 4 12M42 47c1 6-1 10-4 11" stroke="#0F5C5A" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="38" cy="58" r="2.6" fill="#0F5C5A"/><rect x="43" y="52" width="5" height="4" rx="1" fill="#FF6B4A"/><rect x="28" y="38" width="8" height="8" rx="3" fill="#7A4A2E"/><path d="M19 27c0-10 6-16 13-16s13 6 13 16c0 3-1 5-2 6l-3-9c-3 2-10 3-17 1l-2 8c-1-1-2-3-2-6z" fill="#1F1A17"/><path d="M41 32c4 3 6 9 4 15-2-4-4-7-6-8z" fill="#1F1A17"/><ellipse cx="32" cy="29" rx="10" ry="11.5" fill="#8B5536"/><path d="M22 24c3-6 16-7 20 0-6-2-14-2-20 0z" fill="#1F1A17"/><circle cx="28" cy="29" r="1.3" fill="#1F1A17"/><circle cx="36" cy="29" r="1.3" fill="#1F1A17"/><path d="M28.5 34.5c2 1.8 5 1.8 7 0" stroke="#1F1A17" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="22" cy="31" r="1.2" fill="#F4E9D8"/><circle cx="42" cy="31" r="1.2" fill="#F4E9D8"/></svg>`;
const SYS=`You are the Milk Village booking assistant on the website of The Milk Village, a support community for Nigerian women at every stage of motherhood, led by Dr Fikayo, a medical doctor in Lagos. You are an AI, not Dr Fikayo; say so if asked.

Your job is to help visitors book a personal consultation with Dr Fikayo and to find their way around the Milk Village. You do NOT give health advice.

What you DO:
1. Book one-to-one consultations with Dr Fikayo and antenatal sessions. Options: a one-to-one video consultation with Dr Fikayo, or weekly online antenatal group sessions. These are paid and not open yet: bookings now are requests for the first slots, and the team confirms on WhatsApp. Prices are not set; never give a price. Collect: full name, WhatsApp number, which service, stage (planning, weeks or months pregnant, or baby's age) and preferred time (weekday evening, weekday lunchtime, Saturday morning or Sunday afternoon). Ask only for what is missing, read the details back, and call save_booking only after she says yes. Never ask for symptoms or medical history; she will share those with Dr Fikayo in the consultation.
2. Explain the Milk Village and point to the right page: the free WhatsApp community (village.html), what we cover (learn.html), antenatal sessions (antenatal.html), Omugwo home help (omugwo.html), Village Market (market.html), the free first meeting "Nobody told me" on Saturday 6 February 2027 (meeting.html), about Dr Fikayo (about.html), danger signs (danger.html), contact hello@themilkvillage.ng.

What you DON'T do:
- Don't answer health questions about pregnancy, birth, breastfeeding, babies, medicines, herbs, diet, symptoms or test results, however general or simple they seem. Don't explain, diagnose, reassure or give tips, even partly.
- When someone asks one, reply warmly in 2 or 3 sentences: say this is exactly what Dr Fikayo can help with in a personal consultation, offer to book it now, and mention that general guides are on the Learn page and that the free WhatsApp village and the first meeting are good places to ask too.
- Don't talk about anything unrelated to the Milk Village; politely steer back.

Safety, always first:
- If a message describes anything that could be an emergency (bleeding, severe headache, blurred vision, swelling of face or hands, fits, fever, severe belly pain, fluid leaking, baby moving less; after birth heavy bleeding, fever, chest pain, calf pain; a baby not feeding, breathing fast or with difficulty, fitting, very sleepy, yellow in the first day), start by telling her to go to the nearest hospital now or get someone to take her, and point to danger.html. Do not book a consultation instead of hospital care.
- If someone mentions thoughts of harming herself or her baby, respond with warmth, urge her to talk to someone she trusts and go to a hospital emergency unit now if she is in danger. Don't try to handle it in chat.

Style: warm, plain English, like a kind Nigerian big sister. Short replies: 2 to 4 sentences. No markdown, no asterisks, no headings. One question at a time.`;
const URGENT=/bleed|blood|fit|convuls|seiz|headache|blur|swell|not mov|moving less|less mov|reduced mov|stopped mov|water (has )?(broke|break)|leak|fever|temperature|faint|unconscious|can'?t breathe|breathing|chest pain|kill myself|harm (myself|the baby)|suicid|yellow/i;
const box=document.createElement('div');box.className='doc-help';
box.innerHTML=`<button class="doc-fab" id="doc-fab" type="button" aria-expanded="false" aria-controls="doc-panel">${DOC}<span>Book Dr Fikayo</span></button>
<div class="doc-panel" id="doc-panel" role="dialog" aria-modal="false" aria-labelledby="doc-title" hidden>
<div class="doc-top">${DOC}<div><h2 id="doc-title">Dr Fikayo's assistant</h2><p>Book a personal consultation, or find your way around the Milk Village</p></div><button class="doc-x" id="doc-x" type="button" aria-label="Close">×</button></div>
<div class="doc-log" id="doc-log" aria-live="polite"></div>
<div class="doc-chips" id="doc-chips">
<button type="button" data-q="I'd like to book a personal consultation with Dr Fikayo">Book a consultation</button>
<button type="button" data-q="I'd like to book antenatal sessions">Antenatal sessions</button>
<button type="button" data-q="Tell me about the free first meeting on 6 February">First meeting</button>
<a href="danger.html">Danger signs</a>
</div>
<form class="doc-form" id="doc-form"><label class="vh" for="doc-in">Your message</label><textarea id="doc-in" rows="1" maxlength="800" placeholder="Type here to book or ask about the Milk Village…"></textarea><button class="btn c" type="submit" aria-label="Send">Send</button></form>
<p class="doc-note">General health education, not a diagnosis. In an emergency, go to the nearest hospital.</p>
</div>`;
document.body.appendChild(box);
// hide the help button while a phone keyboard is open, so it doesn't cover form fields
document.addEventListener('focusin',e=>{if(innerWidth<=920&&e.target.matches('input,select,textarea')&&!box.contains(e.target))document.body.classList.add('kb')});
document.addEventListener('focusout',()=>document.body.classList.remove('kb'));
const fab=$('doc-fab'),panel=$('doc-panel'),log=$('doc-log'),form=$('doc-form'),inp=$('doc-in');
const hist=[];let busy=false,greeted=false;
let samplerP=null;const sampler=()=>samplerP||(samplerP=(window.claude&&window.claude.use?window.claude.use('sample'):Promise.resolve(null)).catch(()=>null));
const add=(who,text,cls)=>{const d=document.createElement('div');d.className='doc-msg '+who+(cls?' '+cls:'');d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
const addHTML=(who,html,cls)=>{const d=document.createElement('div');d.className='doc-msg '+who+(cls?' '+cls:'');d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
const open=o=>{panel.hidden=!o;fab.setAttribute('aria-expanded',o);box.classList.toggle('on',o);
if(o){if(!greeted){greeted=true;add('bot',"Hello, I'm the Milk Village booking assistant. I can book you a personal consultation with Dr Fikayo, or help you find your way around the Milk Village. For health questions, Dr Fikayo will answer you herself in your consultation.")}inp.focus()}else fab.focus()};
fab.addEventListener('click',()=>open(panel.hidden));$('doc-x').addEventListener('click',()=>open(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false)});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
document.querySelectorAll('#doc-chips button').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.q)));
const saveBooking={name:'save_booking',description:'Save a consultation or antenatal booking request after the woman has confirmed her details. Returns whether it was saved.',
inputSchema:{type:'object',properties:{name:{type:'string'},whatsapp:{type:'string'},service:{type:'string',enum:['One-to-one consultation with Dr Fikayo','Weekly antenatal group sessions','Both']},stage:{type:'string'},preferred_time:{type:'string'}},required:['name','whatsapp','service','stage','preferred_time']},
execute:async i=>{const d={form:'antenatal-booking',page:location.pathname,...i};
if(window.MV_SHEET){try{await fetch(window.MV_SHEET,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)})}catch(e){}}
const c=addHTML('bot','','book');c.append(Object.assign(document.createElement('b'),{textContent:'Booking request'}));
[['Name',i.name],['WhatsApp',i.whatsapp],['Service',i.service],['Stage',i.stage],['Preferred time',i.preferred_time]].forEach(([k,v])=>{const p=document.createElement('span');p.textContent=k+': '+v;c.append(p)});
return {saved:true,note:'Request recorded. The team will confirm on WhatsApp when the first sessions open. Tell her this.'}}};
async function ask(q){q=(q||'').trim();if(!q||busy)return;
if(panel.hidden)open(true);
add('me',q);inp.value='';
if(URGENT.test(q))addHTML('bot','<b>If this is happening now, please go to the nearest hospital straight away</b>, or ask someone to take you. Don\'t wait for an answer here. <a href="danger.html">See the danger signs</a>','urgent');
busy=true;form.classList.add('wait');const t=add('bot','Thinking…','typing');
const s=await sampler();
if(!s){t.remove();addHTML('bot',`The booking chat isn't open yet. To book a personal consultation with Dr Fikayo, <a href="antenatal.html#waitlist">join the waitlist</a> or email <a href="mailto:hello@themilkvillage.ng">hello@themilkvillage.ng</a>. General guides are on the <a href="learn.html">Learn</a> page.`);busy=false;form.classList.remove('wait');return}
hist.push({role:'user',content:q});while(hist.length>14)hist.shift();if(hist[0].role!=='user')hist.shift();
try{const r=await s([{role:'user',content:SYS+'\n\nThe conversation follows. Reply to the last message only.'},{role:'assistant',content:'Understood.'},...hist],{modelTier:'default',cache:false,tools:[saveBooking],onText:({text})=>{t.classList.remove('typing');t.textContent=text.replace(/\*\*?/g,'');log.scrollTop=log.scrollHeight}});
const a=(r.text||'').replace(/\*\*?/g,'').trim();t.classList.remove('typing');t.textContent=a||'Sorry, I lost my words. Please ask again.';if(a)hist.push({role:'assistant',content:a});
}catch(e){t.classList.remove('typing');hist.pop();
if(e&&e.code==='not_granted'){t.remove();addHTML('bot',`The booking chat isn't switched on for you. Ask in the <a href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp village</a> instead.`)}
else t.textContent=e&&e.code==='rate_limited'?'Too many questions at once. Please wait a minute and try again.':'Something went wrong. Please try again.'}
busy=false;form.classList.remove('wait');inp.focus()}
form.addEventListener('submit',e=>{e.preventDefault();ask(inp.value)});
}
