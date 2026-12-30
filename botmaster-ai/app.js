const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inr=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
const pick=(el,items,cur,fn)=>{el.innerHTML=items.map(([k,l])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${l}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.k)}};

// ---- navigation
const I={ask:'<path d="M4 5h16v11H9l-5 4z"/>',campaign:'<path d="M4 10v4l12 5V5zM16 9a3 3 0 0 1 0 6M7 15l1 5h3l-1-4"/>',inbox:'<path d="M4 5h16v14H4zM4 13h5l1 3h4l1-3h5"/>',assistant:'<path d="M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M2 12v3M22 12v3"/>',contacts:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.5 3.5 0 0 1 0 6M18 14c2 1 3 3 3 6"/>',results:'<path d="M5 20v-7M12 20V5M19 20v-11"/>',control:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',plan:'<path d="M6 4h12v16H6zM9 9h6M9 13h6M9 17h3"/>',more:'<path stroke-width="3.5" d="M5 12h.01M12 12h.01M19 12h.01"/>'};
const V=[['ask','Ask'],['campaign','Campaign'],['inbox','Inbox'],['assistant','Assistant'],['contacts','Contacts'],['results','Results'],['control','Control'],['plan','Feature plan']];
const btn=([k,l])=>`<button data-go="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${l}</button>`;
$('#nav').innerHTML=V.map(btn).join('');$('#tabs').innerHTML=V.slice(0,4).map(btn).join('')+btn(['more','More']);
function go(k,focus=true){if(!V.some(v=>v[0]===k))k='ask';document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==k);document.querySelectorAll('[data-go]').forEach(b=>{const on=b.dataset.go===k||(b.dataset.go==='more'&&V.findIndex(v=>v[0]===k)>3);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});if(location.hash.slice(1)!==k)history.pushState(null,'','#'+k);scrollTo(0,0);if(focus){const h=$('#'+k+' h1');h.tabIndex=-1;h.focus({preventScroll:true});h.style.outline='none'}}
addEventListener('popstate',()=>go(location.hash.slice(1)));
const sheet=h=>{$('#sheetbody').innerHTML=h;$('#sheet').showModal()};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(e.target===$('#sheet')||e.target.closest('[data-close]'))$('#sheet').close();if(!g)return;if(g.dataset.go==='more')return sheet('<h2>More</h2><div class="rows">'+V.slice(4).map(([k,l])=>`<button class="row" data-go="${k}"><b>${l}</b></button>`).join('')+'</div>');if($('#sheet').open)$('#sheet').close();go(g.dataset.go)});

// ---- ask
const ASK={diwali:['Tell regular buyers about the Diwali stock','A campaign, ready to check',[['Who','186 people who bought in the last 6 months'],['What','A short Hinglish message with their first name'],['When','Tomorrow, 11:00 am'],['Cost',inr(186*.8631)+' to Meta, before GST']],'campaign','Check the message'],
pay:['Remind people whose payment is due','A reminder for each person',[['Who','23 people with a balance in your sheet'],['What','Name, bill number and amount from your sheet'],['When','Today, 5:00 pm. Stops when you mark it paid'],['Cost',inr(23*.115)+' to Meta, before GST']],'contacts','Check the list'],
hot:['Who should I call first today?','Three people to call',[['Kavita Joshi','Asked the price twice and wants 12 pieces'],['Rohan Shah','Wants delivery before Saturday'],['Farida Khan','Asked for a video call to choose colours']],'inbox','Open the chats'],
why:['Why did the Navratri offer do well?','What I found in the numbers',[['Best group','Regular buyers: 21 of 100 replied'],['Weakest','Old enquiries: 6 of 100 replied'],['Do next','Send new stock to regular buyers first']],'results','See the results']};
$('#askchips').innerHTML=Object.entries(ASK).map(([k,v])=>`<button data-a="${k}">${v[0]}</button>`).join('');
function answer(k){const a=ASK[k];$('#askin').value=a[0];$('#askout').innerHTML=`<div class="result"><p class="draft">${a[1]}. Nothing has been sent.</p><dl>${a[2].map(([d,t])=>`<dt>${d}</dt><dd>${t}</dd>`).join('')}</dl><button class="btn blue" data-go="${a[3]}">${a[4]}</button></div>`;$('#askout').scrollIntoView({block:'nearest'})}
$('#askchips').onclick=e=>{const b=e.target.closest('[data-a]');if(b)answer(b.dataset.a)};
$('#askform').onsubmit=e=>{e.preventDefault();const t=$('#askin').value.toLowerCase();const k=/pay|due|baki|bill/.test(t)?'pay':/call|first|lead/.test(t)?'hot':/why|result|navratri/.test(t)?'why':/diwali|offer|stock|tell|send/.test(t)?'diwali':'';k?answer(k):$('#askout').innerHTML='<div class="result"><p style="margin:0">This mockup only knows the four examples above. The real one will take any request.</p></div>'};
$('#askin').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#askform').requestSubmit()}};
$('#pending').innerHTML=[['campaign','Diwali campaign for 186 regular buyers','Ready. Goes out only if you approve','Check'],['inbox','2 replies are ready to send','Kavita wants 12 pieces, Suresh wants the shop timing','Open'],['assistant','1 question it could not answer','“Do you ship to Dubai?”','Teach it']].map(([g,b,s,l])=>`<div class="row"><div><b>${b}</b><span>${s}</span></div><button class="btn line" data-go="${g}">${l}</button></div>`).join('');

// ---- campaign
const M={hinglish:{warm:'Namaste {name} ji 🙏\n\nDiwali ke liye naya Banarasi aur Kanjivaram stock aa gaya hai. Aap hamare purane customer hain, isliye sabse pehle aapko bata rahe hain.\n\nPhotos dekhne ke liye YES likhiye.',short:'{name} ji, Diwali ka naya saree stock aa gaya hai. Photos ke liye YES likhiye.'},
english:{warm:'Hello {name},\n\nOur new Banarasi and Kanjivaram sarees for Diwali are here. You are one of our regular customers, so we are telling you first.\n\nReply YES to see photos.',short:'{name}, our new Diwali sarees are here. Reply YES to see photos.'},
hindi:{warm:'नमस्ते {name} जी 🙏\n\nदिवाली के लिए नया बनारसी और कांजीवरम स्टॉक आ गया है। आप हमारे पुराने ग्राहक हैं, इसलिए सबसे पहले आपको बता रहे हैं।\n\nफोटो देखने के लिए YES लिखिए।',short:'{name} जी, दिवाली का नया साड़ी स्टॉक आ गया है। फोटो के लिए YES लिखिए।'},
gujarati:{warm:'નમસ્તે {name} જી 🙏\n\nદિવાળી માટે નવો બનારસી અને કાંજીવરમ સ્ટોક આવી ગયો છે. તમે અમારા જૂના ગ્રાહક છો, એટલે સૌથી પહેલા તમને જણાવીએ છીએ.\n\nફોટા જોવા માટે YES લખો.',short:'{name} જી, દિવાળીનો નવો સાડી સ્ટોક આવી ગયો છે. ફોટા માટે YES લખો.'}};
const STOP={hinglish:'Message band karne ke liye STOP likhiye.',english:'Reply STOP to stop these messages.',hindi:'संदेश बंद करने के लिए STOP लिखिए।',gujarati:'સંદેશા બંધ કરવા STOP લખો.'},NAME={hinglish:'Kavita',english:'Kavita',hindi:'कविता',gujarati:'કવિતા'};
const AUD={reg:['Bought in the last 6 months',186],old:['Asked but never bought',141],all:['Everyone who agreed to messages',412]};
const c={lang:'hinglish',tone:'warm',aud:'reg',chan:'official',named:false,done:false};
const setMsg=()=>{$('#msg').textContent=M[c.lang][c.tone].replace('{name}',NAME[c.lang])+'\n\n'+STOP[c.lang]};
function draw(){const n=AUD[c.aud][1],off=c.chan==='official';$('#pvia').textContent=off?'Official API':'WhatsApp Web';$('#chanhint').textContent=off?'Uses your verified number. Meta approves the wording first and charges per delivered message.':'No Meta charge. Goes out slowly from your own number, to people who know you.';
$('#cost').textContent=off?inr(n*.8631):'No Meta charge';$('#costsub').textContent=`${n} people${off?', before GST':''}`;
$('#checks').innerHTML=`<li>People who replied STOP are left out.</li><li>The message says how to stop.</li><li${c.named?'':' class="warn"'}><span>${c.named?'9 people without a name get a greeting without one.':'9 people have no name in your list. <button id="fixname">Use a greeting without a name</button>'}</span></li>${off?'<li>Will be sent to Meta as a marketing template.</li>':'<li>Spread over the day to keep your number safe.</li>'}`;
const f=$('#fixname');if(f)f.onclick=()=>{c.named=true;draw();toast('Done for 9 people')};
$('#approve').textContent=c.done?'Cancel schedule':'Approve';$('#approve').className='btn '+(c.done?'line':'green');if(c.done)$('#approve').style.color='var(--ink)';else $('#approve').style.color=''}
const edited=()=>{if(c.done){c.done=false;toast('Changed, so it needs your approval again')}draw()};
pick($('#lang'),[['hinglish','Hinglish'],['hindi','हिन्दी'],['gujarati','ગુજરાતી'],['english','English']],'hinglish',k=>{c.lang=k;setMsg();edited()});
pick($('#tone'),[['warm','Warm'],['short','Short']],'warm',k=>{c.tone=k;setMsg();edited()});
pick($('#chan'),[['official','Official API'],['web','WhatsApp Web']],'official',k=>{c.chan=k;edited()});
pick($('#aud'),Object.entries(AUD).map(([k,v])=>[k,`<span>${v[0]}</span><span>${v[1]}</span>`]),'reg',k=>{c.aud=k;edited()});
$('#msg').oninput=()=>{if(c.done)edited()};
$('#approve').onclick=()=>{if(c.done){c.done=false;draw();return toast('Cancelled. Nothing was sent')}sheet(`<h2>Send to ${AUD[c.aud][1]} people?</h2><p>Tomorrow at 11:00 am with ${c.chan==='official'?'the Official API, once Meta approves the wording. Cost '+$('#cost').textContent+' before GST':'WhatsApp Web, spread over the day'}. You can cancel until then.</p><div class="acts"><button class="btn green" id="yes">Yes, schedule it</button><button class="btn line" data-close>Go back</button></div>`);$('#yes').onclick=()=>{$('#sheet').close();c.done=true;draw();toast('Scheduled for tomorrow, 11:00 am')}};
setMsg();draw();

// ---- inbox
const IN=[{n:'Kavita Joshi',t:'Wants to buy',k:'hot',l:'12 pieces chahiye, best rate?',m:['Kanjivaram ka price kya hai?','12 pieces chahiye, best rate?'],r:'Kavita ji, Kanjivaram ₹4,200 per piece hai. 10 se zyada pieces par owner aapko wholesale rate batayenge. Kya main call arrange kar doon?',s:'Price list, page 2. A discount needs you.'},
{n:'Suresh Patel',t:'Question',k:'',l:'Sunday ko shop open hai?',m:['Sunday ko shop open hai?'],r:'Ji Suresh bhai, Sunday ko shop 11 se 5 baje tak open hai.',s:'Shop details, opening hours.'},
{n:'Anita Desai',t:'Complaint',k:'bad',l:'Colour alag aaya hai, photo jaisa nahi',m:['Colour alag aaya hai, photo jaisa nahi'],r:'Anita ji, maaf kijiye. Aapka order number bhej dijiye, owner aaj hi aapse baat karenge.',s:'Complaints are always yours to approve.'},
{n:'Rohan Shah',t:'Wants to buy',k:'hot',l:'Saturday se pehle delivery milegi?',m:['Blue Banarasi available hai?','Saturday se pehle delivery milegi?'],r:'Rohan bhai, blue Banarasi available hai. Surat mein 2 din mein delivery ho jaati hai. Address bhej dijiye.',s:'Stock sheet and delivery details.'}];
let fil='all',cur=0;
function list(){const L=IN.map((x,i)=>[x,i]).filter(([x])=>fil==='all'||x.t===fil);$('#ilist').innerHTML=L.map(([x,i])=>`<button class="row" data-i="${i}" ${i===cur?'aria-current="true"':''}><div><b>${x.n}</b><span>${esc(x.l)}</span><br><span class="tag ${x.k}">${x.done||x.t}</span></div></button>`).join('')}
function thread(){const x=IN[cur];$('#ithread').innerHTML=`<button class="linky back">Back to all chats</button><h2>${x.n}</h2>${x.m.map(m=>`<div class="turn them">${esc(m)}</div>`).join('')}${x.sent?`<div class="turn us">${esc(x.sent)}</div>`:''}${x.done?`<p class="hint">${x.done==='Answered'?'Sent by you.':'Waiting for you. The assistant will not reply here.'}</p>`:`<div class="reply"><p>Suggested reply. Based on: ${x.s}</p><label class="sr" for="rt">Reply</label><textarea id="rt">${esc(x.r)}</textarea><div class="acts"><button class="btn green" id="send">Send</button><button class="btn line" id="mine">I will handle it</button></div></div>`}`;
$('.back').onclick=()=>{$('.mail').classList.remove('open');$(`#ilist [data-i="${cur}"]`)?.focus()};if(!x.done){$('#send').onclick=()=>{const v=$('#rt').value.trim();if(!v)return toast('Write a reply first');x.sent=v;x.done='Answered';list();thread();toast('Sent to '+x.n)};$('#mine').onclick=()=>{x.done='With you';list();thread()}}}
pick($('#ifilter'),[['all','All'],['Wants to buy','Wants to buy'],['Question','Questions'],['Complaint','Complaints']],'all',k=>{fil=k;const f=IN.findIndex(x=>k==='all'||x.t===k);cur=f;$('.mail').classList.remove('open');list();thread()});
$('#ilist').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;cur=+b.dataset.i;$('.mail').classList.add('open');list();thread()};list();thread();

// ---- assistant
const Q={price:['Kanjivaram ka price?','Kanjivaram ₹4,200 se shuru hai. Kaunsa colour dekhna chahenge?','Price list, page 2'],ret:['Return policy kya hai?','7 din mein bina pehni saree badal sakte hain. Bill saath laayein.','Shop details'],bot:['Are you a real person?','I am the shop’s automatic assistant. I can call the owner to this chat if you like.','Always answers this honestly'],dubai:['Do you ship to Dubai?',null,'']};let taught=false;
$('#qs').innerHTML=Object.entries(Q).map(([k,v])=>`<button data-q="${k}">${v[0]}</button>`).join('');
$('#chat').innerHTML='<p class="hint">Pick a question. You see what a customer would get, and where the answer came from.</p>';
$('#qs').onclick=e=>{const k=e.target.closest('[data-q]')?.dataset.q;if(!k)return;let [q,a,s]=Q[k];if(k==='dubai'){a=taught||'I will check this with the owner and come back to you.';s=taught?'Taught by you':'Not in anything it has read, so it asks you'}
$('#chat').innerHTML=`<div class="turn them">${q}</div><div class="turn us">${esc(a)}<span class="src">${s}</span></div>${k==='dubai'&&!taught?'<div class="reply"><label for="teach">Teach it the right answer</label><textarea id="teach">Yes, we ship to Dubai. It takes 7 to 10 days and the courier charge depends on weight.</textarea><div class="acts"><button class="btn blue" id="tb">Save answer</button></div></div>':''}`;
const b=$('#tb');if(b)b.onclick=()=>{const v=$('#teach').value.trim();if(!v)return;taught=v;know();$('[data-q=dubai]').click();toast('Learned. It will use this from now on')}};
let files=[['Price list October.xlsx','64 products, checked by you'],['Shop details','Address, timing, returns, delivery']];
function know(){$('#know').innerHTML=[...files,...(taught?[['Taught by you','1 answer']]:[])].map(([b,s])=>`<div class="row"><div><b>${b}</b><span>${s}</span></div></div>`).join('')}know();
$('#addfile').onclick=e=>{files.push(['Diwali catalogue.pdf','38 products. Check 2 prices it could not read']);know();e.target.disabled=true;e.target.textContent='Sample PDF added'};

// ---- contacts
const RAW=[['kavita joshi ','98250 11111','surat'],['SURESH PATEL','+91-98250-22222','Surat'],['','9825033333','Baroda'],['Kavita Joshi','09825011111','Surat'],['Anita D','98250 444','Vadodara']],CL=[['Kavita Joshi','+91 98250 11111','Surat'],['Suresh Patel','+91 98250 22222','Surat'],['No name','+91 98250 33333','Vadodara'],['Anita D','Number is too short','Vadodara']];
let cv='raw';function tab(){const r=cv==='raw';$('#cstate').textContent=r?'Your Excel file, exactly as it came. The red cells need fixing.':'428 rows became 412 people: 11 repeats joined and 5 bad numbers set aside. Your file was not changed.';
$('#ctable').innerHTML='<thead><tr><th>Name</th><th>Number</th><th>City</th></tr></thead><tbody>'+(r?RAW:CL).map((x,i)=>'<tr>'+x.map((v,j)=>`<td class="${r?((j===0&&i!==4)||(j===1&&i!==2)||(j===2&&(i===0||i===2))?'bad':''):(v==='Number is too short'||v==='No name'?'bad':RAW[i][j]!==v?'good':'')}">${v.trim()||'empty'}</td>`).join('')+'</tr>').join('')+'</tbody>';
$('#cfix').innerHTML=r?'<button class="btn blue" id="fixb">Clean this list</button>':'<div class="acts"><button class="btn green" id="savec">Save 412 contacts</button><button class="btn line" id="undoc">Go back to my file</button></div>';
if(r)$('#fixb').onclick=()=>set('ok');else{$('#savec').onclick=()=>toast('412 contacts saved');$('#undoc').onclick=()=>set('raw')}}
const set=k=>{cv=k;pick($('#cview'),[['raw','My file'],['ok','Cleaned']],k,set);tab()};set('raw');

// ---- results
const F=[['Sent',412],['Delivered',396],['Read',301],['Replied',58],['Ordered',14]];$('#funnel').innerHTML=F.map(([l,n])=>`<div><span>${l}</span><i style="width:${n/4.12}%"></i><b>${n}</b></div>`).join('');
const RQ={who:['Who replied most?','Regular buyers. 39 of 186 replied (21%). Among people who asked but never bought, 8 of 141 did (6%).','Send new stock to regular buyers first.'],cost:['What did one order cost?','Meta charged '+inr(396*.8631)+' for 396 delivered messages. With 14 orders, that is '+inr(396*.8631/14)+' per order.','Before GST. The value of the orders is not counted.'],next:['Who should I follow up?','44 people replied but have not ordered. 9 of them asked for a price.','A follow-up can be prepared for those 9.']};
pick($('#rq'),Object.entries(RQ).map(([k,v])=>[k,v[0]]),'',k=>{$('#rout').innerHTML=`<div class="result"><p style="margin-top:0">${RQ[k][1]}</p><p style="margin-bottom:0;color:var(--soft)">${RQ[k][2]}</p></div>`});

// ---- control
const P=[['Answer simple questions','Timing, address, price from your list'],['Answer people who want to buy','It suggests, you send'],['Send campaigns','Always needs you',1],['Reply to complaints','Always needs you',1],['Clean contact lists','Your original file is kept']];
$('#perms').innerHTML=P.map(([b,s,lock],i)=>`<div class="row" style="flex-wrap:wrap"><div style="min-width:190px"><b>${b}</b><span>${s}</span></div>${lock?'<span>Ask me</span>':`<div class="seg" style="flex:none;width:auto" data-p="${i}"></div>`}</div>`).join('');
document.querySelectorAll('[data-p]').forEach(e=>pick(e,[['ask','Ask me'],['auto','Do it']],'ask',k=>toast(k==='auto'?'It will do this alone from now on':'It will ask you first')));
const cap=()=>$('#capv').textContent='₹'+(+$('#cap').value).toLocaleString('en-IN'),hr=()=>{const h=+$('#hrs').value;$('#hrv').textContent=h===24?'Never':h-12+':00 pm'};$('#cap').oninput=cap;$('#hrs').oninput=hr;cap();hr();
$('#pause').onclick=e=>{const on=document.body.classList.toggle('paused');e.target.textContent=on?'AI is paused. Turn it back on':'Pause all AI now';toast(on?'Paused. Customers wait for you':'AI is on again')};

// ---- plan
const PL=[[1,'Ask BotMaster','Say what you want in Hindi, Hinglish or English. It prepares the list, message, time and cost for your approval.','ask'],[1,'Message writer','Writes in the customer’s language, in your shop’s style, with a stop line. Checks if Meta will treat it as marketing or utility.','campaign'],[1,'Shop assistant','Answers from your price list and shop details. Says so when it does not know, and learns from your answer.','assistant'],[1,'Permissions and limits','You choose what runs alone, the daily spend and quiet hours. One button pauses everything.','control'],
[2,'Sorted inbox','Puts people who want to buy and complaints on top, with a reply ready.','inbox'],[2,'Contact cleaner','Fixes names, numbers and repeats in any Excel sheet, and shows every change.','contacts'],[2,'Follow-ups','Reminds people who asked but did not order. Stops when they reply or say STOP.'],[2,'Voice notes','Turns a customer’s voice note into text, so the assistant and your staff can read it.'],
[3,'Results in plain words','Ask why a campaign worked, who to follow up and what an order cost.','results'],[3,'Poster maker','Makes an offer image from your product photo and price.'],[3,'Orders from chat','Collects items, address and payment status into a sheet you confirm.'],[3,'Owner on Telegram or WhatsApp','A morning summary, with approvals from your phone.']];
const show=k=>{$('#plist').innerHTML=PL.filter(p=>k==='0'||p[0]==k).map(([r,t,d,g])=>`<div class="feat"><h3>${t}</h3><p>${d}</p>${g?`<button class="linky" data-go="${g}">See the screen</button>`:''}</div>`).join('')};
pick($('#pf'),[['1','First release'],['2','Second'],['3','Later'],['0','All 12']],'1',show);show('1');
go(location.hash.slice(1).split(/[&?]/)[0]||'ask',false);
