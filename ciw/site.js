
(()=>{const $=i=>document.getElementById(i),sea=$('sea'),wall=$('wall'),rim=$('rim'),intro=$('intro'),open=$('open'),top=$('top'),hero=$('inicio'),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(still)root.classList.add('still');
if(hero){if(still)hero.append(open);
// arco del logo, en una caja de 100 x 170
const arch=[['M',4,170],['L',4,74],['Q',15,69,14,58],['C',0,46,6,28,24,20],['C',38,13,47,9,50,0],['C',53,9,62,13,76,20],['C',94,28,100,46,86,58],['Q',85,69,96,74],['L',96,170],['Z']];
const draw=(cx,cy,s)=>arch.map(([c,...p])=>c+p.map((v,i)=>(i%2?cy+(v-85)*s:cx+(v-50)*s).toFixed(1)).join(' ')).join('');
const mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t));let q=0;
function paint(){q=0;const st=wall.ownerSVGElement.parentNode,W=st.clientWidth,H=innerWidth<=820?st.clientHeight:st.clientHeight,m=W<=820,bar=$('bar').offsetHeight,
 p=still?0:cl((scrollY-hero.offsetTop)/(hero.offsetHeight-H)/.8),R=1700/2200;
 const h0=m?Math.max(90,Math.min(H-86-intro.offsetHeight-H*.03-bar-26,W*1.25)):Math.min(H*.72,W*.72),s0=h0/170,x0=m?W/2:W*(root.dir==='rtl'?.245:.755),y0=m?88+h0/2:H*.52;
 const e=p*p*p,s=s0*Math.pow(Math.max(W/40,H/50)/s0*1.15,p*p),x=mix(x0,W/2,p),y=mix(y0,H*.5,e);
 const k=1-Math.pow(1-p,2),iw0=h0*R*1.12,iw1=Math.max(W,H*R)*1.01,iw=mix(iw0,iw1,k),ih=iw/R;
 // el arco de madera de la foto queda centrado dentro del arco del logo
 let ix=mix(x0-iw*.515,W/2-iw*.515,k),iy=mix(y0-ih*.5,H*.52-ih*.55,k);
 if(p>.6){ix=Math.min(0,Math.max(W-iw,ix));iy=Math.min(0,Math.max(H-ih,iy))}
 sea.style.width='1700px';sea.style.transform=`translate(${ix}px,${iy}px) scale(${iw/1700})`;
 const d=draw(x,y,s);wall.setAttribute('d',`M0 0H${W}V${H}H0Z`+d);$('wallp').setAttribute('d',p>.7?'':wall.getAttribute('d'));rim.setAttribute('d',draw(x,y,s*1.035));rim.style.opacity=1-cl(p*3);wall.style.display=p>=1?'none':'';
 if(!still){const o=1-cl(p*4);intro.style.opacity=o;intro.style.visibility=o?'visible':'hidden';open.style.opacity=cl((p-.8)/.2)}
 top.classList.toggle('solid',scrollY>hero.offsetTop+innerHeight*.12)}
const ask=()=>{if(!q)q=requestAnimationFrame(paint)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint();document.fonts&&document.fonts.ready.then(paint);

}
// textos de este idioma, escritos en la página
const X=JSON.parse($('x-txt').textContent),lang=root.lang,tr=k=>X.ui[k]||k;
const f=$('f'),dlg=$('dlg'),msg=$('msg');
// formulario
const v=k=>f.elements[k].value.trim();
function nights(){const a=v('a'),b=v('b');const n=a&&b?Math.round((Date.parse(b)-Date.parse(a))/864e5):0;$('nights').textContent=!f.nd.checked&&n>0?tr('m_nights')+n:'';return n}
function faith(){const b=v('bf'),g=v('gf'),E='Embracing Islam before the wedding',T='I prefer to discuss it with the imam',M=x=>x==='Muslim'||x===E;let k='';
 if(b&&g){if(b===T||g===T)k='r_talk';else if(!M(b)&&!M(g))k='r_none';else if(!M(g))k='r_groom';else if(!M(b)&&!['Christian','Jewish'].includes(b))k='r_bride';else if(b===E||g===E)k='r_conv';else k=b==='Muslim'?'r_yes':'r_book'}
 const p=$('rel');p.textContent=k&&tr(k);p.className=/groom|bride|none/.test(k)?'no':'';return k}
f.bf.onchange=f.gf.onchange=faith;
f.a.onchange=()=>{f.b.min=v('a');nights()};f.b.onchange=nights;
f.nd.onchange=()=>{f.querySelectorAll('.dt').forEach(e=>e.hidden=f.nd.checked);f.querySelectorAll('.nx').forEach(e=>e.hidden=!f.nd.checked);nights()};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(b.dataset.s)f.s.value=b.dataset.s;dlg.showModal();$('dh').focus();dlg.scrollTop=0;root.style.overflow='hidden'});
$('x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>root.style.overflow='';
const name=e=>[...e.closest('label').childNodes].find(n=>n.nodeType===3).data.trim();
const bad=(e,t)=>{msg.textContent=t;e.setAttribute('aria-invalid',true);e.focus();e.scrollIntoView({block:'center'})};
f.oninput=e=>{e.target.removeAttribute('aria-invalid');msg.textContent=''};
f.onsubmit=ev=>{ev.preventDefault();msg.textContent='';f.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));
 for(const e of f.querySelectorAll('[required]'))if(!e.closest('label').hidden&&!e.value.trim())return bad(e,tr('m_miss')+name(e));
 if(!f.nd.checked&&nights()<=0)return bad(f.b,tr('m_date'));
 if(v('t').replace(/\D/g,'').length<9||!/^(\+|00)/.test(v('t')))return bad(f.t,tr('m_tel'));
 if(!f.e.checkValidity())return bad(f.e,tr('m_mail'));if(!f.ok.checked)return bad(f.ok,tr('m_ok'));
 // el equipo lee español o inglés
 const t=k=>X.msg[k]||k,r=(k,x)=>x&&t(k)+': '+t(x),nd=f.nd.checked,xs=[...f.querySelectorAll('[name=x]:checked')].map(e=>t(e.value)).join(', ');
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
 const body=['As-salamu alaykum. '+t('Schedule a call')+': Cancun Islamic Wedding','',r('Bride’s full name',v('bride')),r('Bride’s faith',v('bf')),r('Groom’s full name',v('groom')),r('Groom’s faith',v('gf')),'Nikah: '+t(faith()),r('Country where you live',v('co')),r('Civil marriage',v('cv')),'',
 r('The wedding',v('s')),r('Number of guests',v('g')),!nd&&r('Arrival in Mexico',v('a')),!nd&&r('Departure',v('b')),!nd&&r('Hotel nights',''+nights()),nd&&t('We don’t have exact dates yet'),nd&&r('Approximate month and year',v('mo')),nd&&r('Hotel nights',v('nn')),!nd&&r('Wedding date, if you have one',v('d')),r('Accommodation',v('h')),r('Also interested in',xs),'',
 r('Email',v('e')),'WhatsApp: '+v('t'),r('Preferred day',v('cd')),t('Time, in your time zone')+': '+t(v('ct'))+(tz?' ('+tz+')':''),r('How would you like to talk?',v('cw')),r('Language',v('cl')),r('Anything else we should know',v('no'))].filter(x=>x===''||x).join('\n'),q=encodeURIComponent;
 location.href=ev.submitter&&ev.submitter.value==='m'?'mailto:info@cancunislamicwedding.com?subject='+q('Nikah: '+v('bride')+' & '+v('groom'))+'&body='+q(body.replace(/\n/g,'\r\n')):'https://wa.me/525549114170?text='+q(body)};
// menú: se cierra al tocar fuera o con Escape
addEventListener('click',e=>document.querySelectorAll('.dd[open],.mm[open]').forEach(d=>{if(!d.contains(e.target))d.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.dd[open],.mm[open]').forEach(d=>{d.open=false;d.firstElementChild.focus()})});
nights();faith();
// aviso de idioma: solo sugiere, nunca redirige
try{const seen=localStorage.getItem('ciw-lang'),want=(navigator.languages||[navigator.language]).map(x=>x.slice(0,2).toLowerCase()).find(x=>X.note[x]);
 document.querySelectorAll('.langs a').forEach(a=>a.addEventListener('click',()=>localStorage.setItem('ciw-lang',a.lang)));
 if(!seen&&want&&want!==lang){const n=X.note[want],d=document.createElement('div');d.className='sug';d.lang=want;d.dir=want==='ar'?'rtl':'ltr';d.setAttribute('role','region');d.setAttribute('aria-label',n[1]);
  const p=document.createElement('span'),a=document.createElement('a'),b=document.createElement('button');p.textContent=n[0];a.textContent=n[1];a.href=n[3];b.textContent='×';b.setAttribute('aria-label',n[2]);
  a.onclick=()=>localStorage.setItem('ciw-lang',want);b.onclick=()=>{localStorage.setItem('ciw-lang',lang);d.remove()};d.append(p,a,b);const put=()=>{if(!hero||scrollY>innerHeight*.6){document.body.append(d);removeEventListener('scroll',put)}};addEventListener('scroll',put,{passive:true});put()}}catch(e){}})();
