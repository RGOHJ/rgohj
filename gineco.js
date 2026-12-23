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
  blausen14:"Blausen.com staff (2014). Medical gallery of Blausen Medical 2014. WikiJournal of Medicine. 2014;1(2):10. doi: 10.15347/wjm/2014.010. Figura 0400 (Female Reproductive System), licença CC BY 3.0; adaptada: legendas removidas e luz vaginal alargada para fins didáticos.",
  haylen10:"Haylen BT, de Ridder D, Freeman RM, Swift SE, Berghmans B, Lee J, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20. doi: 10.1002/nau.20798. PMID: 19941278."
});
PAGE_BIB.caprini = [
  ['Modelo de pontuação (base do cálculo)',['caprini05']],
  ['Faixas de risco e profilaxia em cirurgia não ortopédica (ACCP 2012)',['gould12']],
  ['Validação do modelo de Caprini em cirurgia geral e ginecológica',['bahl10','stroud14']]
];
PAGE_BIB['figo-mioma'] = [['Classificação FIGO (PALM-COEIN) e subclassificação dos leiomiomas',['munro11','munro18']]];
PAGE_BIB.popq = [['Sistema POP-Q e estadiamento',['bump96']],['Terminologia IUGA/ICS',['haylen10']],['Ilustração (adaptada, sem legendas; versão sem útero editada a partir da mesma imagem)',['blausen14']]];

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
  ['Aa','Aa','Parede anterior','<b>Ponto Aa</b> (anterior wall, point a – parede anterior): ponto na linha média da parede vaginal anterior, 3 cm proximal ao meato uretral externo (corresponde à prega uretrovesical). Varia de −3 a +3 cm em relação ao hímen.'],
  ['Ba','Ba','Parede anterior','<b>Ponto Ba</b> (anterior wall, point b – parede anterior): posição mais distal (mais pendente) de qualquer parte da parede vaginal anterior superior, entre o fórnice anterior ou a cúpula e o ponto Aa. Sem prolapso = −3 cm.'],
  ['C','C','Colo ou cúpula','<b>Ponto C</b> (cervix or cuff – colo ou cúpula): borda mais distal (mais pendente) do colo uterino ou, após histerectomia total, da cicatriz da cúpula vaginal.'],
  ['gh','gh','Hiato genital','<b>gh</b> (genital hiatus – hiato genital): medida do meio do meato uretral externo até a linha média posterior do hímen (carúncula himenal posterior).'],
  ['pb','pb','Corpo perineal','<b>pb</b> (perineal body – corpo perineal): medida da margem posterior do hiato genital (linha média posterior do hímen) até o meio do orifício anal.'],
  ['tvl','tvl','Comprimento vaginal','<b>tvl</b> (total vaginal length – comprimento vaginal total): maior profundidade da vagina, em cm, com o ponto C ou D reduzido à sua posição normal.'],
  ['Ap','Ap','Parede posterior','<b>Ponto Ap</b> (posterior wall, point a – parede posterior): ponto na linha média da parede vaginal posterior, 3 cm proximal ao hímen. Varia de −3 a +3 cm em relação ao hímen.'],
  ['Bp','Bp','Parede posterior','<b>Ponto Bp</b> (posterior wall, point b – parede posterior): posição mais distal (mais pendente) de qualquer parte da parede vaginal posterior superior, entre a cúpula ou o fórnice posterior e o ponto Ap. Sem prolapso = −3 cm.'],
  ['D','D','Fórnice posterior','<b>Ponto D</b> (posterior fornix – fórnice posterior): fundo de saco posterior (de Douglas), no nível da inserção dos ligamentos uterossacros no colo. Omitido após histerectomia (sem colo).']
];
let pqHelp=null;
// faixa de variação e exemplo de suporte normal (Bump et al., 1996)
const PQ_FX = {
  Aa:['−3 a +3 cm','−3 cm'],
  Ba:['−3 cm a +tvl','−3 cm'],
  C:['−tvl a +tvl','≈ −8 cm (alguns cm acima do hímen)'],
  gh:['medida em cm, sempre positiva (sem sinal)','≈ 2 cm'],
  pb:['medida em cm, sempre positiva (sem sinal)','≈ 3 cm'],
  tvl:['medida em cm, sempre positiva (sem sinal)','≈ 10 cm'],
  Ap:['−3 a +3 cm','−3 cm'],
  Bp:['−3 cm a +tvl','−3 cm'],
  D:['−tvl a +tvl','≈ −10 cm']
};

function buildPopq(){
  const c=$('popq-form'); if(!c) return;
  const cell=([id,lab,d])=>`<div class="pq-c" id="pqc-${id}"><label for="pq-${id}">${lab}</label><input type="number" id="pq-${id}" step="0.5" inputmode="decimal" placeholder="cm"><small>${d}</small></div>`;
  c.innerHTML=
   `<div class="row" style="align-items:center;margin-bottom:10px;gap:10px">
      <div class="seg" id="pq-ut"><button type="button" data-v="com" class="on">Com útero</button><button type="button" data-v="sem">Sem útero (histerectomia)</button></div>
    </div>
    <div class="note" style="margin:0 0 8px">Medidas em cm em relação ao hímen, em esforço máximo (Valsalva): negativo = acima do hímen (dentro); positivo = abaixo (fora). gh, pb e tvl são positivos. Toque num campo (ou num ponto da figura) para ver o que ele representa.</div>
    <div class="pq-wrap">
      <div class="pq-grid">${PQ.map(cell).join('')}</div>
      <div class="pq-side">
        <div class="pq-pic" id="pq-pic"></div>
        <div class="pq-cap" id="pq-cap"></div>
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
  c.addEventListener('input',calcPopq);
  c.querySelectorAll('.pq-c input').forEach(inp=>{
    inp.addEventListener('focus',()=>{ pqHelp=inp.id.slice(3); pqDraw(); });
  });
  $('pq-pic').addEventListener('click',e=>{ const g=e.target.closest('[data-p]'); if(g){ pqHelp=g.dataset.p; pqDraw(); } });
  $('pq-clear').onclick=()=>{ PQ.forEach(([id])=>$('pq-'+id).value=''); pqHelp=null; calcPopq(); };
  calcPopq();
}
function pqHist(){ const b=$('pq-ut').querySelector('button.on'); return b && b.dataset.v==='sem'; }

/* Figura: Blausen.com staff (2014), CC BY 3.0, sem legendas. Coordenadas no tamanho original (820 × 825). */
const PQ_PTS = {
  Aa:{x:383,y:521,bx:280,by:490}, Ba:{x:413,y:440,bx:315,by:395}, C:{x:495,y:393,bx:405,by:318},
  D:{x:529,y:367,bx:615,by:300}, Ap:{x:457,y:548,bx:550,by:600}, Bp:{x:510,y:466,bx:606,by:512}
};
const PQ_REF = {mea:{x:222,y:605}, hant:{x:312,y:592}, hpost:{x:355,y:630}, hcen:{x:334,y:611}, anus:{x:498,y:699}};
function pqDraw(){
  const hist=pqHist(), sel=pqHelp;
  const PTS = hist ? Object.assign({},PQ_PTS,{C:{x:483,y:386,bx:395,by:318}}) : PQ_PTS;
  const badge=(x,y,t,on)=>`<g class="pq-mk${on?' on':''}"><circle cx="${x}" cy="${y}" r="${t.length>2?27:24}"/><text x="${x}" y="${y+8}">${t}</text></g>`;
  const arrow=(x1,y1,x2,y2)=>{ const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1), sx=x1+Math.cos(a)*26, sy=y1+Math.sin(a)*26;
    return `<line x1="${sx.toFixed(0)}" y1="${sy.toFixed(0)}" x2="${x2}" y2="${y2}" class="pq-ar" marker-end="url(#pqArr)"/>`; };
  let svg=`<defs><marker id="pqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#111"/></marker></defs>`;
  Object.entries(PTS).forEach(([k,p])=>{
    if(hist && k==='D') return;
    const on=sel===k;
    if(!sel || on){
      svg+=`<g data-p="${k}" style="cursor:pointer">${on?arrow(p.bx,p.by,p.x,p.y):''}<circle cx="${p.x}" cy="${p.y}" r="${on?9:7}" class="pq-pt"/>${on?badge(p.bx,p.by,k,true):`<text x="${p.x+(['Ap','Bp','D'].includes(k)?14:-14)}" y="${p.y+6}" text-anchor="${['Ap','Bp','D'].includes(k)?'start':'end'}" class="pq-lb">${k}</text>`}</g>`;
    }
  });
  const R=PQ_REF;
  const seg=(a,b,l,off,lab)=>{ // linha de medida paralela ao períneo, deslocada para fora do corpo
    const dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy); let nx=-dy/L, ny=dx/L; if(ny<0){ nx=-nx; ny=-ny; }
    const a2={x:a.x+nx*off,y:a.y+ny*off}, b2={x:b.x+nx*off,y:b.y+ny*off};
    return `<line x1="${a.x}" y1="${a.y}" x2="${(a2.x+nx*8).toFixed(0)}" y2="${(a2.y+ny*8).toFixed(0)}" class="pq-tk2"/><line x1="${b.x}" y1="${b.y}" x2="${(b2.x+nx*8).toFixed(0)}" y2="${(b2.y+ny*8).toFixed(0)}" class="pq-tk2"/>`+
      `<line x1="${a2.x.toFixed(0)}" y1="${a2.y.toFixed(0)}" x2="${b2.x.toFixed(0)}" y2="${b2.y.toFixed(0)}" class="pq-ar" marker-start="url(#pqArr)" marker-end="url(#pqArr)"/>`+
      `<circle cx="${a.x}" cy="${a.y}" r="7" class="pq-pt"/><circle cx="${b.x}" cy="${b.y}" r="7" class="pq-pt"/>`+
      badge((a2.x+b2.x)/2+nx*40,(a2.y+b2.y)/2+ny*40,l,true)+
      (lab?lab.map(([p,t,dx2,dy2,anc])=>`<text x="${p.x+dx2}" y="${p.y+dy2}" text-anchor="${anc}" class="pq-lb3">${t}</text>`).join(''):'');
  };
  if(sel==='gh') svg+=seg(R.mea,R.hpost,'gh',34,[[R.mea,'meato uretral',-10,-14,'end'],[R.hpost,'hímen posterior',14,-16,'start']]);
  if(sel==='pb') svg+=seg(R.hpost,R.anus,'pb',34,[[R.hpost,'hímen posterior',-12,-14,'end'],[R.anus,'orifício anal',14,-10,'start']]);
  if(sel==='tvl'){ const top=hist?PTS.C:PTS.D; svg+=`<line x1="${R.hcen.x}" y1="${R.hcen.y}" x2="${top.x}" y2="${top.y}" class="pq-ar" marker-start="url(#pqArr)" marker-end="url(#pqArr)"/>`+badge(R.hcen.x+150,R.hcen.y-60,'tvl',true); }
  svg+=`<line x1="${R.hant.x-14}" y1="${R.hant.y-8}" x2="${R.hpost.x+14}" y2="${R.hpost.y+8}" class="pq-hy"/>`+((sel==='gh'||sel==='pb')?'':`<text x="${R.hant.x-20}" y="${R.hant.y+2}" text-anchor="end" class="pq-lb2">hímen</text>`);
  $('pq-pic').innerHTML=`<div class="pq-imgw"><img src="img/popq/${hist?'pelve-sagital-histerectomia.jpg':'pelve-sagital-blausen.jpg'}" alt="Corte sagital da pelve feminina${hist?' após histerectomia (cúpula vaginal)':''}" width="820" height="825"><svg viewBox="0 0 820 825" aria-hidden="true">${svg}</svg></div>`;
  const hp=sel&&PQ.find(x=>x[0]===sel);
  const fx=sel&&PQ_FX[sel], ptos=['Aa','Ba','C','Ap','Bp','D'].includes(sel);
  $('pq-cap').innerHTML = hp
    ? `${hp[3]}<div class="pq-fx"><div><b>Variação:</b> ${fx[0]}</div><div><b>Suporte normal</b> (exemplo de Bump, 1996): ${fx[1]}</div>${ptos?'<div class="pq-sg">Hímen = 0 · negativo = acima do hímen (dentro da vagina) · positivo = abaixo do hímen (para fora).</div>':''}</div><button class="btn ghost small" type="button" id="pq-all" style="margin-top:6px">Ver todos os pontos</button>`
    : 'Imagem com todos os pontos. Toque num campo ou num ponto para ver só aquela medida, com a descrição e a faixa de variação.';
  const ba=$('pq-all'); if(ba) ba.onclick=()=>{ pqHelp=null; if(document.activeElement) document.activeElement.blur(); pqDraw(); };
}

function calcPopq(){
  const hist=pqHist();
  $('pqc-D').classList.toggle('off',hist); $('pq-D').disabled=hist;
  const v={}; PQ.forEach(([id])=>{ v[id]=num('pq-'+id); });
  if(hist) v.D=null;
  pqDraw();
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
