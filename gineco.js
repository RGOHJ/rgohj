/* App RGO HJ — v1.9: Ginecologia
   1) Risco de TEV cirúrgico — modelo de Caprini (Caprini 2005), faixas e profilaxia do ACCP 2012 (Gould 2012).
   2) Miomas — classificação FIGO (PALM-COEIN; Munro 2011, revisão 2018).
   3) POP-Q — Bump 1996 (ICS/AUGS/SGS); terminologia IUGA/ICS (Haylen 2010). */
"use strict";

Object.assign(BIB, {
  caprini05:"Caprini JA. Thrombosis risk assessment as a guide to quality patient care. Dis Mon. 2005;51(2-3):70-78. doi: 10.1016/j.disamonth.2005.02.003. PMID: 15900257.",
  gould12:"Gould MK, Garcia DA, Wren SM, Karanicolas PJ, Arcelus JI, Heit JA, Samama CM. Prevention of VTE in nonorthopedic surgical patients: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012;141(2 Suppl):e227S-e277S. doi: 10.1378/chest.11-2297. PMID: 22315263.",
  bahl10:"Bahl V, Hu HM, Henke PK, Wakefield TW, Campbell DA Jr, Caprini JA. A validation study of a retrospective venous thromboembolism risk scoring method. Ann Surg. 2010;251(2):344-350. doi: 10.1097/SLA.0b013e3181b7fca6. PMID: 19779324.",
  stroud14:"Stroud W, Whitworth JM, Miklic M, Schneider KE, Finan MA, Scalici J, et al. Validation of a venous thromboembolism risk assessment model in gynecologic oncology. Gynecol Oncol. 2014;134(1):160-163. doi: 10.1016/j.ygyno.2014.04.051. PMID: 24796634.",
  munro11:"Munro MG, Critchley HO, Broder MS, Fraser IS; FIGO Working Group on Menstrual Disorders. FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding in nongravid women of reproductive age. Int J Gynaecol Obstet. 2011;113(1):3-13. doi: 10.1016/j.ijgo.2010.11.011. PMID: 21345435.",
  munro18:"Munro MG, Critchley HOD, Fraser IS; FIGO Menstrual Disorders Committee. The two FIGO systems for normal and abnormal uterine bleeding symptoms and classification of causes of abnormal uterine bleeding in the reproductive years: 2018 revisions. Int J Gynaecol Obstet. 2018;143(3):393-408. doi: 10.1002/ijgo.12666. PMID: 30198563.",
  bump96:"Bump RC, Mattiasson A, Bø K, Brubaker LP, DeLancey JO, Klarskov P, Shull BL, Smith AR. The standardization of terminology of female pelvic organ prolapse and pelvic floor dysfunction. Am J Obstet Gynecol. 1996;175(1):10-17. doi: 10.1016/s0002-9378(96)70243-0. PMID: 8694033.",
  haylen10:"Haylen BT, de Ridder D, Freeman RM, Swift SE, Berghmans B, Lee J, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20. doi: 10.1002/nau.20798. PMID: 19941278."
});
PAGE_BIB.caprini = [
  ['Modelo de pontuação (base do cálculo)',['caprini05']],
  ['Faixas de risco e profilaxia em cirurgia não ortopédica (ACCP 2012)',['gould12']],
  ['Validação do modelo de Caprini em cirurgia geral e ginecológica',['bahl10','stroud14']]
];
PAGE_BIB['figo-mioma'] = [['Classificação FIGO (PALM-COEIN) e subclassificação dos leiomiomas',['munro11','munro18']]];
PAGE_BIB.popq = [['Sistema POP-Q e estadiamento',['bump96']],['Terminologia IUGA/ICS',['haylen10']]];

/* =====================================================================
   1) CAPRINI
   ===================================================================== */
const CAPRINI = [
  [1,'Fatores de 1 ponto',[
    ['c_pmen','Cirurgia menor planejada'],
    ['c_cmaj1','Cirurgia maior prévia (último mês)'],
    ['c_var','Varizes'],
    ['c_dii','Doença inflamatória intestinal (história)'],
    ['c_edema','Edema de membros inferiores (atual)'],
    ['c_obes','Obesidade (IMC > 25 kg/m²)'],
    ['c_iam','Infarto agudo do miocárdio'],
    ['c_icc','Insuficiência cardíaca congestiva (último mês)'],
    ['c_seps','Sepse (último mês)'],
    ['c_pulm','Doença pulmonar grave, incluindo pneumonia (último mês)'],
    ['c_dpoc','Função pulmonar alterada (DPOC)'],
    ['c_leito','Paciente clínica atualmente em repouso no leito'],
    ['c_aco','Anticoncepcional oral ou terapia hormonal'],
    ['c_gest','Gestação ou pós-parto (último mês)'],
    ['c_obst','Natimorto sem causa aparente, abortamento espontâneo recorrente (≥ 3), parto prematuro com pré-eclâmpsia ou feto com restrição de crescimento'],
    ['c_outro','Outros fatores de risco']]],
  [2,'Fatores de 2 pontos',[
    ['c_artro','Cirurgia artroscópica'],
    ['c_neo','Neoplasia maligna (atual ou prévia)'],
    ['c_cmaj','Cirurgia maior (> 45 minutos)'],
    ['c_lap','Cirurgia laparoscópica (> 45 minutos)'],
    ['c_acam','Restrita ao leito (> 72 horas)'],
    ['c_gesso','Imobilização gessada (último mês)'],
    ['c_cvc','Acesso venoso central']]],
  [3,'Fatores de 3 pontos',[
    ['c_tev','História de TVP ou TEP'],
    ['c_fam','História familiar de trombose'],
    ['c_fvl','Fator V de Leiden positivo'],
    ['c_pt','Mutação da protrombina 20210A positiva'],
    ['c_hcy','Homocisteína sérica elevada'],
    ['c_lac','Anticoagulante lúpico positivo'],
    ['c_acl','Anticorpos anticardiolipina elevados'],
    ['c_hit','Trombocitopenia induzida por heparina (HIT)'],
    ['c_trof','Outra trombofilia congênita ou adquirida']]],
  [5,'Fatores de 5 pontos',[
    ['c_artp','Artroplastia eletiva de grande articulação de membro inferior'],
    ['c_frat','Fratura de quadril, pelve ou perna (último mês)'],
    ['c_avc','AVC (último mês)'],
    ['c_polit','Politrauma (último mês)'],
    ['c_tram','Lesão medular aguda com paralisia (último mês)']]]
];
const CAP_FAIXAS = [ // ACCP 2012 (Gould), cirurgia geral e abdominopélvica
  {min:0,max:0,rot:'Muito baixo risco',cls:'ok',inc:'< 0,5%',
   pro:'Deambulação precoce. Sem profilaxia farmacológica nem mecânica específica.'},
  {min:1,max:2,rot:'Baixo risco',cls:'ok',inc:'≈ 1,5%',
   pro:'Profilaxia mecânica, de preferência compressão pneumática intermitente (CPI).'},
  {min:3,max:4,rot:'Risco moderado',cls:'warn',inc:'≈ 3,0%',
   pro:'Sem alto risco de sangramento: HBPM ou heparina não fracionada em dose baixa, ou profilaxia mecânica (de preferência CPI). Com alto risco de sangramento: profilaxia mecânica (CPI).'},
  {min:5,max:999,rot:'Alto risco',cls:'bad',inc:'≈ 6,0%',
   pro:'Sem alto risco de sangramento: HBPM ou heparina não fracionada em dose baixa, associada a profilaxia mecânica (meia elástica ou CPI). Cirurgia abdominopélvica por câncer: estender a HBPM por 4 semanas. Com alto risco de sangramento: profilaxia mecânica (CPI) até o risco de sangramento diminuir; então iniciar a farmacológica.'}
];
function capOrig(s){ return s<=1?'baixo':s===2?'moderado':s<=4?'alto':'altíssimo'; }

function buildCaprini(){
  const c=$('cap-form'); if(!c) return;
  const cb=(id,t)=>`<label class="opt"><input type="checkbox" id="${id}"><span>${t}</span></label>`;
  c.innerHTML=
    `<h2 style="font-size:16px;margin:0 0 8px">1. Idade</h2>
     <div class="row"><div class="f sm"><label>Idade</label><div class="unit"><input type="number" id="cap-idade" min="12" max="110" inputmode="numeric"><span>anos</span></div></div></div>
     <div class="note" style="margin:-4px 0 12px">41–60 anos = 1 ponto · 61–74 = 2 pontos · ≥ 75 = 3 pontos (automático).</div>
     <h2 style="font-size:16px;margin:0 0 8px">2. Fatores de risco</h2>`+
     CAPRINI.map(([p,g,items])=>`<div class="q"><div class="qt">${g} <span class="tag ${p>=3?'bad':p===2?'warn':'ok'}" style="font-size:11.5px;padding:1px 8px">${p} ${p>1?'pontos':'ponto'}</span></div><div class="opts">${items.map(([id,t])=>cb(id,t)).join('')}</div></div>`).join('')+
    `<div class="res" id="cap-res"></div>
     <button class="btn ghost small" type="button" id="cap-clear" style="margin-top:6px">Limpar</button>
     <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Sobre o modelo e outras formas de estimar o risco</summary>
       <div style="font-size:14px;margin-top:8px">
       <p style="margin:6px 0">Pontuação do <b>modelo de Caprini (2005)</b>. As faixas de risco e a profilaxia seguem a diretriz do <b>ACCP 2012</b> para cirurgia não ortopédica (geral e abdominopélvica): muito baixo 0 ponto; baixo 1–2; moderado 3–4; alto ≥ 5, com incidência estimada de TEV sem profilaxia de &lt; 0,5%, 1,5%, 3% e 6%.</p>
       <p style="margin:6px 0">As faixas originais de Caprini são diferentes: baixo 0–1, moderado 2, alto 3–4 e altíssimo ≥ 5. Existe ainda uma versão revisada do formulário (2013), com mais itens, menos usada nos estudos de validação.</p>
       <p style="margin:6px 0"><b>Validação:</b> em 8.216 pacientes cirúrgicos, a faixa de risco associou-se ao TEV em 30 dias (Bahl 2010). Em 1.123 laparotomias por câncer ginecológico, todos os 37 casos de TEV estavam na faixa de risco mais alta (Stroud 2014). Outros modelos (Rogers, escore de Pádua para pacientes clínicas) usam itens e cortes diferentes.</p>
       </div></details>`;
  c.addEventListener('change',()=>{ markSel(c); calcCaprini(); });
  $('cap-idade').addEventListener('input',calcCaprini);
  $('cap-clear').onclick=()=>{ c.querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false); $('cap-idade').value=''; markSel(c); calcCaprini(); };
}

function calcCaprini(){
  const idade=num('cap-idade');
  const ap=[];
  if(idade!==null){
    if(idade<12||idade>110) return errRes('cap-res','Confira a idade.');
    if(idade>=75) ap.push(['Idade ≥ 75 anos',3]); else if(idade>=61) ap.push(['Idade 61–74 anos',2]); else if(idade>=41) ap.push(['Idade 41–60 anos',1]);
  }
  CAPRINI.forEach(([p,g,items])=>items.forEach(([id,t])=>{ if($(id).checked) ap.push([t,p]); }));
  if(idade===null && !ap.length) return showRes('cap-res',null);
  if(idade===null) return showRes('cap-res','<div class="note" style="margin:0">Informe a idade.</div>');
  const s=ap.reduce((a,x)=>a+x[1],0);
  const fx=CAP_FAIXAS.find(f=>s>=f.min&&s<=f.max);
  let html=`<div class="big">Caprini ${s} ponto${s===1?'':'s'}</div><div style="margin:6px 0 8px"><span class="tag ${fx.cls}">${fx.rot} (ACCP 2012)</span></div>
    <dl class="kv"><dt>TEV estimado sem profilaxia</dt><dd>${fx.inc}</dd><dt>Faixa original de Caprini</dt><dd>risco ${capOrig(s)}</dd></dl>`;
  html+= ap.length? `<div style="margin-top:8px;font-size:14.5px"><b>Fatores que pontuaram</b><ul style="margin:4px 0 0;padding-left:20px">${ap.map(([t,p])=>`<li>${t} — ${p} pt${p>1?'s':''}</li>`).join('')}</ul></div>`:'<div class="note">Nenhum fator pontuou.</div>';
  html+=`<div class="alert ${fx.cls==='bad'?'warn':'info'}" style="margin-top:10px"><b>Profilaxia sugerida (ACCP 2012):</b> ${fx.pro}</div>
    <div class="note">Avaliar também o risco de sangramento antes da profilaxia farmacológica. A conduta deve ser validada pelo médico.</div>`;
  const cp=`Risco de TEV cirúrgico (Caprini): ${s} ponto${s===1?'':'s'} – ${fx.rot.toUpperCase()} (ACCP 2012; TEV estimado ${fx.inc}). Fatores: ${ap.map(([t,p])=>`${t} (${p})`).join('; ')}. Profilaxia sugerida: ${fx.pro}`;
  showRes('cap-res',html,cp);
}

/* =====================================================================
   2) MIOMAS — FIGO
   ===================================================================== */
const FIGO_T = {
  '0':['Submucoso','Pedunculado intracavitário'],
  '1':['Submucoso','< 50% intramural'],
  '2':['Submucoso','≥ 50% intramural'],
  '3':['Outros','Contata o endométrio; 100% intramural'],
  '4':['Outros','Intramural'],
  '5':['Outros','Subseroso, ≥ 50% intramural'],
  '6':['Outros','Subseroso, < 50% intramural'],
  '7':['Outros','Subseroso pedunculado'],
  '8':['Outros','Outros (ex.: cervical, parasitário)']
};
let figoSel=null;

function figoSVG(){
  // ilustração original, em estilo de atlas: útero em corte coronal com todos os tipos FIGO num mesmo órgão
  const fib=(id,cx,cy,r,extra='',lab=id)=>{
    const bx=cx+r*0.72, by=cy-r*0.72;
    return `<g class="fg-m" data-t="${id}" tabindex="0" role="button" aria-label="Tipo ${lab}">${extra}
      <circle cx="${cx}" cy="${cy}" r="${r}" class="fg-f" fill="url(#fgFib)"/>
      <circle cx="${cx}" cy="${cy}" r="${r*0.68}" class="fg-wh"/><circle cx="${cx+r*0.06}" cy="${cy-r*0.04}" r="${r*0.38}" class="fg-wh fg-wh2"/>
      <circle cx="${bx}" cy="${by}" r="${lab.length>1?12:10}" class="fg-b"/><text x="${bx}" y="${by+4.5}" class="fg-bt">${lab}</text></g>`;
  };
  return `<svg viewBox="0 0 400 360" class="fg-svg" aria-label="Útero em corte coronal com os tipos FIGO de mioma">
    <defs>
      <radialGradient id="fgMyo" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#F2B9C0"/><stop offset=".7" stop-color="#E39AA5"/><stop offset="1" stop-color="#C9727F"/></radialGradient>
      <radialGradient id="fgFib" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#FFF8EF"/><stop offset=".65" stop-color="#EBDCC8"/><stop offset="1" stop-color="#CDB497"/></radialGradient>
      <linearGradient id="fgEnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B83A4B"/><stop offset="1" stop-color="#9E2F3F"/></linearGradient>
      <linearGradient id="fgTube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9A8B1"/><stop offset="1" stop-color="#D98793"/></linearGradient>
    </defs>
    <!-- tubas -->
    <path d="M112,96 C80,92 58,74 40,78 C28,80 22,92 30,100" class="fg-tb"/>
    <path d="M288,96 C320,92 342,74 360,78 C372,80 378,92 370,100" class="fg-tb"/>
    <path d="M30,100 l-8,6 M30,100 l-4,10 M30,100 l2,10 M370,100 l8,6 M370,100 l4,10 M370,100 l-2,10" class="fg-fimb"/>
    <!-- útero -->
    <path d="M112,98 Q110,56 200,52 Q290,56 288,98 L292,168 Q290,218 240,242 L230,292 L170,292 L160,242 Q110,218 108,168 Z" fill="url(#fgMyo)" class="fg-ser"/>
    <path d="M132,90 Q200,70 268,90 M124,140 Q200,120 276,140 M128,190 Q200,170 272,190" class="fg-tex"/>
    <!-- vagina e colo -->
    <path d="M168,292 L160,345 L240,345 L232,292 Z" class="fg-vag"/>
    <path d="M196,236 L194,298 L206,298 L204,236 Z" class="fg-canal"/>
    <!-- cavidade com endométrio -->
    <path d="M140,100 Q200,88 260,100 L224,190 Q208,224 203,236 L197,236 Q192,224 176,190 Z" class="fg-endo" fill="url(#fgEnd)"/>
    <path d="M150,106 Q200,96 250,106 L218,186 Q206,214 201,226 L199,226 Q194,214 182,186 Z" class="fg-cav"/>
    <!-- miomas -->
    ${fib('7',138,24,15,'<path d="M172,55 Q160,38 148,32" class="fg-ped"/>')}
    ${fib('4',256,78,13)}
    ${fib('2-5',126,114,23,'','2-5')}
    ${fib('0',201,148,14,'<path d="M201,98 Q204,118 201,134" class="fg-ped"/>')}
    ${fib('1',166,128,14)}
    ${fib('2',240,158,17)}
    ${fib('3',155,176,14)}
    ${fib('5',286,138,18)}
    ${fib('6',103,206,18)}
    ${fib('8',220,270,11)}
    <text x="200" y="356" class="fg-leg" text-anchor="middle">Toque num mioma para ver a definição · ilustração esquemática</text>
  </svg>`;
}

function buildFigo(){
  const c=$('figo-form'); if(!c) return;
  const r=(n,v,t)=>`<label class="opt"><input type="radio" name="${n}" value="${v}"><span>${t}</span></label>`;
  c.innerHTML=
   `<div class="fg-wrap">
      <div class="fg-pic">${figoSVG()}</div>
      <div class="fg-side">
        <h2 style="font-size:16px;margin:0 0 8px">Classificar pelo exame (US, RM ou histeroscopia)</h2>
        <div class="q"><div class="qt">1. Onde está o mioma?</div><div class="opts">
          ${r('fg-loc','corpo','No corpo uterino')}${r('fg-loc','8','No colo, no ligamento largo ou fora do útero (parasitário)')}</div></div>
        <div class="q" id="fg-q2"><div class="qt">2. Relação com o endométrio (cavidade)</div><div class="opts">
          ${r('fg-end','0','Pedunculado, dentro da cavidade')}
          ${r('fg-end','1','Projeta-se na cavidade, com menos de 50% na parede (intramural)')}
          ${r('fg-end','2','Projeta-se na cavidade, com 50% ou mais na parede')}
          ${r('fg-end','3','Toca o endométrio sem deformar a cavidade (100% intramural)')}
          ${r('fg-end','n','Não toca o endométrio')}</div></div>
        <div class="q" id="fg-q3"><div class="qt">3. Relação com a serosa</div><div class="opts">
          ${r('fg-ser','7','Pedunculado, fora do útero (subseroso pedunculado)')}
          ${r('fg-ser','6','Projeta-se para fora, com menos de 50% na parede')}
          ${r('fg-ser','5','Projeta-se para fora, com 50% ou mais na parede')}
          ${r('fg-ser','n','Não deforma a serosa')}</div></div>
        <div class="row"><div class="f sm"><label>Maior diâmetro (opcional)</label><div class="unit"><input type="number" id="fg-diam" step="0.1" inputmode="decimal"><span>cm</span></div></div>
          <div class="f sm"><label>Localização (opcional)</label><select id="fg-pos"><option value="">—</option><option>parede anterior</option><option>parede posterior</option><option>fundo</option><option>parede lateral direita</option><option>parede lateral esquerda</option><option>istmo</option></select></div></div>
        <div class="res" id="figo-res"></div>
        <button class="btn ghost small" type="button" id="fg-clear" style="margin-top:6px">Limpar</button>
      </div>
    </div>
    <div class="note" style="margin-top:12px"><b>Híbridos:</b> quando o mioma alcança o endométrio e a serosa, usam-se dois números separados por hífen — o primeiro para a relação com o endométrio e o segundo com a serosa (ex.: 2-5, submucoso e subseroso, cada parte com menos da metade do diâmetro na cavidade e no peritônio).</div>`;
  c.querySelectorAll('.fg-m').forEach(g=>{
    const f=()=>{ figoSel=g.dataset.t; figoPick(figoSel); };
    g.addEventListener('click',f); g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); f(); } });
  });
  c.addEventListener('change',()=>{ markSel(c); calcFigo(); });
  $('fg-diam').addEventListener('input',calcFigo);
  $('fg-clear').onclick=()=>{ c.querySelectorAll('input[type=radio]').forEach(i=>i.checked=false); $('fg-diam').value=''; $('fg-pos').value=''; markSel(c); figoHL([]); calcFigo(); };
  calcFigo();
}
function figoHL(ts){ const tipo=ts.join('-'); document.querySelectorAll('#figo-form .fg-m').forEach(g=>g.classList.toggle('on', g.dataset.t===tipo || (ts.length===1&&ts.includes(g.dataset.t)) || (ts.length>1&&g.dataset.t===tipo))); }
function figoPick(t){
  // preenche as perguntas a partir do número tocado
  const set=(n,v)=>{ const e=document.querySelector(`input[name="${n}"][value="${v}"]`); if(e) e.checked=true; };
  document.querySelectorAll('#figo-form input[type=radio]').forEach(i=>i.checked=false);
  if(t==='8'){ set('fg-loc','8'); }
  else if(t.includes('-')){ const [e,r]=t.split('-'); set('fg-loc','corpo'); set('fg-end',e); set('fg-ser',r); }
  else { set('fg-loc','corpo');
    if('0123'.includes(t)){ set('fg-end',t); if(t!=='0') set('fg-ser','n'); }
    else if(t==='4'){ set('fg-end','n'); set('fg-ser','n'); }
    else { set('fg-end','n'); set('fg-ser',t); } }
  markSel($('figo-form')); calcFigo();
}
function calcFigo(){
  const v=(n)=>{ const e=document.querySelector(`input[name="${n}"]:checked`); return e?e.value:null; };
  const loc=v('fg-loc'), end=v('fg-end'), ser=v('fg-ser');
  const q2=$('fg-q2'), q3=$('fg-q3');
  const corpo=loc==='corpo';
  q2.style.display=corpo?'':'none';
  q3.style.display=(corpo && end!=='0')?'':'none';
  let tipo=null;
  if(loc==='8') tipo='8';
  else if(corpo && end==='0') tipo='0';
  else if(corpo && end && ser){
    const e=end!=='n'?end:null, s=ser!=='n'?ser:null;
    tipo = e&&s ? `${e}-${s}` : e ? e : s ? s : '4';
  }
  if(!tipo){ figoHL([]); return showRes('figo-res', loc? '<div class="note" style="margin:0">Responda as perguntas para chegar ao tipo.</div>' : null); }
  const partes=tipo.split('-');
  figoHL(partes);
  const diam=num('fg-diam'), pos=$('fg-pos').value;
  const desc=partes.map(p=>`tipo ${p} — ${FIGO_T[p][0].toLowerCase()}: ${FIGO_T[p][1].charAt(0).toLowerCase()+FIGO_T[p][1].slice(1)}`).join('; ');
  const grupo = partes.some(p=>'012'.includes(p)) ? 'SM (submucoso)' : 'O (outros)';
  let html=`<div class="big">FIGO ${tipo}</div><div style="margin:6px 0 8px"><span class="tag ${grupo.startsWith('SM')?'warn':'ok'}">PALM-COEIN L(${grupo.split(' ')[0]})${partes.length>1?' · mioma híbrido':''}</span></div>
    <dl class="kv"><dt>Definição</dt><dd>${desc}</dd>${diam?`<dt>Maior diâmetro</dt><dd>${f1(diam)} cm</dd>`:''}${pos?`<dt>Localização</dt><dd>${pos}</dd>`:''}</dl>`;
  if(grupo.startsWith('SM')) html+=`<div class="note">Submucosos (tipos 0, 1 e 2) são os que mais se associam a sangramento uterino anormal e infertilidade; os tipos 0 e 1 costumam ser acessíveis por histeroscopia.</div>`;
  const cp=`Mioma uterino – classificação FIGO ${tipo} (PALM-COEIN: ${grupo}): ${desc}${diam?`; maior diâmetro ${f1(diam)} cm`:''}${pos?`; ${pos}`:''}.`;
  showRes('figo-res',html,cp);
}

/* =====================================================================
   3) POP-Q
   ===================================================================== */
const PQ = [ // id, rótulo, descrição curta, explicação (ajuda)
  ['Aa','Aa','Parede anterior','Parede vaginal anterior, na linha média, 3 cm proximal ao hímen. Varia de −3 a +3.'],
  ['Ba','Ba','Parede anterior','Posição mais distal da parede vaginal anterior superior (entre Aa e o colo ou a cúpula). Sem prolapso = −3.'],
  ['C','C','Colo ou cúpula','Borda mais distal do colo uterino ou da cicatriz da cúpula vaginal (após histerectomia).'],
  ['gh','gh','Hiato genital','Hiato genital: do meio do meato uretral externo até a linha média posterior do hímen.'],
  ['pb','pb','Corpo perineal','Corpo perineal: da margem posterior do hiato genital até o meio do orifício anal.'],
  ['tvl','tvl','Comprimento vaginal','Comprimento vaginal total: profundidade da vagina com C ou D reduzidos à posição normal.'],
  ['Ap','Ap','Parede posterior','Parede vaginal posterior, na linha média, 3 cm proximal ao hímen. Varia de −3 a +3.'],
  ['Bp','Bp','Parede posterior','Posição mais distal da parede vaginal posterior superior. Sem prolapso = −3.'],
  ['D','D','Fórnice posterior','Fórnice posterior (fundo de saco de Douglas). Não se aplica após histerectomia.']
];
let pqView='aval', pqHelp=null;

function buildPopq(){
  const c=$('popq-form'); if(!c) return;
  const cell=([id,lab,d])=>`<div class="pq-c" id="pqc-${id}"><label for="pq-${id}">${lab}</label><input type="number" id="pq-${id}" step="0.5" inputmode="decimal" placeholder="cm"><small>${d}</small></div>`;
  c.innerHTML=
   `<div class="row" style="align-items:center;margin-bottom:10px;gap:10px">
      <div class="seg" id="pq-ut"><button type="button" data-v="com" class="on">Com útero</button><button type="button" data-v="sem">Sem útero (histerectomia)</button></div>
    </div>
    <div class="note" style="margin:0 0 8px">Medidas em cm em relação ao hímen, em esforço máximo (Valsalva): negativo = acima do hímen (dentro); positivo = abaixo (fora). gh, pb e tvl são positivos. Toque num campo para ver onde se mede.</div>
    <div class="pq-wrap">
      <div class="pq-grid">${PQ.map(cell).join('')}</div>
      <div class="pq-side">
        <div class="pq-pic" id="pq-pic"></div>
        <div class="pq-cap" id="pq-cap"></div>
        <div class="seg" id="pq-view" style="margin-top:8px"><button type="button" data-v="aval" class="on">Avaliação</button><button type="button" data-v="normal">Normal</button></div>
      </div>
    </div>
    <div class="res" id="popq-res"></div>
    <button class="btn ghost small" type="button" id="pq-clear" style="margin-top:6px">Limpar</button>
    <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Critérios de estadiamento (Bump 1996)</summary>
      <div style="font-size:14px;margin-top:8px"><ul style="margin:4px 0;padding-left:20px">
        <li><b>Estádio 0:</b> sem prolapso — Aa, Ba, Ap e Bp em −3 e C ou D entre −tvl e −(tvl − 2).</li>
        <li><b>Estádio I:</b> não cumpre o estádio 0, e a parte mais distal está a mais de 1 cm acima do hímen (&lt; −1).</li>
        <li><b>Estádio II:</b> a parte mais distal está entre 1 cm acima e 1 cm abaixo do hímen (−1 a +1).</li>
        <li><b>Estádio III:</b> a parte mais distal está a mais de 1 cm abaixo do hímen, mas menos que (tvl − 2).</li>
        <li><b>Estádio IV:</b> eversão completa ou quase — a parte mais distal alcança pelo menos (tvl − 2).</li></ul></div></details>`;
  segmented('pq-ut',()=>calcPopq());
  segmented('pq-view',v=>{ pqView=v; pqHelp=null; calcPopq(); });
  c.addEventListener('input',calcPopq);
  c.querySelectorAll('.pq-c input').forEach(inp=>{
    inp.addEventListener('focus',()=>{ pqHelp=inp.id.slice(3); calcPopq(); });
    inp.addEventListener('blur',()=>{ setTimeout(()=>{ if(!c.querySelector('.pq-c input:focus')){ pqHelp=null; calcPopq(); } },120); });
  });
  $('pq-clear').onclick=()=>{ PQ.forEach(([id])=>$('pq-'+id).value=''); pqHelp=null; calcPopq(); };
  calcPopq();
}
function pqHist(){ const b=$('pq-ut').querySelector('button.on'); return b && b.dataset.v==='sem'; }

/* ---------- ilustração sagital (original, esquemática) ---------- */
function pqGeom(v,hist){
  const k=10.5, I={x:214,y:262};
  const u={x:0.40,y:-0.916}, n={x:-0.916,y:-0.40};          // u = eixo vaginal (para dentro); n = lado anterior
  const P=(s,off)=>({x:I.x+u.x*s*k+n.x*off, y:I.y+u.y*s*k+n.y*off});
  const w=(val)=>8+Math.max(0,val+1.5)*4.6;                   // parede abaula ao descer
  const tvl=v.tvl||10, C=v.C, D=hist?null:v.D;
  const g={P,I,u,n,k};
  g.Ha=P(0,8); g.Hp=P(0,-8);
  g.Aa=P(-v.Aa, v.Aa>0? 8+v.Aa*3.2 : w(v.Aa)); g.Ba=P(-v.Ba, v.Ba>0? 5 : w(v.Ba)+2);
  g.Ap=P(-v.Ap, -(v.Ap>0? 8+v.Ap*3.2 : w(v.Ap))); g.Bp=P(-v.Bp, -(v.Bp>0? 5 : w(v.Bp)+2));
  g.Cc=P(-C,0);
  const wc=Math.max(10,w(C)*0.9);
  g.Ca=P(-C+0.4, wc); g.Cp=P(-C+0.4,-wc);
  g.D = hist? null : P(-D,-7);
  // luz vaginal
  // pontos de retorno: a parede que desce além do hímen forma um "saco" e volta para dentro
  const Ra = v.Ba>0 && v.Ba>C ? [P(-v.Ba*0.5,-(6+v.Ba*3.4)), P(0.4,-4)] : v.Ba>-1 && v.Ba>C ? [P(0.6,-5)] : [];
  const Rp = v.Bp>0 && (hist||v.Bp>v.D) ? [P(0.4,4), P(-v.Bp*0.5,6+v.Bp*3.4)] : v.Bp>-1 && (hist||v.Bp>v.D) ? [P(0.6,5)] : [];
  g.lumen = hist ? [g.Ha,g.Aa,g.Ba,...Ra,P(-C,8),P(-C-0.3,0),P(-C,-8),...Rp,g.Bp,g.Ap,g.Hp]
                 : [g.Ha,g.Aa,g.Ba,...Ra,g.Ca,P(-C-0.2,4),P(-C-0.2,-4),g.Cp,P(-D+0.2,-12),g.D,...Rp,g.Bp,g.Ap,g.Hp];
  // útero: colo no ponto C; corpo anteversofletido que se verticaliza com o prolapso
  const t=Math.max(0,Math.min(1,(C+(tvl-2))/(tvl-2)));
  const b0={x:-0.62,y:-0.78}; let bx=b0.x*(1-t)+u.x*t, by=b0.y*(1-t)+u.y*t; const bl=Math.hypot(bx,by); bx/=bl; by/=bl;
  g.cervTop=P(-C+2.6,0);
  g.uterus={cx:g.cervTop.x+bx*3.4*k, cy:g.cervTop.y+by*3.4*k, ang:Math.atan2(by,bx)*180/Math.PI};
  g.ang=Math.atan2(u.y,u.x)*180/Math.PI;
  // bexiga: cúpula fixa atrás da sínfise; base acompanha a parede anterior
  const ext=(p,off)=>({x:p.x+n.x*off,y:p.y+n.y*off});
  g.BN=ext(g.Aa,11);
  g.bladder=[g.BN, P(4.2,62), P(7.6,74), P(10.4,52), P(9.6,26), ext(hist?P(-C+1.2,8):P(-C+1.6,wc),12), ext(g.Ba,11)];
  g.meatus=P(-0.2,24);
  // reto: parede posterior fixa (sacro); parede anterior acompanha a parede vaginal posterior
  const pb=v.pb||3;
  g.anus=P(-0.4,-(10+pb*k));
  const exb=(p,off)=>({x:p.x-n.x*off,y:p.y-n.y*off});
  g.rectum=[g.anus, P(2.4,-(10+pb*k*0.8)), exb(g.Ap,11), exb(g.Bp,11), hist?P(-C+1.5,-22):exb(g.D,12), P(11.5,-30), P(12.5,-52), P(7,-66), P(3,-60), P(0.6,-(16+pb*k))];
  return g;
}
function pqSmooth(pts,closed=true){
  const p=pts, N=p.length; let d=`M${p[0].x.toFixed(1)},${p[0].y.toFixed(1)}`;
  const at=(i)=>closed?p[(i+N)%N]:p[Math.max(0,Math.min(N-1,i))];
  for(let i=0;i<(closed?N:N-1);i++){
    const p0=at(i-1),p1=at(i),p2=at(i+1),p3=at(i+2);
    d+=` C${(p1.x+(p2.x-p0.x)/6).toFixed(1)},${(p1.y+(p2.y-p0.y)/6).toFixed(1)} ${(p2.x-(p3.x-p1.x)/6).toFixed(1)},${(p2.y-(p3.y-p1.y)/6).toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d+(closed?' Z':'');
}
function pqOrgans(g,hist,cls){
  const ut = hist ? '' :
    `<g transform="translate(${g.uterus.cx.toFixed(1)},${g.uterus.cy.toFixed(1)}) rotate(${(g.uterus.ang).toFixed(1)})"><ellipse rx="${(3.6*g.k).toFixed(1)}" ry="${(2.3*g.k).toFixed(1)}" class="${cls}ut"/><path d="M${(-2.2*g.k).toFixed(1)},0 Q0,${(-0.5*g.k).toFixed(1)} ${(2.4*g.k).toFixed(1)},0" class="${cls}cavu"/></g>
     <g transform="translate(${((g.Cc.x+g.cervTop.x)/2).toFixed(1)},${((g.Cc.y+g.cervTop.y)/2).toFixed(1)}) rotate(${g.ang.toFixed(1)})"><rect x="${(-1.5*g.k).toFixed(1)}" y="${(-1.05*g.k).toFixed(1)}" width="${(3.1*g.k).toFixed(1)}" height="${(2.1*g.k).toFixed(1)}" rx="${(0.9*g.k).toFixed(1)}" class="${cls}ut"/></g>`;
  return `<path d="${pqSmooth(g.rectum)}" class="${cls}rec"/>
    <path d="${pqSmooth(g.bladder)}" class="${cls}bla"/>
    <path d="M${g.meatus.x.toFixed(1)},${g.meatus.y.toFixed(1)} Q${((g.meatus.x+g.BN.x)/2+6).toFixed(1)},${((g.meatus.y+g.BN.y)/2).toFixed(1)} ${g.BN.x.toFixed(1)},${g.BN.y.toFixed(1)}" class="${cls}ure"/>
    ${ut}
    <path d="${pqSmooth(g.lumen)}" class="${cls}vag"/>`;
}
function pqNormalVals(v){ const tvl=v.tvl||10; return {Aa:-3,Ba:-3,C:-(tvl-2),D:-tvl,Ap:-3,Bp:-3,gh:v.gh||3,pb:v.pb||3,tvl}; }

function popqSVG(v,hist,mode,help){
  const nv=pqNormalVals(v);
  const vv = mode==='normal'||help ? nv : Object.fromEntries(Object.entries(v).map(([k2,x])=>[k2, x===null?nv[k2]:x]));
  const g=pqGeom(vv,hist), gn=pqGeom(nv,hist);
  const P=g.P;
  // silhueta e pelve (fixas)
  const sym=P(1.6,52), sac1=P(13,-58), sac2=P(6,-74), cox=P(1.2,-66);
  const skin=`M20,20 L20,190 Q30,268 ${P(0,58).x.toFixed(0)},${(P(0,58).y+10).toFixed(0)} Q${P(0,30).x.toFixed(0)},${(P(0,30).y+8).toFixed(0)} ${g.meatus.x.toFixed(0)},${(g.meatus.y+6).toFixed(0)} L${g.anus.x.toFixed(0)},${(g.anus.y+6).toFixed(0)} Q${(g.anus.x+60).toFixed(0)},${(g.anus.y+4).toFixed(0)} 360,300 Q395,240 392,20 Z`;
  let html=`<svg viewBox="0 0 400 380" aria-label="Corte sagital esquemático da pelve feminina">
    <defs>
      <linearGradient id="pqSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE6BE"/><stop offset="1" stop-color="#F6D29B"/></linearGradient>
      <radialGradient id="pqOrg" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F3B4BC"/><stop offset="1" stop-color="#D9808D"/></radialGradient>
      <radialGradient id="pqRec" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#C97A86"/><stop offset="1" stop-color="#9C4A58"/></radialGradient>
    </defs>
    <rect x="0" y="0" width="400" height="380" fill="#EAF4EC"/>
    <path d="${skin}" fill="url(#pqSkin)" stroke="#D9A97A" stroke-width="2"/>
    <path d="M20,${g.I.y+40} L20,380 L360,380 Q370,${g.I.y+30} 360,300 Q${(g.anus.x+60).toFixed(0)},${(g.anus.y+4).toFixed(0)} ${g.anus.x.toFixed(0)},${(g.anus.y+6).toFixed(0)} L${g.meatus.x.toFixed(0)},${(g.meatus.y+6).toFixed(0)} Q30,${g.I.y+20} 20,${g.I.y+40} Z" fill="#EFC3A3" opacity=".9"/>
    <path d="M70,60 Q60,150 ${P(4,70).x.toFixed(0)},${P(4,70).y.toFixed(0)} L${P(12,-50).x.toFixed(0)},${P(12,-50).y.toFixed(0)} Q330,140 330,60 Z" fill="#E9B9B9" opacity=".35"/>
    <ellipse cx="${sym.x.toFixed(1)}" cy="${sym.y.toFixed(1)}" rx="13" ry="26" transform="rotate(${(g.ang+90).toFixed(0)} ${sym.x.toFixed(1)} ${sym.y.toFixed(1)})" class="pq-bone"/>
    <path d="M${sac1.x.toFixed(0)},${(sac1.y-90).toFixed(0)} Q${(sac1.x+30).toFixed(0)},${sac1.y.toFixed(0)} ${sac2.x.toFixed(0)},${sac2.y.toFixed(0)} L${cox.x.toFixed(0)},${cox.y.toFixed(0)}" class="pq-sac"/>
    ${pqOrgans(g,hist,'pq-o-')}
    ${(mode==='aval'&&!help)?`<g class="pq-norm">${pqOrgans(gn,hist,'pq-n-')}</g>`:''}
    <line x1="${(g.I.x+g.n.x*-34).toFixed(1)}" y1="${(g.I.y+g.n.y*-34).toFixed(1)}" x2="${(g.I.x+g.n.x*34).toFixed(1)}" y2="${(g.I.y+g.n.y*34).toFixed(1)}" class="pq-h"/>
    <text x="${(g.I.x+g.n.x*-36).toFixed(1)}" y="${(g.I.y+g.n.y*-36+14).toFixed(1)}" class="pq-l">hímen</text>
    <text x="34" y="44" class="pq-l pq-mut">anterior</text><text x="380" y="44" text-anchor="end" class="pq-l pq-mut">posterior</text>`;
  // marcadores
  const mk=(p,l,dx=0,dy=0)=>`<g class="pq-mk"><circle cx="${(p.x+dx).toFixed(1)}" cy="${(p.y+dy).toFixed(1)}" r="11"/><text x="${(p.x+dx).toFixed(1)}" y="${(p.y+dy+4.5).toFixed(1)}">${l}</text></g>`;
  const dot=(p)=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" class="pq-dot"/>`;
  const pos={Aa:[g.Aa,-16,-4],Ba:[g.Ba,-18,-10],C:[g.Cc,4,-18],Ap:[g.Ap,16,4],Bp:[g.Bp,18,0],D:[g.D,14,-12]};
  if(help){
    if(pos[help] && pos[help][0]) html+=dot(pos[help][0])+mk(pos[help][0],help,pos[help][1],pos[help][2]);
    if(help==='gh'||help==='pb'||help==='tvl'){
      const br=(a,b,l,off)=>{ const ax=a.x,ay=a.y+off,bx=b.x,by=b.y+off; return `<path d="M${ax},${ay-6} V${ay+6} M${ax},${ay} H${bx} M${bx},${by-6} V${by+6}" class="pq-br"/>`+mk({x:(ax+bx)/2,y:ay+18},l); };
      if(help==='gh') html+=br(g.meatus,g.Hp,'gh',14);
      if(help==='pb') html+=br(g.Hp,g.anus,'pb',14);
      if(help==='tvl'){ const top=hist?P(-vv.C,0):g.D; html+=`<line x1="${g.I.x}" y1="${g.I.y}" x2="${top.x.toFixed(1)}" y2="${top.y.toFixed(1)}" class="pq-br"/>`+mk({x:(g.I.x+top.x)/2+16,y:(g.I.y+top.y)/2},'tvl'); }
    }
  } else if(mode==='aval'){
    const near=(a,b)=>Math.abs((vv[a]??0)-(vv[b]??0))<1.6;
    const extra={Aa:near('Aa','Ba')?12:0, Ap:near('Ap','Bp')?12:0};
    ['Aa','Ba','C','Ap','Bp','D'].forEach(k2=>{ if(pos[k2]&&pos[k2][0]) html+=dot(pos[k2][0])+`<text x="${(pos[k2][0].x+pos[k2][1]*0.9).toFixed(1)}" y="${(pos[k2][0].y+pos[k2][2]*0.6+4+(extra[k2]||0)).toFixed(1)}" class="pq-l pq-b" text-anchor="middle">${k2}</text>`; });
  }
  html+=`<text x="10" y="372" class="pq-l pq-mut">Ilustração esquemática original · ${help?'onde medir':mode==='normal'?'anatomia normal':'tracejado = anatomia normal'}</text></svg>`;
  return html;
}

function calcPopq(){
  const hist=pqHist();
  $('pqc-D').classList.toggle('off',hist); $('pq-D').disabled=hist;
  const v={}; PQ.forEach(([id])=>{ v[id]=num('pq-'+id); });
  if(hist) v.D=null;
  $('pq-pic').innerHTML=popqSVG(v,hist,pqView,pqHelp);
  const hp=pqHelp&&PQ.find(x=>x[0]===pqHelp);
  $('pq-cap').innerHTML = hp ? `<span class="pq-badge">${hp[1]}</span> ${hp[3]}` : (pqView==='normal'?'Anatomia normal (sem prolapso), para comparação.':'Avaliação: órgãos na posição medida; contorno tracejado = posição normal.');
  const req=['Aa','Ba','C','gh','pb','tvl','Ap','Bp'].concat(hist?[]:['D']);
  const falta=req.filter(k=>v[k]===null);
  const algum=req.some(k=>v[k]!==null);
  if(!algum) return showRes('popq-res',null);
  if(falta.length) return showRes('popq-res',`<div class="note" style="margin:0">Faltam: ${falta.join(', ')}.</div>`);
  const err=[];
  if(v.tvl<=0||v.tvl>14) err.push('tvl deve ser positivo (em geral 6–12 cm)');
  if(v.gh<=0||v.pb<=0) err.push('gh e pb devem ser positivos');
  if(v.Aa<-3||v.Aa>3) err.push('Aa vai de −3 a +3');
  if(v.Ap<-3||v.Ap>3) err.push('Ap vai de −3 a +3');
  ['Ba','Bp','C','D'].forEach(k=>{ if(v[k]!==null && (v[k]<-v.tvl||v[k]>v.tvl)) err.push(`${k} deve ficar entre −tvl e +tvl`); });
  if(err.length) return errRes('popq-res','Confira: '+err.join('; ')+'.');
  const avisos=[];
  if(v.Ba<v.Aa) avisos.push('Ba costuma ser igual ou mais distal que Aa');
  if(v.Bp<v.Ap) avisos.push('Bp costuma ser igual ou mais distal que Ap');
  const pts=['Aa','Ba','C','Ap','Bp'].concat(hist?[]:['D']);
  let mx=-Infinity, lead=[];
  pts.forEach(k=>{ if(v[k]>mx){ mx=v[k]; lead=[k]; } else if(v[k]===mx) lead.push(k); });
  const lim=v.tvl-2;
  let est;
  const zero = v.Aa===-3&&v.Ap===-3&&v.Ba===-3&&v.Bp===-3 && (v.C<=-lim || (!hist && v.D<=-lim));
  if(zero) est='0'; else if(mx<-1) est='I'; else if(mx<=1) est='II'; else if(mx<lim) est='III'; else est='IV';
  const comp={Aa:'anterior',Ba:'anterior',C:'apical',D:'apical',Ap:'posterior',Bp:'posterior'};
  const comps=[...new Set(lead.map(k=>comp[k]))];
  const fmt=(x)=>(x>0?'+':'')+f1(x).replace(',0',''), fmu=(x)=>f1(x).replace(',0','');
  const cls= est==='0'||est==='I'?'ok':est==='II'?'warn':'bad';
  let html=`<div class="big">POP-Q estádio ${est}</div><div style="margin:6px 0 8px"><span class="tag ${cls}">${est==='0'?'Sem prolapso':`Ponto mais distal: ${lead.join(', ')} (${fmt(mx)} cm) · compartimento ${comps.join(' e ')}`}</span></div>
    <table class="pq-t"><tr><td><b>Aa</b> ${fmt(v.Aa)}</td><td><b>Ba</b> ${fmt(v.Ba)}</td><td><b>C</b> ${fmt(v.C)}</td></tr>
      <tr><td><b>gh</b> ${fmu(v.gh)}</td><td><b>pb</b> ${fmu(v.pb)}</td><td><b>tvl</b> ${fmu(v.tvl)}</td></tr>
      <tr><td><b>Ap</b> ${fmt(v.Ap)}</td><td><b>Bp</b> ${fmt(v.Bp)}</td><td><b>D</b> ${hist?'—':fmt(v.D)}</td></tr></table>`;
  if(avisos.length) html+=`<div class="alert warn" style="margin-top:8px">${avisos.join('; ')}. Confira as medidas.</div>`;
  const cp=`POP-Q: Aa ${fmt(v.Aa)}, Ba ${fmt(v.Ba)}, C ${fmt(v.C)}, gh ${fmu(v.gh)}, pb ${fmu(v.pb)}, tvl ${fmu(v.tvl)}, Ap ${fmt(v.Ap)}, Bp ${fmt(v.Bp)}, D ${hist?'não se aplica (histerectomia)':fmt(v.D)}. Estádio ${est}${est==='0'?' (sem prolapso)':` – ponto mais distal ${lead.join('/')} (${fmt(mx)} cm), compartimento ${comps.join(' e ')}`}.`;
  showRes('popq-res',html,cp);
}

document.addEventListener('DOMContentLoaded',()=>{ buildCaprini(); buildFigo(); buildPopq(); });
