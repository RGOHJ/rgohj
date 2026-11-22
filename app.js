/* App RGO HJ — lógica dos cálculos. Versão 1.0 (Entrega 1). */
"use strict";
const $ = (id) => document.getElementById(id);
const DAY = 864e5;

/* ---------- utilitários ---------- */
function num(id){ const el=$(id); if(!el) return null; const v=String(el.value).replace(',','.').trim(); if(v==='') return null; const n=Number(v); return isFinite(n)?n:null; }
function dayOf(id){ const v=$(id).value; if(!v) return null; const [y,m,d]=v.split('-').map(Number); return Math.round(Date.UTC(y,m-1,d)/DAY); }
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
function fmtDate(day,wd=true){ const d=new Date(day*DAY); const s=String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear(); return wd? WD[d.getUTCDay()]+', '+s : s; }
function todayDay(){ const n=new Date(); return Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/DAY); }
function isoOf(day){ return new Date(day*DAY).toISOString().slice(0,10); }
function ga(days){ const w=Math.floor(days/7), d=days-w*7; return {w,d,short:`${w}s ${d}d`,long:`${w} semana${w===1?'':'s'} e ${d} dia${d===1?'':'s'}`}; }
function gaDaysFrom(sId,dId){ const s=num(sId); if(s===null) return null; const d=num(dId)||0; if(d<0||d>6) return NaN; return Math.round(s*7+d); }
const f1=(x)=>x.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const f0=(x)=>Math.round(x).toLocaleString('pt-BR');
function erf(x){ const s=Math.sign(x); x=Math.abs(x); const t=1/(1+0.3275911*x); const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return s*y; }
function normCdf(z){ return 0.5*(1+erf(z/Math.SQRT2)); }
function pctLabel(p){ if(p<1) return '< p1'; if(p>99) return '> p99'; return 'p'+(p<50?Math.floor(p):Math.ceil(p)); }
function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),1800); }
async function copyText(txt){
  try{ await navigator.clipboard.writeText(txt); }
  catch(e){ const ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  toast('Copiado para a área de transferência');
}
function showRes(id, html, copy){
  const el=$(id);
  if(!html){ el.classList.remove('show'); el.innerHTML=''; return; }
  el.innerHTML = html + (copy? `<div class="actions"><button class="btn ghost small" type="button">📋 Copiar resultado</button></div>`:'');
  el.classList.add('show');
  if(copy){ el.querySelector('.actions button').onclick=()=>copyText(copy); }
}
function errRes(id,msg){ showRes(id,`<div class="alert warn" style="margin:0">${msg}</div>`); }
function gauge(z){
  const pos=Math.max(0,Math.min(100,(z+3)/6*100));
  return `<div class="gauge"><div class="mk" style="left:${pos}%"></div>
    <span class="lb" style="left:18.6%">p3</span><span class="lb" style="left:28.6%">p10</span><span class="lb" style="left:50%">p50</span><span class="lb" style="left:71.4%">p90</span><span class="lb" style="left:81.4%">p97</span></div>`;
}
function classify(p){
  if(p<3)  return ['Abaixo do p3','bad'];
  if(p<10) return ['Abaixo do p10','warn'];
  if(p>97) return ['Acima do p97','bad'];
  if(p>90) return ['Acima do p90','warn'];
  return ['Adequado (p10–p90)','ok'];
}
function on(ids,fn){ ids.forEach(i=>{ const el=$(i); if(el){ el.addEventListener('input',fn); el.addEventListener('change',fn);} }); }

/* ---------- datas importantes ---------- */
function keyDates(start){
  const r=(a,b)=>`${fmtDate(start+a,false)} a ${fmtDate(start+b,false)}`;
  return [
    ['USG 1º trimestre / TN (11s–13s6d)', r(77,97)],
    ['Morfológico 2º trimestre (20s–24s)', r(140,168)],
    ['TOTG 75 g (24s–28s)', r(168,196)],
    ['28 semanas', fmtDate(start+196,false)],
    ['37 semanas (termo precoce)', fmtDate(start+259,false)],
    ['39 semanas (termo completo)', fmtDate(start+273,false)],
    ['40 semanas (DPP)', fmtDate(start+280,false)],
    ['41 semanas (termo tardio)', fmtDate(start+287,false)],
    ['42 semanas (pós-termo)', fmtDate(start+294,false)]
  ];
}
function datingBlock(start, ref, origem){
  const g=ga(ref-start); const dpp=start+280;
  let warn='';
  if(ref-start<0) return {html:`<div class="alert warn" style="margin:0">A data de referência é anterior ao início da gestação.</div>`};
  if(ref-start>44*7) warn=`<div class="alert warn">IG acima de 44 semanas — confira as datas.</div>`;
  const kd=keyDates(start).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
  const html=`<div class="big">${g.short}</div><div>${g.long} em ${fmtDate(ref)}</div>
    <dl class="kv" style="margin-top:10px"><dt>DPP</dt><dd>${fmtDate(dpp)}</dd><dt>Datação</dt><dd>${origem}</dd></dl>${warn}
    <details style="margin-top:10px"><summary style="cursor:pointer;color:var(--g700);font-weight:600">Datas importantes</summary><dl class="kv" style="margin-top:8px;font-size:14px">${kd}</dl></details>`;
  const copy=`IG: ${g.short} (${origem}) em ${fmtDate(ref,false)}. DPP: ${fmtDate(dpp,false)}.`;
  return {html,copy};
}

/* ---------- IG pela DUM ---------- */
function calcDUM(){
  const dum=dayOf('dum-dum'), ref=dayOf('dum-ref');
  if(dum===null||ref===null) return showRes('dum-res');
  const b=datingBlock(dum,ref,'DUM'); showRes('dum-res',b.html,b.copy);
}
/* ---------- IG pelo USG ---------- */
function calcUSG(){
  const d=dayOf('usg-data'), ref=dayOf('usg-ref'), g=gaDaysFrom('usg-s','usg-d');
  if(d===null||ref===null||g===null) return showRes('usg-res');
  if(isNaN(g)) return errRes('usg-res','Dias devem estar entre 0 e 6.');
  const b=datingBlock(d-g,ref,`USG de ${fmtDate(d,false)} (${ga(g).short})`); showRes('usg-res',b.html,b.copy);
}
/* ---------- IG pelo CCN (Robinson & Fleming 1975) ---------- */
function ccnDays(mm){ return 8.052*Math.sqrt(mm)+23.73; }
function calcCCN(){
  const mm=num('ccn-mm'); if(mm===null) return showRes('ccn-res');
  if(mm<=0) return errRes('ccn-res','Informe um CCN válido.');
  const g=Math.round(ccnDays(mm)); let warn='';
  if(mm<7) warn=`<div class="alert warn">CCN &lt; 7 mm: menor precisão da fórmula.</div>`;
  if(mm>84) warn=`<div class="alert warn">CCN &gt; 84 mm: fora da faixa recomendada para datação. Prefira a circunferência cefálica (CC).</div>`;
  const d=dayOf('ccn-data'), ref=dayOf('ccn-ref');
  let html=`<div class="big">${ga(g).short}</div><div>IG na data do exame para CCN de ${f1(mm)} mm</div>${warn}`;
  let copy=`CCN ${f1(mm)} mm = ${ga(g).short} (Robinson).`;
  if(d!==null && ref!==null){ const b=datingBlock(d-g,ref,`CCN de ${fmtDate(d,false)}`); html+=`<hr style="border:0;border-top:1px solid var(--line);margin:12px 0">`+b.html; copy+=' '+(b.copy||''); }
  else html+=`<div class="note">Informe a data do exame para calcular a IG atual e a DPP.</div>`;
  showRes('ccn-res',html,copy);
}
/* ---------- ACOG ---------- */
let acMode='ig';
function acogThreshold(gaDumDays){
  if(gaDumDays<=62)  return [5,'até 8s6d','CCN'];
  if(gaDumDays<=97)  return [7,'9s0d a 13s6d','CCN'];
  if(gaDumDays<=111) return [7,'14s0d a 15s6d','DBP, CC, CA, CF'];
  if(gaDumDays<=153) return [10,'16s0d a 21s6d','DBP, CC, CA, CF'];
  if(gaDumDays<=195) return [14,'22s0d a 27s6d','DBP, CC, CA, CF'];
  return [21,'28s0d ou mais','DBP, CC, CA, CF'];
}
function calcACOG(){
  const dum=dayOf('ac-dum'), d=dayOf('ac-data'), ref=dayOf('ac-ref');
  let gUS=null, origemUS='';
  if(acMode==='ig'){ gUS=gaDaysFrom('ac-s','ac-d'); if(gUS!==null&&isNaN(gUS)) return errRes('ac-res','Dias devem estar entre 0 e 6.'); origemUS=gUS!==null?ga(gUS).short:''; }
  else { const mm=num('ac-ccn'); if(mm!==null&&mm>0){ gUS=Math.round(ccnDays(mm)); origemUS=`CCN ${f1(mm)} mm = ${ga(gUS).short}`; } }
  if(dum===null||d===null||gUS===null||ref===null) return showRes('ac-res');
  const gDUM=d-dum;
  if(gDUM<0) return errRes('ac-res','A data do USG é anterior à DUM.');
  const diff=gUS-gDUM, adiff=Math.abs(diff);
  const [lim,faixa,met]=acogThreshold(gDUM);
  const redata = adiff>lim;
  const start = redata ? d-gUS : dum;
  const origem = redata ? `USG de ${fmtDate(d,false)}` : 'DUM (confirmada pelo USG)';
  const b=datingBlock(start,ref,origem);
  let extra='';
  if(gDUM>=154) extra+=`<div class="alert warn">Primeiro USG com 22 semanas ou mais: gestação considerada <b>com datação subótima</b> (ACOG).</div>`;
  if(acMode==='ccn' && num('ac-ccn')>84) extra+=`<div class="alert warn">CCN &gt; 84 mm: para datação, prefira a CC.</div>`;
  const html=`<div style="margin-bottom:8px">${redata?'<span class="tag warn">Redatar pelo USG</span>':'<span class="tag ok">Manter a DUM</span>'}</div>
    <dl class="kv"><dt>IG pela DUM na data do USG</dt><dd>${ga(gDUM).short}</dd>
    <dt>IG pelo USG</dt><dd>${origemUS}</dd>
    <dt>Diferença</dt><dd>${adiff} dia${adiff===1?'':'s'} (${diff>0?'USG maior':diff<0?'USG menor':'igual'})</dd>
    <dt>Critério (${faixa})</dt><dd>redatar se diferença &gt; ${lim} dias · ${met}</dd></dl>${extra}
    <hr style="border:0;border-top:1px solid var(--line);margin:12px 0">${b.html}`;
  const copy=`Datação (ACOG): IG pela DUM ${ga(gDUM).short} x USG ${ga(gUS).short} em ${fmtDate(d,false)}; diferença ${adiff} d (limite ${lim} d para ${faixa}) → ${redata?'redatada pelo USG':'mantida a DUM'}. ${b.copy}`;
  showRes('ac-res',html,copy);
}

/* ---------- Biometria — Hadlock 1984 ---------- */
const HAD = {
  dbp:{nome:'DBP', mean:g=>-3.08+0.41*g-0.000061*g**3, sd:0.30},
  cc: {nome:'CC',  mean:g=>-11.48+1.56*g-0.0002548*g**3, sd:1.00},
  ca: {nome:'CA',  mean:g=>-13.3+1.61*g-0.00998*g**2, sd:1.34},
  cf: {nome:'CF',  mean:g=>-3.91+0.427*g-0.0034*g**2, sd:0.30}
};
function hadlockEFW(bpd,hc,ac,fl){ // cm → g (Hadlock 1985, 4 parâmetros)
  return Math.pow(10, 1.3596 - 0.00386*ac*fl + 0.0064*hc + 0.00061*bpd*ac + 0.0424*ac + 0.174*fl);
}
function efwMean1991(g){ return Math.exp(0.578+0.332*g-0.00354*g*g); }
function calcBio(){
  const gd=gaDaysFrom('bio-s','bio-d');
  const vals={}; let lines=[];
  ['dbp','cc','ca','cf'].forEach(k=>{
    const v=num('bio-'+k); vals[k]=v;
    const E=$(`bio-${k}-e`),P=$(`bio-${k}-p`),C=$(`bio-${k}-c`);
    if(gd===null||isNaN(gd)){ E.textContent='–';P.textContent='–';C.innerHTML='–'; return; }
    const g=gd/7, m=HAD[k].mean(g)*10, sd=HAD[k].sd*10; // mm
    E.textContent=f1(m)+' mm';
    if(v===null){ P.textContent='–'; C.innerHTML='–'; return; }
    const z=(v-m)/sd, p=normCdf(z)*100, [lab,cls]=classify(p);
    P.textContent=pctLabel(p); C.innerHTML=`<span class="tag ${cls}">${lab}</span>`;
    lines.push(`${HAD[k].nome} ${f1(v)} mm (${pctLabel(p)})`);
  });
  if(gd===null) return showRes('bio-res', `<div class="note" style="margin:0">Informe a IG para calcular os percentis.</div>`);
  if(isNaN(gd)) return errRes('bio-res','Dias devem estar entre 0 e 6.');
  const g=gd/7; let warn='';
  if(g<14||g>40) warn+=`<div class="alert warn">IG fora da faixa principal das curvas de Hadlock (14–40 semanas): interpretar com cautela.</div>`;
  let efw=null, origem='';
  if(['dbp','cc','ca','cf'].every(k=>vals[k]!==null)){ efw=hadlockEFW(vals.dbp/10,vals.cc/10,vals.ca/10,vals.cf/10); origem='calculado (Hadlock DBP, CC, CA, CF)'; }
  else if(num('bio-pfe')!==null){ efw=num('bio-pfe'); origem='informado'; }
  let html='', copy=`IG ${ga(gd).short}. `+(lines.length?lines.join('; ')+'. ':'');
  if(efw!==null){
    const m=efwMean1991(g), z=(efw-m)/(0.127*m), p=normCdf(z)*100;
    let cl,cls; if(p<10){cl='PIG — abaixo do p10';cls='warn';} else if(p>90){cl='GIG — acima do p90';cls='warn';} else {cl='AIG — adequado';cls='ok';}
    if(p<3){cls='bad';}
    const p10=m*(1-1.2816*0.127), p90=m*(1+1.2816*0.127), p3=m*(1-1.8808*0.127);
    html+=`<div class="big">PFE ${f0(efw)} g · ${pctLabel(p)}</div><div><span class="tag ${cls}">${cl}</span> <span class="note">(${origem})</span></div>${gauge(z)}
      <dl class="kv"><dt>Hadlock para ${ga(gd).short}</dt><dd>p3 ${f0(p3)} g · p10 ${f0(p10)} g · p50 ${f0(m)} g · p90 ${f0(p90)} g</dd></dl>`;
    if(p<3) html+=`<div class="alert bad">PFE abaixo do p3 — critério isolado de restrição de crescimento fetal. Complementar com Doppler (umbilical, ACM, RCP, uterinas).</div>`;
    else if(p<10) html+=`<div class="alert warn">PFE abaixo do p10 — avaliar Doppler para diferenciar PIG de RCF.</div>`;
    if(g>40) html+=`<div class="alert warn">Curva de peso de Hadlock vai até 40 semanas: valores acima disso são extrapolados.</div>`;
    copy+=`PFE ${f0(efw)} g (${pctLabel(p)} Hadlock) — ${cl}.`;
  } else {
    html+=`<div class="note" style="margin:0">Preencha as 4 medidas ou informe o PFE do laudo.</div>`;
  }
  showRes('bio-res',html+warn, efw!==null||lines.length?copy:null);
}

/* ---------- Altura uterina ---------- */
function ig21At(g){ // g em semanas (decimal) → [média, dp]
  if(g<16||g>40) return null;
  const a=Math.floor(g), b=Math.min(40,a+1), t=g-a;
  const ra=AU_IG21[a], rb=AU_IG21[b];
  const sd=(r)=>(r[2]-r[1])/6;
  return [ra[0]+(rb[0]-ra[0])*t, sd(ra)+(sd(rb)-sd(ra))*t];
}
function calcAU(){
  const gd=gaDaysFrom('au-s','au-d'), au=num('au-cm');
  drawAU(gd, au);
  if(gd===null||au===null) return showRes('au-res');
  if(isNaN(gd)) return errRes('au-res','Dias devem estar entre 0 e 6.');
  const g=gd/7, w=Math.floor(g); let html='', copy=`AU ${f1(au)} cm com ${ga(gd).short}: `;
  // CLAP
  const c=AU_CLAP[w];
  html+=`<h2 style="font-size:15px;margin:0 0 6px">CLAP / Ministério da Saúde</h2>`;
  if(c){
    let tg; if(au<c[0]) tg=['Abaixo do p10','warn']; else if(au>c[1]) tg=['Acima do p90','warn']; else tg=['Adequada (p10–p90)','ok'];
    html+=`<div><span class="tag ${tg[1]}">${tg[0]}</span> &nbsp;p10 ${c[0]} cm · p90 ${c[1]} cm (${w} semanas)</div>`;
    copy+=`CLAP ${tg[0].toLowerCase()} (p10 ${c[0]}–p90 ${c[1]} cm); `;
  } else { html+=`<div class="note">Curva do CLAP disponível de 13 a 40 semanas.</div>`; }
  // INTERGROWTH
  html+=`<h2 style="font-size:15px;margin:14px 0 6px">INTERGROWTH-21st</h2>`;
  const ig=ig21At(g);
  if(ig){
    const z=(au-ig[0])/ig[1], p=normCdf(z)*100, [lab,cls]=classify(p);
    html+=`<div><b>${pctLabel(p)}</b> &nbsp;<span class="tag ${cls}">${lab}</span></div>${gauge(z)}
      <div class="note" style="margin-top:0">Para ${ga(gd).short}: p10 ${f1(ig[0]-1.2816*ig[1])} · p50 ${f1(ig[0])} · p90 ${f1(ig[0]+1.2816*ig[1])} cm</div>`;
    copy+=`INTERGROWTH ${pctLabel(p)} (${lab.toLowerCase()}).`;
  } else { html+=`<div class="note">Padrão INTERGROWTH-21st disponível de 16 a 40 semanas.</div>`; }
  if((c&&(au<c[0]))||(ig&&normCdf((au-ig[0])/ig[1])<0.1)) html+=`<div class="alert warn">AU abaixo do esperado: considerar USG para avaliação do crescimento fetal e do líquido amniótico.</div>`;
  showRes('au-res',html,copy);
}
function drawAU(gd, au){
  const W=460,H=300,L=38,R=10,T=10,B=30, x0=13,x1=40,y0=5,y1=45;
  const X=g=>L+(g-x0)/(x1-x0)*(W-L-R), Y=v=>T+(1-(v-y0)/(y1-y0))*(H-T-B);
  let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" font-family="system-ui" font-size="10">`;
  for(let v=5;v<=45;v+=5){ s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#E3EAE6"/><text x="${L-6}" y="${Y(v)+3}" text-anchor="end" fill="#5B6B62">${v}</text>`; }
  for(let g=14;g<=40;g+=2){ s+=`<text x="${X(g)}" y="${H-12}" text-anchor="middle" fill="#5B6B62">${g}</text>`; }
  s+=`<text x="${(W+L)/2}" y="${H-1}" text-anchor="middle" fill="#5B6B62">semanas</text><text x="10" y="${T+8}" fill="#5B6B62">cm</text>`;
  const ws=Object.keys(AU_CLAP).map(Number);
  const up=ws.map(w=>`${X(w)},${Y(AU_CLAP[w][1])}`).join(' '), lo=ws.slice().reverse().map(w=>`${X(w)},${Y(AU_CLAP[w][0])}`).join(' ');
  s+=`<polygon points="${up} ${lo}" fill="#BFE3CC" opacity=".75"/>`;
  const iw=Object.keys(AU_IG21).map(Number);
  const line=(k)=>iw.map(w=>{const r=AU_IG21[w], sd=(r[2]-r[1])/6; return `${X(w)},${Y(r[0]+k*sd)}`;}).join(' ');
  s+=`<polyline points="${line(-1.2816)}" fill="none" stroke="#0F5A36" stroke-dasharray="4 3"/><polyline points="${line(1.2816)}" fill="none" stroke="#0F5A36" stroke-dasharray="4 3"/>`;
  if(gd!==null&&!isNaN(gd)&&au!==null){ const g=gd/7; if(g>=13&&g<=40&&au>=y0&&au<=y1) s+=`<circle cx="${X(g)}" cy="${Y(au)}" r="5.5" fill="#B42318" stroke="#fff" stroke-width="2"/>`; }
  s+=`</svg>`; $('au-chart').innerHTML=s;
}

/* ---------- Glicemias ---------- */
function calcGL(){
  let n=num('gl-n'), a=num('gl-a'), t=num('gl-t');
  const k=[n,a,t].filter(v=>v!==null).length;
  if(k<2) return showRes('gl-res');
  if([n,a,t].some(v=>v!==null&&(v<0||!Number.isInteger(v)))) return errRes('gl-res','Use números inteiros, sem valores negativos.');
  if(k===3 && n+a!==t) return errRes('gl-res',`Normais (${n}) + alteradas (${a}) não somam o total (${t}). Deixe um dos campos em branco.`);
  if(t===null) t=n+a; else if(a===null) a=t-n; else if(n===null) n=t-a;
  if(n<0||a<0) return errRes('gl-res','O total não pode ser menor que as normais ou alteradas.');
  if(t===0) return errRes('gl-res','O total deve ser maior que zero.');
  const p=n/t*100, ok=p>=70;
  const html=`<div class="big">${f1(p)}% dentro da meta</div>
    <div style="margin:6px 0 4px">${ok?'<span class="tag ok">Controle adequado (≥ 70%)</span>':'<span class="tag bad">Controle inadequado (&lt; 70%)</span>'}</div>
    <dl class="kv" style="margin-top:8px"><dt>Normais</dt><dd>${n}</dd><dt>Alteradas</dt><dd>${a} (${f1(a/t*100)}%)</dd><dt>Total</dt><dd>${t}</dd></dl>`;
  showRes('gl-res',html,`Perfil glicêmico: ${n}/${t} medidas na meta (${f1(p)}%) — ${ok?'controle adequado':'controle inadequado'} (meta ≥ 70%).`);
}

/* ---------- IMC ---------- */
function calcIMC(){
  const p=num('imc-p'), h=num('imc-h'), pa=num('imc-pa');
  if(p===null||h===null) return showRes('imc-res');
  if(p<=0||h<100||h>230) return errRes('imc-res','Confira peso e altura (altura em centímetros).');
  const imc=p/((h/100)**2);
  let cl,faixa,cls;
  if(imc<18.5){cl='Baixo peso';faixa=[9.7,12.2];cls='warn';}
  else if(imc<25){cl='Eutrofia';faixa=[8,12];cls='ok';}
  else if(imc<30){cl='Sobrepeso';faixa=[7,9];cls='warn';}
  else {cl='Obesidade';faixa=[5,7.2];cls='bad';}
  let html=`<div class="big">IMC ${f1(imc)} kg/m²</div><div style="margin:6px 0"><span class="tag ${cls}">${cl}</span></div>
    <dl class="kv"><dt>Ganho recomendado até 40 sem</dt><dd>${f1(faixa[0])} a ${f1(faixa[1])} kg</dd>`;
  let copy=`IMC pré-gestacional ${f1(imc)} kg/m² (${cl}); ganho recomendado até 40 semanas: ${f1(faixa[0])}–${f1(faixa[1])} kg (Kac 2021).`;
  if(pa!==null){ const gn=pa-p; html+=`<dt>Ganho até agora</dt><dd>${gn>=0?'+':''}${f1(gn)} kg</dd>`; copy+=` Ganho atual: ${f1(gn)} kg.`;
    if(gn>faixa[1]) html+=`</dl><div class="alert warn">O ganho atual já ultrapassa o total recomendado para a gestação.</div>`; else html+='</dl>';
  } else html+='</dl>';
  html+=`<div class="note">Para avaliar o ganho semana a semana, use as curvas da Caderneta da Gestante (Kac 2021).</div>`;
  showRes('imc-res',html,copy);
}

/* ---------- formulários de escores (radio) ---------- */
function radioGroup(name, title, opts, inline=true){
  return `<div class="q"><div class="qt">${title}</div><div class="opts ${inline?'inline':''}">`+
    opts.map(([t,v],i)=>`<label class="opt"><input type="radio" name="${name}" value="${v}"><span>${t}</span></label>`).join('')+`</div></div>`;
}
function readRadios(names){ return names.map(n=>{ const el=document.querySelector(`input[name="${n}"]:checked`); return el?Number(el.value):null; }); }
function markSel(container){ container.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o.querySelector('input').checked)); }
function resetBtn(fn){ return `<button class="btn ghost small" type="button" data-reset="${fn}" style="margin-top:6px">Limpar</button>`; }

/* Bishop */
function buildBishop(){
  const c=$('bishop-form');
  c.innerHTML = radioGroup('bs1','Dilatação',[['Fechado',0],['1–2 cm',1],['3–4 cm',2],['≥ 5 cm',3]])+
    radioGroup('bs2','Apagamento',[['0–30%',0],['40–50%',1],['60–70%',2],['≥ 80%',3]])+
    radioGroup('bs3','Altura da apresentação (De Lee)',[['−3',0],['−2',1],['−1 / 0',2],['+1 / +2',3]])+
    radioGroup('bs4','Consistência',[['Firme',0],['Média',1],['Amolecida',2]])+
    radioGroup('bs5','Posição',[['Posterior',0],['Intermediária',1],['Anterior / centralizada',2]])+
    `<div class="res" id="bishop-res"></div>`+resetBtn('bishop')+
    `<div class="ref">Bishop EH. Obstet Gynecol 1964. Classificação institucional: ≤ 5 desfavorável · 6–7 intermediário · ≥ 8 favorável.</div>`;
  c.addEventListener('change',()=>{ markSel(c); calcBishop(); });
}
function calcBishop(){
  const v=readRadios(['bs1','bs2','bs3','bs4','bs5']); const k=v.filter(x=>x!==null).length;
  if(k===0) return showRes('bishop-res');
  const s=v.reduce((a,b)=>a+(b||0),0);
  let cl,cls; if(s<=5){cl='Colo desfavorável';cls='bad';} else if(s<=7){cl='Colo intermediário';cls='warn';} else {cl='Colo favorável';cls='ok';}
  const parcial = k<5 ? `<div class="note">Faltam ${5-k} item(ns) — escore parcial.</div>`:'';
  showRes('bishop-res',`<div class="big">Bishop ${s}</div><div style="margin-top:6px"><span class="tag ${cls}">${cl}</span></div>${parcial}`,
    k===5?`Índice de Bishop: ${s} (${cl.toLowerCase()}).`:null);
}

/* PUQE-24 */
function buildPUQE(){
  const c=$('puqe-form');
  c.innerHTML = radioGroup('pq1','1. Nas últimas 24 horas, por quanto tempo você se sentiu nauseada ou com o estômago enjoado?',[['Nenhum',1],['≤ 1 hora',2],['2–3 horas',3],['4–6 horas',4],['> 6 horas',5]])+
    radioGroup('pq2','2. Nas últimas 24 horas, quantas vezes você vomitou?',[['Nenhuma',1],['1–2 vezes',2],['3–4 vezes',3],['5–6 vezes',4],['≥ 7 vezes',5]])+
    radioGroup('pq3','3. Nas últimas 24 horas, quantas vezes teve ânsia de vômito sem vomitar?',[['Nenhuma',1],['1–2 vezes',2],['3–4 vezes',3],['5–6 vezes',4],['≥ 7 vezes',5]])+
    `<div class="res" id="puqe-res"></div>`+resetBtn('puqe')+
    `<div class="ref">PUQE-24 (Koren 2002; Ebrahimi 2009). Pontuação 3–15: ≤ 6 leve · 7–11 moderada · ≥ 12 grave.</div>`;
  c.addEventListener('change',()=>{ markSel(c); calcPUQE(); });
}
function calcPUQE(){
  const v=readRadios(['pq1','pq2','pq3']); if(v.some(x=>x===null)) return showRes('puqe-res', v.some(x=>x!==null)?`<div class="note" style="margin:0">Responda as 3 perguntas.</div>`:null);
  const s=v[0]+v[1]+v[2]; let cl,cls;
  if(s<=6){cl='Náuseas e vômitos leves';cls='ok';} else if(s<=11){cl='Náuseas e vômitos moderados';cls='warn';} else {cl='Náuseas e vômitos graves';cls='bad';}
  let html=`<div class="big">PUQE ${s}</div><div style="margin-top:6px"><span class="tag ${cls}">${cl}</span></div>`;
  if(s>=12) html+=`<div class="alert bad">Escore grave: avaliar desidratação, distúrbios hidroeletrolíticos, cetonúria e perda de peso (hiperêmese gravídica).</div>`;
  showRes('puqe-res',html,`PUQE-24: ${s} pontos (${cl.toLowerCase()}).`);
}

/* EPDS */
function buildEPDS(){
  const c=$('epds-form');
  c.innerHTML = EPDS.map(([t,opts],i)=>radioGroup('ep'+i,`${i+1}. ${t}`,opts,false)).join('')+
    `<div class="res" id="epds-res"></div>`+resetBtn('epds')+
    `<div class="ref">EPDS (Cox 1987; versão brasileira Santos 2007). Classificação institucional: 0–9 baixa probabilidade · 10–12 atenção · ≥ 13 alta probabilidade de depressão. Qualquer pontuação no item 10 exige avaliação imediata, independentemente do total.</div>`;
  c.addEventListener('change',()=>{ markSel(c); calcEPDS(); });
}
function calcEPDS(){
  const v=readRadios(EPDS.map((_,i)=>'ep'+i)); const k=v.filter(x=>x!==null).length;
  if(k===0) return showRes('epds-res');
  let html='', copy=null;
  const item10=v[9];
  if(item10!==null && item10>0) html+=`<div class="alert bad" style="margin-top:0"><b>Item 10 pontuado (pensamentos de se machucar).</b> Avaliação imediata do risco de autoagressão, independentemente do escore total. Acione a equipe de saúde mental / psiquiatria conforme o fluxo institucional. CVV: ligue 188 (24 h).</div>`;
  if(k<10){ html+=`<div class="note">Respondidas ${k} de 10 perguntas.</div>`; return showRes('epds-res',html); }
  const s=v.reduce((a,b)=>a+b,0); let cl,cls;
  if(s<=9){cl='Baixa probabilidade de depressão';cls='ok';} else if(s<=12){cl='Atenção — reavaliar';cls='warn';} else {cl='Alta probabilidade de depressão';cls='bad';}
  html=`<div class="big">EPDS ${s}</div><div style="margin:6px 0 4px"><span class="tag ${cls}">${cl}</span></div>`+html;
  if(s>=13) html+=`<div class="alert warn">Encaminhar para avaliação diagnóstica e acompanhamento em saúde mental.</div>`;
  copy=`EPDS: ${s} pontos (${cl.toLowerCase()})${item10>0?'; item 10 positivo — avaliação imediata':''}.`;
  showRes('epds-res',html,copy);
}

/* ---------- CID ---------- */
let cidTab='Obstetrícia';
function norm(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(); }
function renderCID(){
  const q=norm($('cid-q').value.trim());
  let list=[];
  Object.entries(CIDS).forEach(([sec,arr])=>{ if(cidTab==='*'||cidTab===sec) arr.forEach(x=>list.push(x)); });
  if(q) list=list.filter(([c,d])=>norm(c).includes(q)||norm(d).includes(q));
  $('cid-list').innerHTML = list.length? list.map(([c,d])=>`<div class="cid"><code>${c}</code><span>${d}</span><button class="btn ghost small" data-cid="${c} — ${d}">📋 Copiar</button></div>`).join('')
    : `<div class="note">Nenhum código encontrado.</div>`;
}

/* ---------- Impressos ---------- */
let ppHoras='1';
function sheetHead(title){
  const nome=$('pr-nome').value.trim(), pr=$('pr-pront').value.trim();
  return `<div class="sh-head"><svg viewBox="0 0 200 220" style="color:#0F5A36"><use href="#emb"/></svg>
    <div class="t"><b>RGO HJ · HOSPITAL JARAGUÁ</b><small>Residência Médica em Ginecologia e Obstetrícia</small></div></div>
    <h3>${title}</h3>
    <div class="pid"><div>Nome: ${nome?escapeHTML(nome):''}</div><div>Prontuário: ${pr?escapeHTML(pr):''}</div><div>IG início: </div></div>`;
}
function escapeHTML(s){ return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function dateCells(i){ const ini=dayOf('pr-ini'); return ini===null?'':fmtDate(ini+i,false).slice(0,5); }
function buildSheet(kind){
  let h='', land=false;
  if(kind==='pa'){
    h=sheetHead('Controle de Pressão Arterial')+
    `<div class="meta"><b>Como medir:</b> sentada, após 5 minutos de repouso, braço apoiado na altura do coração, sem ter fumado ou tomado café nos 30 minutos anteriores.</div>
    <table><thead><tr><th rowspan="2" style="width:6%">Dia</th><th rowspan="2" style="width:9%">Data</th><th colspan="2">Manhã</th><th colspan="2">Tarde</th><th colspan="2">Noite</th><th rowspan="2" style="width:22%">Sintomas / observações</th></tr>
    <tr><th>Hora</th><th>PA (mmHg)</th><th>Hora</th><th>PA (mmHg)</th><th>Hora</th><th>PA (mmHg)</th></tr></thead><tbody>`+
    Array.from({length:31},(_,i)=>`<tr><td>${i+1}</td><td>${dateCells(i)}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')+
    `</tbody></table><div class="foot"><b>Avise a equipe</b> se a PA for ≥ 140/90 mmHg em duas medidas. <b>Procure o Pronto Atendimento Obstétrico</b> se a PA for ≥ 160/110 mmHg ou se tiver dor de cabeça forte, visão embaçada ou pontos brilhantes, dor no estômago ou abaixo das costelas à direita, falta de ar ou inchaço súbito. Traga esta folha em todas as consultas.</div>`;
  } else if(kind==='dmg'){
    const meta = ppHoras==='1' ? '1 hora após o início da refeição: &lt; 140 mg/dL' : '2 horas após o início da refeição: &lt; 120 mg/dL';
    h=sheetHead('Controle de Glicemia Capilar — Diabetes Gestacional')+
    `<div class="meta"><b>Metas:</b> jejum &lt; 95 mg/dL · ${meta}. Medir ${ppHoras} h após o <b>início</b> de cada refeição.</div>
    <table><thead><tr><th style="width:6%">Dia</th><th style="width:9%">Data</th><th>Jejum</th><th>${ppHoras} h após café</th><th>${ppHoras} h após almoço</th><th>${ppHoras} h após jantar</th><th style="width:28%">Observações (alimentação, atividade)</th></tr></thead><tbody>`+
    Array.from({length:31},(_,i)=>`<tr><td>${i+1}</td><td>${dateCells(i)}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')+
    `</tbody></table><div class="foot">Anote todos os valores, inclusive os alterados. Traga esta folha e o glicosímetro em todas as consultas.</div>`;
  } else {
    land=true;
    h=sheetHead('Controle de Glicemia Capilar — Diabetes Prévio (perfil de 7 pontos)')+
    `<div class="meta"><b>Metas:</b> jejum e pré-prandiais &lt; 95 mg/dL · 1 h pós-prandial &lt; 140 mg/dL · 2 h pós-prandial &lt; 120 mg/dL. <b>Glicemia &lt; 70 mg/dL:</b> faça a correção de hipoglicemia orientada pela equipe e anote.</div>
    <table><thead><tr><th rowspan="2" style="width:4%">Dia</th><th rowspan="2" style="width:6%">Data</th><th colspan="7">Glicemia capilar (mg/dL)</th><th colspan="4">Insulina (UI)</th><th rowspan="2" style="width:17%">Hipoglicemia / observações</th></tr>
    <tr><th>Jejum</th><th>Após café</th><th>Antes almoço</th><th>Após almoço</th><th>Antes jantar</th><th>Após jantar</th><th>Madrugada (3 h)</th><th>Manhã</th><th>Almoço</th><th>Jantar</th><th>Noite</th></tr></thead><tbody>`+
    Array.from({length:31},(_,i)=>`<tr><td>${i+1}</td><td>${dateCells(i)}</td>${'<td></td>'.repeat(12)}</tr>`).join('')+
    `</tbody></table><div class="foot">Anote o tipo de insulina na primeira linha de doses. Traga esta folha e o glicosímetro em todas as consultas.</div>`;
  }
  return {html:`<div class="sheet">${h}</div>`, land};
}
function applySheet(kind){
  const {html,land}=buildSheet(kind);
  $('print-area').innerHTML=html;
  let st=$('pagestyle'); if(!st){ st=document.createElement('style'); st.id='pagestyle'; document.head.appendChild(st); }
  st.textContent = land ? '@media print{@page{size:A4 landscape;margin:8mm}.sheet td{height:4mm;font-size:8pt}.sheet .sh-head{padding-bottom:3px;margin-bottom:4px}.sheet h3{margin:0 0 3px;font-size:11.5pt}.sheet .sh-head svg{width:24px;height:29px}.sheet .pid{margin-bottom:3px;font-size:9pt}.sheet .meta{padding:2px 6px;margin-bottom:3px}}' : '@media print{.sheet td{height:6.1mm}}';
}
function printSheet(kind){ applySheet(kind); setTimeout(()=>window.print(),50); }

/* ---------- roteamento ---------- */
function route(){
  const id=(location.hash||'#inicio').slice(1);
  const page=$(id)&&$(id).classList.contains('page')?id:'inicio';
  document.querySelectorAll('section.page').forEach(s=>s.classList.toggle('active',s.id===page));
  document.querySelectorAll('nav.side a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+page));
  document.body.classList.remove('navopen');
  window.scrollTo(0,0);
}

/* ---------- inicialização ---------- */
function segmented(id, cb){
  const s=$(id); s.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); cb(b.dataset.v); });
}
document.addEventListener('DOMContentLoaded',()=>{
  const t=isoOf(todayDay());
  document.querySelectorAll('.ref-today').forEach(el=>el.value=t);
  on(['dum-dum','dum-ref'],calcDUM);
  on(['usg-data','usg-s','usg-d','usg-ref'],calcUSG);
  on(['ccn-mm','ccn-data','ccn-ref'],calcCCN);
  on(['ac-dum','ac-data','ac-s','ac-d','ac-ccn','ac-ref'],calcACOG);
  segmented('ac-mode',v=>{ acMode=v; $('ac-ig').style.display=v==='ig'?'':'none'; $('ac-ccnrow').style.display=v==='ccn'?'':'none'; calcACOG(); });
  on(['bio-s','bio-d','bio-dbp','bio-cc','bio-ca','bio-cf','bio-pfe'],calcBio);
  on(['au-s','au-d','au-cm'],calcAU); drawAU(null,null);
  on(['gl-n','gl-a','gl-t'],calcGL);
  on(['imc-p','imc-h','imc-pa'],calcIMC);
  buildBishop(); buildPUQE(); buildEPDS();
  document.addEventListener('click',e=>{
    const r=e.target.closest('[data-reset]'); if(r){ const c=r.closest('.card'); c.querySelectorAll('input[type=radio]').forEach(i=>i.checked=false); markSel(c); ({bishop:calcBishop,puqe:calcPUQE,epds:calcEPDS})[r.dataset.reset](); }
    const cb=e.target.closest('[data-cid]'); if(cb) copyText(cb.dataset.cid);
    const pb=e.target.closest('[data-print]'); if(pb) printSheet(pb.dataset.print);
  });
  segmented('cid-tab',v=>{ cidTab=v; renderCID(); }); on(['cid-q'],renderCID); renderCID();
  segmented('pr-pp',v=>{ ppHoras=v; });
  window.addEventListener('hashchange',route); route();
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
});

/* =====================================================================
   v1.1 — cópia da IG para o prontuário, Doppler (FMF) e RCF (Barcelona)
   ===================================================================== */

/* ---------- IG DUM + IG US para o prontuário ---------- */
function prontText(){
  const lines=[];
  const dum=dayOf('dum-dum'), refD=dayOf('dum-ref');
  if(dum!==null&&refD!==null&&refD>=dum) lines.push(`IG DUM: ${ga(refD-dum).short} | DUM: ${fmtDate(dum,false)}`);
  const ud=dayOf('usg-data'), refU=dayOf('usg-ref'), g=gaDaysFrom('usg-s','usg-d');
  if(ud!==null&&refU!==null&&g!==null&&!isNaN(g)&&refU>=ud-g) lines.push(`IG US: ${ga(refU-(ud-g)).short} | US: ${fmtDate(ud,false)} com ${ga(g).short}`);
  return lines.join('\n');
}
function updPront(){
  const t=prontText(), el=$('pront-txt');
  el.textContent = t || 'Preencha a DUM e/ou o 1º USG.';
  el.style.color = t ? 'var(--ink)' : 'var(--muted)';
}

/* ---------- Doppler ---------- */
const L10=Math.log10;
function dopRef(gd, idx){ // idx 0=AU,1=ACM,2=RCP → {p5,p50,p95,sd(log10),out}
  const wf=(gd-3)/7; let a=Math.floor(wf); a=Math.max(20,Math.min(40,a)); const b=a+1, t=wf-a;
  const ra=DOP_FMF[a], rb=DOP_FMF[b], k=idx*3;
  const lerp=(i)=>Math.pow(10, L10(ra[k+i])+(L10(rb[k+i])-L10(ra[k+i]))*t);
  const p5=lerp(0),p50=lerp(1),p95=lerp(2);
  return {p5,p50,p95,sd:(L10(p95)-L10(p5))/(2*1.6449),out:(gd<140||gd>293)};
}
function utaRef(gd){
  const wf=gd/7; let a=Math.floor(wf); a=Math.max(11,Math.min(40,a)); const b=a+1, t=wf-a;
  const ra=UTA_GOMEZ[a], rb=UTA_GOMEZ[b];
  const lerp=(i)=>ra[i]+(rb[i]-ra[i])*t;
  const p5=lerp(0),p50=lerp(1),p95=lerp(2);
  return {p5,p50,p95,sd:(Math.log(p95)-Math.log(p5))/(2*1.6449),out:(gd<77||gd>293)};
}
const f2=(x)=>x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
let DOP={}; // estado compartilhado com o cartão de RCF
function calcDoppler(){
  const gd=gaDaysFrom('dp-s','dp-d');
  const ua=num('dp-ua'), mca=num('dp-mca');
  let utm=num('dp-utm'); const utd=num('dp-utd'), ute=num('dp-ute');
  let utOrig='informado';
  if(utd!==null&&ute!==null){ utm=(utd+ute)/2; utOrig=`média de ${f2(utd)} e ${f2(ute)}`; }
  DOP={gd, ua:null, mca:null, cpr:null, uta:null};
  const body=$('dp-body');
  if(gd===null||isNaN(gd)){ body.innerHTML=`<tr><td colspan="5" class="note">${gd===null?'Informe a IG e os índices.':'Dias devem estar entre 0 e 6.'}</td></tr>`; showRes('dp-res'); calcRCF(); return; }
  const rows=[], copy=[], alerts=[];
  function row(nome,val,ref,dir,key,extra=''){
    if(val===null||val<=0) return;
    const z=(key==='uta'?(Math.log(val)-Math.log(ref.p50)):(L10(val)-L10(ref.p50)))/ref.sd;
    const p=normCdf(z)*100;
    let tag='<span class="tag ok">Normal</span>', abn=false;
    if(dir==='hi' && val>ref.p95){ tag='<span class="tag bad">&gt; p95</span>'; abn=true; }
    if(dir==='lo' && val<ref.p5){ tag='<span class="tag bad">&lt; p5</span>'; abn=true; }
    DOP[key]={val,p,abn};
    rows.push(`<tr><td><b>${nome}</b>${extra?`<div class="note" style="margin:0">${extra}</div>`:''}</td><td>${f2(val)}</td><td style="font-size:13px">${f2(ref.p5)} · ${f2(ref.p50)} · ${f2(ref.p95)}</td><td>${pctLabel(p)}</td><td>${tag}</td></tr>`);
    copy.push(`${nome} ${f2(val)} (${pctLabel(p)}${abn?(dir==='hi'?', > p95':', < p5'):''})`);
    if(ref.out) alerts.push(`${nome}: IG fora da faixa da referência — valores extrapolados.`);
  }
  if(ua!==null) row('IP AU',ua,dopRef(gd,0),'hi','ua');
  if(mca!==null) row('IP ACM',mca,dopRef(gd,1),'lo','mca');
  if(ua!==null&&mca!==null&&ua>0) row('RCP',mca/ua,dopRef(gd,2),'lo','cpr','IP ACM ÷ IP AU');
  if(utm!==null) row('IP médio uterinas',utm,utaRef(gd),'hi','uta',utOrig);
  body.innerHTML = rows.length? rows.join('') : `<tr><td colspan="5" class="note">Informe os índices de pulsatilidade.</td></tr>`;
  if(rows.length){
    let html='';
    if(gd<140 && (ua!==null||mca!==null)) html+=`<div class="alert warn" style="margin-top:0">A referência da FMF para AU, ACM e RCP começa em 20 semanas.</div>`;
    alerts.forEach(a=>html+=`<div class="alert warn">${a}</div>`);
    if(DOP.cpr&&DOP.cpr.abn) html+=`<div class="alert warn">RCP &lt; p5 sugere redistribuição de fluxo (centralização). Para a RCF, confirmar em 2 medidas com intervalo &gt; 12 h.</div>`;
    showRes('dp-res', html||'<div class="note" style="margin:0">Resultados na tabela acima.</div>', `Doppler (${ga(gd).short}): `+copy.join('; ')+'. Referências: FMF (AU, ACM, RCP) e Gómez 2008 (uterinas).');
  } else showRes('dp-res');
  calcRCF();
}

/* ---------- RCF — Barcelona ---------- */
function chk(id){ return $(id).checked; }
function calcRCF(){
  const gd=DOP.gd, pfe=num('rc-pfe');
  $('rc-pct').value='';
  if(gd===null||gd===undefined||isNaN(gd)) return showRes('rc-res', `<div class="note" style="margin:0">Informe a IG no cartão do Doppler.</div>`);
  if(pfe===null) return showRes('rc-res', `<div class="note" style="margin:0">Informe o peso fetal estimado.</div>`);
  const g=gd/7, m=efwMean1991(g), z=(pfe-m)/(0.127*m), p=normCdf(z)*100;
  $('rc-pct').value=pctLabel(p);
  const lt10=p<10, lt3=p<3;
  const cpr=DOP.cpr&&DOP.cpr.abn, mca=DOP.mca&&DOP.mca.abn, ua=DOP.ua&&DOP.ua.abn, uta=DOP.uta&&DOP.uta.abn;
  const aedv=chk('rc-aedv'), redv=chk('rc-redv'), dvpi=chk('rc-dvpi'), dva=chk('rc-dva'), ctg=chk('rc-ctg'), pe=chk('rc-pe');
  const faltam=[]; if(!DOP.ua) faltam.push('IP AU'); if(!DOP.mca) faltam.push('IP ACM'); if(!DOP.uta) faltam.push('IP uterinas');
  let est=null, crit=[], seg='', parto='', via='', cls='warn';
  if(!lt10){
    const any=cpr||mca||ua||uta||aedv||redv||dvpi||dva;
    let html=`<div class="big">PFE ${pctLabel(p)}</div><div style="margin-top:6px"><span class="tag ok">Não é PEG nem RCF (PFE ≥ p10)</span></div>`;
    if(any) html+=`<div class="alert warn">Doppler alterado em feto com PFE ≥ p10: não se aplica o estadiamento de Barcelona. Avaliar individualmente (ex.: RCP &lt; p5 no termo associa-se a pior desfecho perinatal; considerar velocidade de crescimento).</div>`;
    return showRes('rc-res',html,`PFE ${f0(pfe)} g (${pctLabel(p)} Hadlock) com ${ga(gd).short}: não preenche critério de PEG/RCF.`);
  }
  if(dva||ctg){ est='IV'; if(dva) crit.push('DV com onda a ausente/reversa ou pulsação venosa umbilical'); if(ctg) crit.push('CTG alterada'); }
  else if(redv||dvpi){ est='III'; if(redv) crit.push('diástole reversa na AU'); if(dvpi) crit.push('IP do DV > p95'); }
  else if(aedv){ est='II'; crit.push('diástole zero na AU'); }
  else if(lt3||cpr||mca||ua||uta){ est='I'; if(lt3) crit.push('PFE < p3'); if(cpr) crit.push('RCP < p5'); if(mca) crit.push('IP ACM < p5'); if(ua) crit.push('IP AU > p95'); if(uta) crit.push('IP médio uterinas > p95'); }
  let titulo, html='';
  if(!est){
    titulo='PEG (pequeno para a idade gestacional)'; cls='warn';
    seg='a cada 2–3 semanas'; parto='a partir de 40 semanas'; via='parto vaginal não contraindicado';
    crit.push('PFE entre p3 e p10 com Doppler normal');
  } else {
    titulo=`RCF estágio ${est}`; cls= est==='I'?'warn':'bad';
    if(est==='I'){
      seg='a cada 1–2 semanas'; via='parto vaginal não contraindicado (com IP ACM < p5, risco de cesárea urgente ≈ 50%)';
      const p=[];
      if(cpr||mca) p.push('RCP/ACM alterada: 37 semanas');
      if(lt3||uta) p.push('PFE < p3 ou uterinas > p95: 37 semanas (38 semanas se sFlt-1/PlGF < 38, quando disponível)');
      if(ua) p.push('IP AU > p95: 37 semanas (a partir de 34 semanas se sFlt-1/PlGF alterado, quando disponível)');
      parto=p.join('; ');
    }
    if(est==='II'){ seg='a cada 2–4 dias'; parto='a partir de 32–34 semanas (em geral 32)'; via='cesárea eletiva'; }
    if(est==='III'){ seg='a cada 24–48 horas'; parto='a partir de 30 semanas'; via='cesárea eletiva'; }
    if(est==='IV'){ seg='a cada 6–12 horas (se > 26 semanas, durante a maturação pulmonar); < 26 semanas: individualizar'; parto='a partir de 26 semanas'; via='cesárea eletiva'; }
  }
  html=`<div class="big">${titulo}</div><div style="margin:6px 0 8px"><span class="tag ${cls}">PFE ${f0(pfe)} g · ${pctLabel(p)}</span></div>
    <dl class="kv"><dt>Critério(s)</dt><dd>${crit.join('; ')}</dd><dt>Seguimento</dt><dd>${seg}${pe&&est!=='IV'?' — <b>com pré-eclâmpsia grave, seguir como o estágio seguinte</b>':''}</dd><dt>Finalização</dt><dd>${parto}</dd><dt>Via de parto</dt><dd>${via}</dd></dl>`;
  if(dvpi && DOP.ua && !DOP.ua.abn && !aedv && !redv) html+=`<div class="alert info">DV alterado com IP AU normal: o protocolo indica finalização a partir de 34 semanas.</div>`;
  if(g<26 && est && est!=='I') html+=`<div class="alert warn">Menos de 26 semanas: periviabilidade — aconselhamento com a neonatologia.</div>`;
  if(faltam.length && (!est||est==='I')) html+=`<div class="alert warn">Doppler incompleto (${faltam.join(', ')}): a classificação pode mudar com esses dados.</div>`;
  if(est==='I' && (cpr||mca)) html+=`<div class="note">RCP/ACM: o critério exige alteração em 2 ocasiões com intervalo &gt; 12 h.</div>`;
  const copy=`PFE ${f0(pfe)} g (${pctLabel(p)} Hadlock) com ${ga(gd).short}. ${titulo} (Barcelona) — ${crit.join('; ')}. Seguimento: ${seg}. Finalização: ${parto}; ${via}.`;
  showRes('rc-res',html,copy);
}

/* ---------- importar da biometria ---------- */
function importFromBio(){
  const gd=gaDaysFrom('bio-s','bio-d');
  if($('dp-s').value===''&&gd!==null&&!isNaN(gd)){ $('dp-s').value=Math.floor(gd/7); $('dp-d').value=gd%7; }
  if($('rc-pfe').value===''){
    const v=['dbp','cc','ca','cf'].map(k=>num('bio-'+k));
    let efw=null; if(v.every(x=>x!==null)) efw=hadlockEFW(v[0]/10,v[1]/10,v[2]/10,v[3]/10); else if(num('bio-pfe')!==null) efw=num('bio-pfe');
    if(efw!==null) $('rc-pfe').value=Math.round(efw);
  }
  calcDoppler();
}

document.addEventListener('DOMContentLoaded',()=>{
  on(['dum-dum','dum-ref','usg-data','usg-s','usg-d','usg-ref'],updPront); updPront();
  $('pront-btn').onclick=()=>{ const t=prontText(); if(t) copyText(t); else toast('Preencha a DUM e/ou o 1º USG'); };
  on(['dp-s','dp-d','dp-ua','dp-mca','dp-utd','dp-ute','dp-utm'],calcDoppler);
  on(['rc-pfe'],calcRCF);
  ['rc-aedv','rc-redv','rc-dvpi','rc-dva','rc-ctg','rc-pe'].forEach(i=>$(i).addEventListener('change',e=>{ e.target.closest('.opt').classList.toggle('sel',e.target.checked); calcRCF(); }));
  window.addEventListener('hashchange',()=>{ if(location.hash==='#doppler') importFromBio(); });
  if(location.hash==='#doppler') importFromBio(); else calcDoppler();
});
