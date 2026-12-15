/* App RGO HJ — entrada por voz (v1.2)
   Reconhecimento: Web Speech API do navegador (pt-BR). Nada é gravado pelo app.
   Interpretação: regras locais (palavras-chave + números + datas), sem envio de dados. */
"use strict";

/* ---------------- normalização ---------------- */
const NUMW = {zero:0,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,
  catorze:14,quatorze:14,quinze:15,dezesseis:16,dezasseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,
  cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,duzentas:200,trezentos:300,
  quatrocentos:400,quinhentos:500,seiscentos:600,setecentos:700,oitocentos:800,novecentos:900};
function stripAcc(s){ return s.normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function wordsToNum(tokens){
  const out=[]; let i=0;
  while(i<tokens.length){
    const t=tokens[i];
    if(t in NUMW || t==='mil'){
      let total=0, cur=0, j=i, any=false;
      while(j<tokens.length){
        const w=tokens[j];
        if(w in NUMW){ cur+=NUMW[w]; any=true; j++; }
        else if(w==='mil'){ total+=(cur||1)*1000; cur=0; any=true; j++; }
        else if(w==='e' && j+1<tokens.length && (tokens[j+1] in NUMW || tokens[j+1]==='mil') && any){ j++; }
        else break;
      }
      let val=String(total+cur);
      // decimais: "virgula doze", "ponto zero nove"
      if((tokens[j]==='virgula'||tokens[j]==='ponto') && j+1<tokens.length && (tokens[j+1] in NUMW || /^\d+$/.test(tokens[j+1]))){
        let k=j+1, dec='';
        while(k<tokens.length && (tokens[k] in NUMW || /^\d+$/.test(tokens[k]))){
          const v = tokens[k] in NUMW ? NUMW[tokens[k]] : Number(tokens[k]);
          dec+=String(v); k++;
          if(v>=10) break;
        }
        val+=','+dec; j=k;
      }
      out.push(val); i=j;
    } else { out.push(t); i++; }
  }
  return out;
}
function normalize(raw){
  let s=stripAcc(String(raw).toLowerCase());
  s=s.replace(/(\d)\.(\d{3})(?!\d)/g,'$1$2');            // 1.400 → 1400
  s=s.replace(/(\d)\s*[.,]\s*(\d)/g,'$1,$2');             // 1.12 / 1 , 12 → 1,12
  s=s.replace(/\bprimeiro\b/g,'1');
  s=s.replace(/[;:!?()"]/g,' ').replace(/(\D),|,(\D)/g,'$1 $2').replace(/\s+/g,' ').trim();
  let toks=wordsToNum(s.split(' '));
  s=toks.join(' ');
  s=s.replace(/(\d+) (?:virgula|ponto) (\d+)/g,'$1,$2');
  s=s.replace(/(\d)\s*s\s*(\d)\s*d\b/g,'$1 semanas $2 dias');   // 8s2d
  s=s.replace(/\bmenos (\d)/g,'-$1').replace(/\bmais (\d)/g,'+$1');
  return s;
}
const toNum=(x)=>Number(String(x).replace(',','.'));

/* ---------------- datas e IG ---------------- */
const MESES={janeiro:1,jan:1,fevereiro:2,fev:2,marco:3,mar:3,abril:4,abr:4,maio:5,mai:5,junho:6,jun:6,julho:7,jul:7,agosto:8,ago:8,
  setembro:9,set:9,outubro:10,out:10,novembro:11,nov:11,dezembro:12,dez:12};
function mkDay(d,m,y){
  const t=todayDay();
  if(y!=null){ y=Number(y); if(y<100) y+=2000; }
  else { y=new Date(t*DAY).getUTCFullYear(); if(Math.round(Date.UTC(y,m-1,d)/DAY)>t) y--; }
  if(m<1||m>12||d<1||d>31) return null;
  const dd=Math.round(Date.UTC(y,m-1,d)/DAY);
  if(new Date(dd*DAY).getUTCDate()!==d) return null;
  return dd;
}
function findDate(s){ // → {day, idx, len} | null
  const cands=[];
  const mesRe=Object.keys(MESES).sort((a,b)=>b.length-a.length).join('|');
  let re=new RegExp(`\\b(\\d{1,2}) de (${mesRe})\\b(?: de (\\d{2,4}))?`,'g'), m;
  while((m=re.exec(s))) cands.push({day:mkDay(+m[1],MESES[m[2]],m[3]),idx:m.index,len:m[0].length});
  re=/\b(\d{1,2})\s*[\/-]\s*(\d{1,2})(?:\s*[\/-]\s*(\d{2,4}))?\b/g;
  while((m=re.exec(s))) cands.push({day:mkDay(+m[1],+m[2],m[3]),idx:m.index,len:m[0].length});
  re=/\b(\d{1,2}) do (\d{1,2})\b(?: de (\d{2,4}))?/g;
  while((m=re.exec(s))) cands.push({day:mkDay(+m[1],+m[2],m[3]),idx:m.index,len:m[0].length});
  re=/\b(hoje|ontem|anteontem)\b/g;
  while((m=re.exec(s))) cands.push({day:todayDay()-({hoje:0,ontem:1,anteontem:2}[m[1]]),idx:m.index,len:m[0].length});
  const ok=cands.filter(c=>c.day!==null).sort((a,b)=>a.idx-b.idx);
  return ok[0]||null;
}
function findGA(s){ // → dias | null
  let m=s.match(/\b(\d{1,2})\s*semanas?(?:\s*e)?(?:\s*(\d)\s*(?:dias?)?)?/);
  if(m){ const w=+m[1], d=m[2]?+m[2]:0; if(w<=44&&d<=6) return w*7+d; }
  m=s.match(/\bcom (\d{1,2})(?: e (\d))?\b/);
  if(m){ const w=+m[1], d=m[2]?+m[2]:0; if(w>=4&&w<=44&&d<=6) return w*7+d; }
  return null;
}
function firstNum(s){ const m=s.match(/[-+]?\d+(?:,\d+)?/); return m?toNum(m[0]):null; }
function allNums(s){ return (s.match(/[-+]?\d+(?:,\d+)?/g)||[]).map(toNum); }

/* ---------------- segmentação por palavras-chave ---------------- */
function segments(s, defs){ // defs: [[key, regex]]
  const hits=[];
  defs.forEach(([k,re])=>{ const g=new RegExp(re.source,'g'); let m; while((m=g.exec(s))) hits.push({k,start:m.index,end:m.index+m[0].length}); });
  hits.sort((a,b)=>a.start-b.start || (b.end-b.start)-(a.end-a.start));
  const sel=[]; let last=-1;
  hits.forEach(h=>{ if(h.start>=last){ sel.push(h); last=h.end; } });
  const out={};
  sel.forEach((h,i)=>{ const txt=s.slice(h.end, i+1<sel.length?sel[i+1].start:s.length); if(!(h.k in out)) out[h.k]=txt; });
  return out;
}
const neg=(s,re)=>{ const m=s.match(re); if(!m) return false; const pre=s.slice(Math.max(0,m.index-6),m.index); return !/\b(sem|nao)\s*$/.test(pre); };

/* ---------------- preencher campos ---------------- */
function setv(id,v){ const el=$(id); if(!el) return; el.value=v; el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); }
function setGA(sId,dId,days){ setv(sId,Math.floor(days/7)); setv(dId,days%7); }
function setRadio(name,val){ const el=document.querySelector(`input[name="${name}"][value="${val}"]`); if(el){ el.checked=true; el.dispatchEvent(new Event('change',{bubbles:true})); } }
function setChk(id,on){ const el=$(id); if(!el||el.checked===on) return; el.checked=on; el.dispatchEvent(new Event('change',{bubbles:true})); }
const fd=(d)=>fmtDate(d,false);

/* ---------------- interpretadores por tela ---------------- */
const VOZ = {
  datacao:{
    hint:'Ex.: “DUM 10 de maio, ultrassom de 3 de julho com 8 semanas e 2 dias” ou “ultrassom de ontem, CCN 45 milímetros”.',
    apply(s){
      const seg=segments(s,[['dum',/\b(data da ultima menstruacao|ultima menstruacao|menstruacao|d\s?u\s?m|dun)\b/],
        ['usg',/\b(ultrassonografia|ultrassom|ultra som|ultrasom|usg|us|ultra|exame)\b/],
        ['ccn',/\b(comprimento cabeca nadega|cabeca nadega|ccn|c c n)\b/]]);
      const got=[], warn=[]; let focus=null;
      let dum=null, usd=null, gd=null, ccn=null;
      if(seg.dum!=null){ const d=findDate(seg.dum); if(d) dum=d.day; else warn.push('Não entendi a data da DUM.'); }
      if(seg.usg!=null){
        const d=findDate(seg.usg); let rest=seg.usg;
        if(d){ usd=d.day; rest=seg.usg.slice(0,d.idx)+' '+seg.usg.slice(d.idx+d.len); }
        gd=findGA(rest);
      }
      if(seg.ccn!=null){ const n=firstNum(seg.ccn); if(n){ ccn=n<10?n*10:n; } }
      if(gd===null && seg.usg==null){ const g=findGA(s); if(g!==null && seg.dum==null) gd=g; }
      if(dum===null && usd===null && gd===null && ccn===null) return {got,warn:warn.length?warn:['Não encontrei DUM nem dados de ultrassom.'],focus:null};
      // limpa o cartão: só vale o que foi falado agora
      ['ig-dum','ig-usd','ig-s','ig-d','ig-ccn'].forEach(id=>{ const el=$(id); if(el) el.value=''; });
      if(dum!==null){ setv('ig-dum',isoOf(dum)); got.push(`DUM ${fd(dum)}`); }
      if(usd!==null){ setv('ig-usd',isoOf(usd)); got.push(`US ${fd(usd)}`); }
      if(gd!==null){ document.querySelector('#ig-mode button[data-v="ig"]').click(); setGA('ig-s','ig-d',gd); got.push(`IG no US ${ga(gd).short}`); }
      else if(ccn!==null){ document.querySelector('#ig-mode button[data-v="ccn"]').click(); setv('ig-ccn',ccn); got.push(`CCN ${f1(ccn)} mm`); }
      if(usd===null && (gd!==null||ccn!==null)) warn.push('Faltou a data do US.');
      if(usd!==null && gd===null && ccn===null) warn.push('Faltou a IG (ou o CCN) do US.');
      focus='ig-res';
      return {got,warn,focus};
    }
  },
  biometria:{
    hint:'Ex.: “32 semanas, biparietal 81, cefálica 293, abdominal 281, fêmur 62” (mm ou cm). Ou “30 semanas e 2 dias, peso 1400”.',
    apply(s){
      const seg=segments(s,[['ig',/\b(idade gestacional|ig)\b/],
        ['dbp',/\b(diametro biparietal|biparietal|dbp|d b p|bpd)\b/],
        ['cc',/\b(circunferencia cefalica|cefalica|cc|c c|perimetro cefalico)\b/],
        ['ca',/\b(circunferencia abdominal|abdominal|abdome|ca|c a)\b/],
        ['cf',/\b(comprimento do femur|femur|cf|c f)\b/],
        ['pfe',/\b(peso fetal estimado|peso fetal|peso|pfe)\b/]]);
      const got=[], warn=[];
      const g=findGA(seg.ig!=null?seg.ig:s);
      if(g!==null){ setGA('bio-s','bio-d',g); got.push(`IG ${ga(g).short}`); } else warn.push('Não entendi a IG — diga, por exemplo, “32 semanas e 3 dias”.');
      const lim={dbp:15,cc:45,ca:50,cf:10}, nome={dbp:'DBP',cc:'CC',ca:'CA',cf:'CF'};
      ['dbp','cc','ca','cf'].forEach(k=>{ if(seg[k]==null) return; let n=firstNum(seg[k]); if(n===null) return; if(n<lim[k]) n=n*10; setv('bio-'+k,String(Math.round(n*10)/10)); got.push(`${nome[k]} ${f1(n)} mm`); });
      if(seg.pfe!=null){ let n=firstNum(seg.pfe); if(n!==null){ if(n<10) n=n*1000; setv('bio-pfe',Math.round(n)); got.push(`PFE ${f0(n)} g`); } }
      return {got,warn,focus:'bio-res'};
    }
  },
  doppler:{
    hint:'Ex.: “32 semanas, umbilical 1,25, cerebral média 1,4, uterinas 1,1 e 1,3, peso 1500, diástole zero”.',
    apply(s){
      const seg=segments(s,[['ig',/\b(idade gestacional|ig)\b/],
        ['ua',/\b(arteria umbilical|umbilical|a\s?u)\b/],
        ['mca',/\b(arteria cerebral media|cerebral media|cerebral|acm|a c m)\b/],
        ['utd',/\buterina direita\b/],['ute',/\buterina esquerda\b/],
        ['utm',/\b(ip medio das uterinas|media das uterinas|uterinas? media)\b/],
        ['ut2',/\b(arterias uterinas|uterinas|uterina)\b/],
        ['pfe',/\b(peso fetal estimado|peso fetal|peso|pfe)\b/],
        ['dv',/\b(ducto venoso|ducto)\b/]]);
      const got=[], warn=[];
      const g=findGA(seg.ig!=null?seg.ig:s);
      if(g!==null){ setGA('dp-s','dp-d',g); got.push(`IG ${ga(g).short}`); } else warn.push('Não entendi a IG.');
      const put=(id,lab,txt)=>{ const n=firstNum(txt); if(n!==null&&n>0&&n<10){ setv(id,String(n)); got.push(`${lab} ${f2(n)}`); return true; } return false; };
      if(seg.ua!=null) put('dp-ua','IP AU',seg.ua);
      if(seg.mca!=null) put('dp-mca','IP ACM',seg.mca);
      if(seg.utd!=null||seg.ute!=null){ setv('dp-utm',''); if(seg.utd!=null) put('dp-utd','Uterina D',seg.utd); if(seg.ute!=null) put('dp-ute','Uterina E',seg.ute); }
      else if(seg.utm!=null){ setv('dp-utd',''); setv('dp-ute',''); put('dp-utm','IP médio uterinas',seg.utm); }
      else if(seg.ut2!=null){ const ns=allNums(seg.ut2).filter(n=>n>0&&n<10);
        if(ns.length>=2){ setv('dp-utm',''); setv('dp-utd',String(ns[0])); setv('dp-ute',String(ns[1])); got.push(`Uterinas ${f2(ns[0])} e ${f2(ns[1])}`); }
        else if(ns.length===1){ setv('dp-utd',''); setv('dp-ute',''); setv('dp-utm',String(ns[0])); got.push(`IP médio uterinas ${f2(ns[0])}`); } }
      if(seg.pfe!=null){ let n=firstNum(seg.pfe); if(n!==null){ if(n<10) n=n*1000; setv('rc-pfe',Math.round(n)); got.push(`PFE ${f0(n)} g`); } }
      const flags=[['rc-aedv',/diastole (zero|0|ausente|nula)|fluxo diastolico (ausente|0|zero)/,'diástole zero'],
        ['rc-redv',/diastole reversa|fluxo (diastolico )?reverso|reversa na umbilical/,'diástole reversa'],
        ['rc-dva',/onda a (reversa|ausente|negativa)|pulsacao (venosa|na veia umbilical)/,'DV onda a ausente/reversa'],
        ['rc-ctg',/(ctg|cardiotocografia|cardiotoco) (alterada|patologica)|desaceleracoes espontaneas/,'CTG alterada'],
        ['rc-pe',/pre[ -]?eclampsia grave/,'pré-eclâmpsia grave']];
      flags.forEach(([id,re,lab])=>{ if(neg(s,re)){ setChk(id,true); got.push(lab); } });
      if(seg.dv!=null){ const t=seg.dv; if(/aumentad|alterad|acima|maior|>|p ?95/.test(t) && !/normal/.test(t)){ setChk('rc-dvpi',true); got.push('IP do DV > p95'); }
        const n=firstNum(t); if(n!==null && !/onda/.test(t)) {/* valor numérico do DV não tem referência no app */ } }
      return {got,warn,focus: (seg.pfe!=null?'rc-res':'dp-res')};
    }
  },
  au:{
    hint:'Ex.: “30 semanas, altura uterina 27”.',
    apply(s){
      const seg=segments(s,[['ig',/\b(idade gestacional|ig)\b/],['au',/\b(altura uterina|altura|au|a u|fundo uterino)\b/]]);
      const got=[], warn=[];
      const g=findGA(seg.ig!=null?seg.ig:s.replace(seg.au||'#none#',' '));
      if(g!==null){ setGA('au-s','au-d',g); got.push(`IG ${ga(g).short}`); } else warn.push('Não entendi a IG.');
      if(seg.au!=null){ const n=firstNum(seg.au); if(n!==null){ setv('au-cm',String(n)); got.push(`AU ${f1(n)} cm`); } }
      else warn.push('Não entendi a altura uterina.');
      return {got,warn,focus:'au-res'};
    }
  },
  glicemias:{
    hint:'Ex.: “21 normais e 7 alteradas” ou “total 28, alteradas 5”.',
    apply(s){
      const got=[], warn=[], v={};
      const KW=[['n',/\b(normais|normal|na meta|dentro da meta)\b/g],['a',/\b(alteradas|alterada|anormais|fora da meta|acima da meta)\b/g],['t',/\b(total|no total)\b/g]];
      const kws=[]; KW.forEach(([k,re])=>{ let m; while((m=re.exec(s))) kws.push({k,i:m.index,e:m.index+m[0].length}); });
      const nums=[]; { const re=/\b\d+\b/g; let m; while((m=re.exec(s))) nums.push({n:+m[0],i:m.index,e:m.index+m[0].length,used:false}); }
      kws.sort((a,b)=>a.i-b.i);
      const before = nums.length && kws.length && nums[0].i < kws[0].i;
      kws.forEach(k=>{ if(v[k.k]!=null) return;
        const cand = before ? nums.filter(x=>!x.used && x.e<=k.i).pop() : nums.find(x=>!x.used && x.i>=k.e);
        if(cand){ cand.used=true; v[k.k]=cand.n; } });
      const m=s.match(/(\d+) de (\d+)/); if(m && v.t==null){ v.t=+m[2]; if(v.n==null&&v.a==null) v.n=+m[1]; }
      ['gl-n','gl-a','gl-t'].forEach(id=>setv(id,''));
      if(v.n!=null){ setv('gl-n',v.n); got.push(`normais ${v.n}`); }
      if(v.a!=null){ setv('gl-a',v.a); got.push(`alteradas ${v.a}`); }
      if(v.t!=null){ setv('gl-t',v.t); got.push(`total ${v.t}`); }
      if(got.length<2) warn.push('Preciso de dois valores entre normais, alteradas e total.');
      return {got,warn,focus:'gl-res'};
    }
  },
  imc:{
    hint:'Ex.: “peso pré-gestacional 70, altura 1,65, peso atual 78”.',
    apply(s){
      const seg=segments(s,[['pa',/\b(peso atual|peso de hoje|peso hoje|atual)\b/],
        ['p',/\b(peso pre gestacional|peso pre-gestacional|peso antes da gestacao|peso antes|peso inicial|peso pre|peso)\b/],
        ['h',/\b(altura|estatura)\b/]]);
      const got=[], warn=[];
      if(seg.p!=null){ const n=firstNum(seg.p); if(n){ setv('imc-p',String(n)); got.push(`peso pré ${f1(n)} kg`); } }
      if(seg.h!=null){ let n=firstNum(seg.h); if(n){ if(n<3) n=n*100; setv('imc-h',String(Math.round(n*10)/10)); got.push(`altura ${f0(n)} cm`); } }
      if(seg.pa!=null){ const n=firstNum(seg.pa); if(n){ setv('imc-pa',String(n)); got.push(`peso atual ${f1(n)} kg`); } }
      if(!got.length) warn.push('Não entendi peso e altura.');
      return {got,warn,focus:'imc-res'};
    }
  },
  bishop:{
    hint:'Ex.: “dilatação 3, apagamento 60%, plano menos 1, colo amolecido, anterior”.',
    apply(s){
      const seg=segments(s,[['dil',/\b(dilatacao|dilatado|dilatada|dilata)\b/],['apa',/\b(apagamento|apagado|apagada)\b/],
        ['alt',/\b(altura da apresentacao|altura|plano de lee|plano|de ?lee|apresentacao)\b/],['con',/\b(consistencia)\b/],['pos',/\b(posicao)\b/]]);
      const got=[], warn=[];
      let d=null;
      if(/\b(fechado|impervio|colo fechado)\b/.test(s)) d=0;
      else if(seg.dil!=null){ const n=firstNum(seg.dil); if(n!==null) d=n; }
      if(d!==null){ setRadio('bs1', d<1?0: d<3?1: d<5?2:3); got.push(d===0?'colo fechado':`dilatação ${f0(d)} cm`); }
      if(seg.apa!=null){ const n=firstNum(seg.apa); if(n!==null){ setRadio('bs2', n<35?0: n<55?1: n<75?2:3); got.push(`apagamento ${f0(n)}%`); } }
      let altTxt=seg.alt; if(altTxt==null){ const mm=s.match(/(?:^|\s)([-+]\d)\b/); if(mm) altTxt=mm[1]; }
      if(altTxt!=null){ let t=altTxt.trim(); let n=null; const m=t.match(/[-+]?\d/); if(m) n=Number(m[0]); else if(/\bzero\b/.test(t)) n=0;
        if(n!==null){ setRadio('bs3', n<=-3?0: n===-2?1: n<=0?2:3); got.push(`plano ${n>0?'+':''}${n}`); } }
      let c=null; const ct=(seg.con!=null?seg.con:s);
      if(/amolecid|mole\b|macio/.test(ct)) c=2; else if(/firme|duro|endurecid/.test(ct)) c=0; else if(seg.con!=null && /medi|intermediari/.test(seg.con)) c=1;
      if(c!==null){ setRadio('bs4',c); got.push(['consistência firme','consistência média','colo amolecido'][c]); }
      let p=null; const pt=(seg.pos!=null?seg.pos:s);
      if(/posterior/.test(pt)) p=0; else if(/anterior|centralizad|central\b/.test(pt)) p=2; else if(seg.pos!=null && /intermediari|medi/.test(seg.pos)) p=1; else if(/\bintermediari[oa]\b/.test(s) && c!==1) p=1;
      if(p!==null){ setRadio('bs5',p); got.push(['posição posterior','posição intermediária','posição anterior/centralizada'][p]); }
      if(!got.length) warn.push('Não entendi os itens do Bishop.');
      return {got,warn,focus:'bishop-res'};
    }
  }
};

/* ---------------- interface ---------------- */
let voicePage=null, rec=null, listening=false, finalTxt='', silenceT=null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const STANDALONE = navigator.standalone===true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
// No app instalado na tela inicial do iPhone o reconhecimento do navegador não funciona: usar o ditado do teclado.
// iPhone/iPad: o reconhecimento do Safari pede permissão repetidamente e falha após o 1º uso → usar só o ditado do teclado (recurso do sistema, sem pedido de permissão).
const SR_OK = !!SR && !IS_IOS;
function voiceApply(raw){
  const box=$('vz-out'); const fn=VOZ[voicePage]; if(!fn) return;
  const s=normalize(raw);
  if(!s){ box.innerHTML=''; return; }
  const r=fn.apply(s);
  let html='';
  if(r.got.length) html+=`<div class="vz-ok"><b>Entendi:</b> ${r.got.map(x=>`<span class="tag ok">${x}</span>`).join(' ')}</div>`;
  if(!r.got.length && !r.warn.length) r.warn.push('Não encontrei dados nessa frase.');
  r.warn.forEach(w=>html+=`<div class="alert warn" style="margin-top:8px">${w}</div>`);
  if(r.got.length) html+=`<div class="note">Confira os campos preenchidos e o resultado na tela.</div>`;
  box.innerHTML=html;
  if(r.got.length && !r.warn.length) setTimeout(closeVoice,350);
  if(r.got.length && r.focus && $(r.focus)){ setTimeout(()=>{ const el=$(r.focus).closest('.card')||$(r.focus); el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.add('vz-flash'); setTimeout(()=>el.classList.remove('vz-flash'),1600); },150); }
}
function idleStatus(){
  if(!SR_OK) return 'Toque no 🎤 do teclado, fale e depois em Aplicar';
  return 'Toque no microfone e fale';
}
function setListening(on){
  listening=on; $('vz-mic').classList.toggle('on',on); $('vz-fab').classList.toggle('on',on);
  $('vz-status').textContent = on ? 'Ouvindo… fale os dados e aguarde' : idleStatus();
}
function getRec(){ // uma única instância por sessão (evita novos pedidos de permissão)
  if(rec) return rec;
  rec=new SR(); rec.lang='pt-BR'; rec.maxAlternatives=1;
  rec.continuous = !IS_IOS;          // no iOS o modo contínuo para de entregar resultados
  rec.interimResults = !IS_IOS;
  rec.onresult=(e)=>{ let interim=''; for(let i=e.resultIndex;i<e.results.length;i++){ const t=e.results[i][0].transcript; if(e.results[i].isFinal) finalTxt+=t+' '; else interim+=t; }
    $('vz-txt').value=(finalTxt+interim).trim(); clearTimeout(silenceT); if(!IS_IOS) silenceT=setTimeout(()=>{ try{rec.stop();}catch(_){} },2500); };
  rec.onerror=(e)=>{ setListening(false); const msg={'not-allowed':'Permissão do microfone negada. Libere o microfone para este site nos ajustes do navegador — ou use o 🎤 do teclado.','service-not-allowed':'O reconhecimento de voz do navegador não está disponível. No iPhone, ative o Ditado (Ajustes → Geral → Teclado) ou use o 🎤 do teclado.','no-speech':'Não ouvi nada. Tente de novo, mais perto do microfone.','audio-capture':'Nenhum microfone encontrado neste aparelho.','network':'Sem conexão para o reconhecimento de voz.','aborted':''}[e.error];
    if(msg===undefined) $('vz-out').innerHTML=`<div class="alert warn">Erro no reconhecimento (${e.error}). Use o 🎤 do teclado ou digite.</div>`; else if(msg) $('vz-out').innerHTML=`<div class="alert warn">${msg}</div>`; };
  rec.onend=()=>{ clearTimeout(silenceT); setListening(false); const t=$('vz-txt').value.trim(); if(t) voiceApply(t); };
  return rec;
}
function startRec(){
  if(!SR_OK){ $('vz-txt').focus(); return; }
  const r=getRec();
  if(listening){ try{ r.stop(); }catch(_){} return; }
  finalTxt=''; $('vz-txt').value=''; $('vz-out').innerHTML='';
  try{ r.start(); setListening(true); }catch(err){ setListening(false); }
}
function openVoice(){
  $('vz-panel').classList.add('open'); $('vz-hint').textContent=VOZ[voicePage].hint; $('vz-out').innerHTML=''; $('vz-txt').value='';
  setListening(false);
  if(IS_IOS || !SR_OK) $('vz-txt').focus();   // iPhone: teclado com ditado, sem pedido de permissão
  else startRec();
}
function closeVoice(){ if(listening&&rec){ try{rec.abort();}catch(_){} } $('vz-txt').blur(); $('vz-panel').classList.remove('open'); }
function voiceRoute(){
  const id=(location.hash||'#inicio').slice(1);
  voicePage = VOZ[id] ? id : null;
  $('vz-fab').style.display = voicePage ? '' : 'none';
  if(!voicePage) closeVoice();
}
document.addEventListener('DOMContentLoaded',()=>{
  if(!SR_OK) $('vz-mic').style.display='none';
  $('vz-fab').onclick=openVoice; $('vz-close').onclick=closeVoice; $('vz-mic').onclick=startRec;
  $('vz-go').onclick=()=>voiceApply($('vz-txt').value);
  $('vz-txt').addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); voiceApply($('vz-txt').value); } });
  window.addEventListener('hashchange',voiceRoute); voiceRoute();
});
