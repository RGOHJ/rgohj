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
  // útero em corte coronal: contorno externo (serosa), cavidade (endométrio); miomas numerados
  const m=(id,cx,cy,r,extra='')=>`<g class="fg-m" data-t="${id}" tabindex="0" role="button" aria-label="Tipo ${id}">${extra}<circle cx="${cx}" cy="${cy}" r="${r}"/><text x="${cx}" y="${cy+5}">${id}</text></g>`;
  return `<svg viewBox="0 0 360 330" class="fg-svg" aria-label="Esquema dos tipos FIGO de mioma">
    <path class="fg-ut" d="M70 70 Q70 30 180 30 Q290 30 290 70 L290 170 Q290 225 220 250 L205 290 L155 290 L140 250 Q70 225 70 170 Z"/>
    <path class="fg-cav" d="M125 85 Q180 75 235 85 L218 160 Q200 205 188 222 L172 222 Q160 205 142 160 Z"/>
    <rect class="fg-cerv" x="170" y="222" width="20" height="68" rx="6"/>
    ${m('0',180,118,14,'<line x1="180" y1="82" x2="180" y2="104" class="fg-ped"/>')}
    ${m('1',139,108,15)}
    ${m('2',224,128,16)}
    ${m('3',112,150,15)}
    ${m('4',257,92,15)}
    ${m('5',292,140,17)}
    ${m('6',90,205,17)}
    ${m('7',330,65,15,'<line x1="288" y1="70" x2="315" y2="66" class="fg-ped"/>')}
    ${m('8',212,272,13)}
    <text x="20" y="320" class="fg-leg">Toque num número para ver a definição.</text>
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
function figoHL(ts){ document.querySelectorAll('#figo-form .fg-m').forEach(g=>g.classList.toggle('on',ts.includes(g.dataset.t))); }
function figoPick(t){
  // preenche as perguntas a partir do número tocado
  const set=(n,v)=>{ const e=document.querySelector(`input[name="${n}"][value="${v}"]`); if(e) e.checked=true; };
  document.querySelectorAll('#figo-form input[type=radio]').forEach(i=>i.checked=false);
  if(t==='8'){ set('fg-loc','8'); }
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
const PQ = [ // id, rótulo, descrição
  ['Aa','Aa','Parede anterior, 3 cm proximal ao hímen (−3 a +3)'],
  ['Ba','Ba','Ponto mais distal da parede anterior'],
  ['C','C','Colo ou cúpula vaginal'],
  ['gh','gh','Hiato genital'],
  ['pb','pb','Corpo perineal'],
  ['tvl','tvl','Comprimento vaginal total'],
  ['Ap','Ap','Parede posterior, 3 cm proximal ao hímen (−3 a +3)'],
  ['Bp','Bp','Ponto mais distal da parede posterior'],
  ['D','D','Fórnice posterior (sem colo: não se aplica)']
];
function buildPopq(){
  const c=$('popq-form'); if(!c) return;
  const cell=([id,lab,d])=>`<div class="pq-c" id="pqc-${id}"><label for="pq-${id}">${lab}</label><input type="number" id="pq-${id}" step="0.5" inputmode="decimal" placeholder="cm"><small>${d}</small></div>`;
  c.innerHTML=
   `<div class="row" style="align-items:center;margin-bottom:10px">
      <label class="opt" style="flex:0 1 auto"><input type="checkbox" id="pq-hist"><span>Histerectomia prévia (sem colo: C = cúpula, sem ponto D)</span></label>
    </div>
    <div class="note" style="margin:0 0 8px">Medidas em cm em relação ao hímen: negativo = acima (dentro da vagina); positivo = abaixo (fora). gh, pb e tvl são positivos. Medir em esforço máximo (Valsalva).</div>
    <div class="pq-wrap">
      <div class="pq-grid">${PQ.map(cell).join('')}</div>
      <div class="pq-pic" id="pq-pic"></div>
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
  c.addEventListener('input',calcPopq);
  c.addEventListener('change',()=>{ markSel(c); calcPopq(); });
  $('pq-clear').onclick=()=>{ PQ.forEach(([id])=>$('pq-'+id).value=''); $('pq-hist').checked=false; markSel(c); calcPopq(); };
  calcPopq();
}

function popqSVG(v,hist){
  // esquema sagital simplificado: linha do hímen = 0; eixo vertical em cm (negativo = acima do hímen, dentro da vagina)
  const W=320,H=360, y0=220, k=13;
  const Y=(cm)=>y0+Math.max(-12,Math.min(9,cm))*k;
  const tvl=v.tvl||9;
  const val=(x,d)=>x===null||x===undefined?d:x;
  const aa=val(v.Aa,-3), ba=val(v.Ba,-3), cc=val(v.C,-(tvl-1)), ap=val(v.Ap,-3), bp=val(v.Bp,-3);
  const dd=hist?null:val(v.D,-tvl);
  // pontos ao longo da parede: hímen anterior → Aa → Ba → C → D → Bp → Ap → hímen posterior
  const P=[
    {x:112,y:Y(0)},
    {x:98,y:Y(aa),l:'Aa',s:-1,dy:Math.abs(aa-ba)<1.6?14:0},
    {x:90,y:Y(ba),l:'Ba',s:-1},
    {x:138,y:Y(cc),l:hist?'C':'C',s:-1},
    ...(hist?[]:[{x:178,y:Y(dd),l:'D',s:1}]),
    {x:236,y:Y(bp),l:'Bp',s:1},
    {x:216,y:Y(ap),l:'Ap',s:1,dy:Math.abs(ap-bp)<1.6?16:0},
    {x:204,y:Y(0)}];
  // curva suave (Catmull-Rom → Bézier)
  let d=`M${P[0].x},${P[0].y}`;
  for(let n=0;n<P.length-1;n++){
    const p0=P[Math.max(0,n-1)],p1=P[n],p2=P[n+1],p3=P[Math.min(P.length-1,n+2)];
    const c1x=p1.x+(p2.x-p0.x)/6,c1y=p1.y+(p2.y-p0.y)/6,c2x=p2.x-(p3.x-p1.x)/6,c2y=p2.y-(p3.y-p1.y)/6;
    d+=` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x},${p2.y}`;
  }
  const lab=P.filter(p=>p.l).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="4.5" class="pq-d"/><text x="${p.x+p.s*9}" y="${p.y+4+(p.dy||0)}" text-anchor="${p.s<0?'end':'start'}" class="pq-l pq-b">${p.l}</text>`).join('');
  const ticks=[-9,-6,-3,0,3,6].map(cm=>`<line x1="34" y1="${Y(cm)}" x2="42" y2="${Y(cm)}" class="pq-tk"/><text x="30" y="${Y(cm)+4}" text-anchor="end" class="pq-l pq-mut">${cm>0?'+':''}${cm}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" aria-label="Esquema do perfil vaginal">
    <rect x="44" y="${Y(0)}" width="${W-54}" height="${H-Y(0)-28}" class="pq-fora"/>
    <line x1="38" y1="30" x2="38" y2="${H-34}" class="pq-tk"/>${ticks}
    <text x="8" y="18" class="pq-l pq-mut">cm em relação ao hímen</text>
    <path d="${d} Z" class="pq-v"/>
    <line x1="48" y1="${Y(0)}" x2="${W-12}" y2="${Y(0)}" class="pq-h"/>
    <text x="${W-12}" y="${Y(0)-6}" text-anchor="end" class="pq-l">hímen</text>
    <text x="${W-12}" y="${Y(0)+16}" text-anchor="end" class="pq-l pq-mut">fora da vagina (+)</text>
    <text x="78" y="${Y(-11)}" class="pq-l pq-mut">anterior</text><text x="${W-14}" y="${Y(-11)}" text-anchor="end" class="pq-l pq-mut">posterior</text>
    ${lab}
    <text x="10" y="${H-8}" class="pq-l pq-mut">Esquema ilustrativo, fora de escala anatômica${v.gh?` · gh ${f1(v.gh)} cm`:''}${v.pb?` · pb ${f1(v.pb)} cm`:''}</text>
  </svg>`;
}

function calcPopq(){
  const hist=$('pq-hist').checked;
  $('pqc-D').classList.toggle('off',hist); $('pq-D').disabled=hist;
  const v={}; PQ.forEach(([id])=>{ v[id]=num('pq-'+id); });
  if(hist) v.D=null;
  $('pq-pic').innerHTML=popqSVG(v,hist);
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
  if(zero) est='0';
  else if(mx<-1) est='I';
  else if(mx<=1) est='II';
  else if(mx<lim) est='III';
  else est='IV';
  const comp={Aa:'anterior',Ba:'anterior',C:'apical',D:'apical',Ap:'posterior',Bp:'posterior'};
  const comps=[...new Set(lead.map(k=>comp[k]))];
  const fmt=(x)=>(x>0?'+':'')+f1(x).replace(',0',''), fmu=(x)=>f1(x).replace(',0','');
  const cls= est==='0'?'ok':est==='I'?'ok':est==='II'?'warn':'bad';
  let html=`<div class="big">POP-Q estádio ${est}</div><div style="margin:6px 0 8px"><span class="tag ${cls}">${est==='0'?'Sem prolapso':`Ponto mais distal: ${lead.join(', ')} (${fmt(mx)} cm) · compartimento ${comps.join(' e ')}`}</span></div>
    <table class="pq-t"><tr><td><b>Aa</b> ${fmt(v.Aa)}</td><td><b>Ba</b> ${fmt(v.Ba)}</td><td><b>C</b> ${fmt(v.C)}</td></tr>
      <tr><td><b>gh</b> ${fmu(v.gh)}</td><td><b>pb</b> ${fmu(v.pb)}</td><td><b>tvl</b> ${fmu(v.tvl)}</td></tr>
      <tr><td><b>Ap</b> ${fmt(v.Ap)}</td><td><b>Bp</b> ${fmt(v.Bp)}</td><td><b>D</b> ${hist?'—':fmt(v.D)}</td></tr></table>`;
  if(avisos.length) html+=`<div class="alert warn" style="margin-top:8px">${avisos.join('; ')}. Confira as medidas.</div>`;
  const cp=`POP-Q: Aa ${fmt(v.Aa)}, Ba ${fmt(v.Ba)}, C ${fmt(v.C)}, gh ${fmu(v.gh)}, pb ${fmu(v.pb)}, tvl ${fmu(v.tvl)}, Ap ${fmt(v.Ap)}, Bp ${fmt(v.Bp)}, D ${hist?'não se aplica (histerectomia)':fmt(v.D)}. Estádio ${est}${est==='0'?' (sem prolapso)':` – ponto mais distal ${lead.join('/')} (${fmt(mx)} cm), compartimento ${comps.join(' e ')}`}.`;
  showRes('popq-res',html,cp);
}

document.addEventListener('DOMContentLoaded',()=>{ buildCaprini(); buildFigo(); buildPopq(); });
