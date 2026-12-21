/* App RGO HJ — v1.5: Risco de TEV na gestação e no puerpério.
   Regra: Protocolo FEBRASGO de Obstetrícia nº 56 (3ª ed.), Quadro 1 (escore), Quadro 3 (contraindicações)
   e Tabela 1 (doses), igual à Calculadora CNE TEV da FEBRASGO (motor tev-cne.js v1.4.1).
   O Quadro 1 é adaptado do escore do HC-FMUSP (de Barros 2023), que por sua vez adaptou o RCOG 37a (2015). */
"use strict";

Object.assign(BIB, {
  febr56:"Federação Brasileira das Associações de Ginecologia e Obstetrícia (FEBRASGO). Comissão Nacional Especializada em Tromboembolismo Venoso e Hemorragia na Mulher. Prevenção do tromboembolismo na gestante hospitalizada e no puerpério. 3ª ed. São Paulo: FEBRASGO; 2025. ISBN 978-65-87832-47-0. (Protocolo FEBRASGO de Obstetrícia, n. 56). Disponível em: https://www.febrasgo.org.br/wp-content/uploads/2026/05/O-Prevencao-do-tromboembolismo-na-gestante-hospitalizada-e-no-puerperio-2026-05-13_edicao-3.pdf",
  febrcalc:"Federação Brasileira das Associações de Ginecologia e Obstetrícia (FEBRASGO). Calculadora CNE TEV: escore de risco para tromboembolismo venoso em gestantes e puérperas. São Paulo: FEBRASGO; 2026 [acesso em 20/12/2026]. Disponível em: https://www.febrasgo.org.br/calculadora-tev/",
  lei15448:"Brasil. Lei nº 15.448, de 30 de junho de 2026. Altera a Lei nº 12.629, de 11 de maio de 2012, para dispor sobre a estrutura de ações preventivas do tromboembolismo venoso nos hospitais e unidades de saúde com internação. Diário Oficial da União. 1º jul 2026. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15448.htm",
  debarros23:"de Barros VIPVL, Igai AMK, Baptista FS, Bortolotto MRFL, Peres SV, Francisco RPV. Venous thromboembolism risk score during hospitalization in pregnancy: results of 10694 prospective evaluations in a clinical trial. Clinics (Sao Paulo). 2023;78:100230. doi: 10.1016/j.clinsp.2023.100230. PMID: 37307627. PMCID: PMC10276210.",
  febr56_18:"Oliveira ALML, et al. Prevenção do tromboembolismo na gestante hospitalizada e no puerpério. São Paulo: FEBRASGO; 2018. (Protocolo FEBRASGO de Obstetrícia, n. 56). 1ª ed.",
  hase18:"Hase EA, Barros VIPVL, Igai AMK, Francisco RPV, Zugaib M. Risk assessment of venous thromboembolism and thromboprophylaxis in pregnant women hospitalized with cancer: Preliminary results from a risk score. Clinics (Sao Paulo). 2018;73:e368. doi: 10.6061/clinics/2018/e368. PMID: 30365820. PMCID: PMC6172981.",
  oliveira16:"Oliveira ALML, Marques MA. Profilaxia de tromboembolismo venoso na gestação. J Vasc Bras. 2016;15(4):293-301. doi: 10.1590/1677-5449.006616. PMID: 29930607. PMCID: PMC5829728.",
  rcog37a:"Royal College of Obstetricians and Gynaecologists. Reducing the Risk of Venous Thromboembolism during Pregnancy and the Puerperium. Green-top Guideline No. 37a. London: RCOG; 2015 (amended 2023). Disponível em: https://www.rcog.org.uk/media/m4mbpjwi/gtg-no37a-2015_amended-2023.pdf",
  rcog37a26:"Royal College of Obstetricians and Gynaecologists. Reducing the Risk of Thrombosis and Embolism during Pregnancy and the Puerperium (Green-top Guideline No. 37a): position statement. London: RCOG; September 2026. Disponível em: https://www.rcog.org.uk/media/bzkdicre/position-statement-gtg37a-final-version.pdf",
  pandor22:"Pandor A, Daru J, Hunt BJ, Rooney G, Hamilton J, Clowes M, et al. Risk assessment models for venous thromboembolism in pregnancy and in the puerperium: a systematic review. BMJ Open. 2022;12(10):e065892. doi: 10.1136/bmjopen-2022-065892. PMID: 36223963.",
  davis24:"Davis S, Pandor A, Sampson FC, Hamilton J, Nelson-Piercy C, Hunt BJ, et al. Thromboprophylaxis during pregnancy and the puerperium: a systematic review and economic evaluation to estimate the value of future research. Health Technol Assess. 2024;28(9):1-176. doi: 10.3310/DFWT3873. PMID: 38476084.",
  ge21:"Ge YZ, Zhang C, Cai YQ, Huang HF. Application of the RCOG Risk Assessment Model for Evaluating Postpartum Venous Thromboembolism in Chinese Women: A Case-Control Study. Med Sci Monit. 2021;27:e929904. doi: 10.12659/MSM.929904. PMID: 34230447.",
  tran19:"Tran JP, Stribling SS, Ibezim UC, Omere C, McEnery KA, Pacheco LD. Performance of Risk Assessment Models for Peripartum Thromboprophylaxis. Reprod Sci. 2019;26(9):1243-1248. doi: 10.1177/1933719118813197. PMID: 30486735.",
  li23:"Li H, Wan S, Pei J, Zhang L, Peng J, Che R. Use of the RCOG risk assessment model and biomarkers to evaluate the risk of postpartum venous thromboembolism. Thromb J. 2023;21(1):66. doi: 10.1186/s12959-023-00510-6. PMID: 37308997."
});
PAGE_BIB.tev = [
  ['Escore, contraindicações, doses e conduta (base do cálculo)',['febr56','febr56_18','febrcalc']],
  ['Obrigatoriedade da avaliação de risco de TEV na internação',['lei15448']],
  ['Origem do escore: HC-FMUSP',['debarros23','hase18']],
  ['Origem: RCOG e revisão brasileira',['rcog37a','oliveira16']],
  ['Atualização posterior do RCOG',['rcog37a26']],
  ['Validação dos escores de risco na gestação',['pandor22','davis24','ge21','tran19','li23']]
];

const TEV = {
  momentos:[
    {id:'gc', lab:'Gestante – internação clínica', puerp:false, pp:false, reav:'Refazer o escore se houver mudança no quadro clínico ou internação superior a 7 dias.'},
    {id:'gp', lab:'Gestante – internação para parto', puerp:false, pp:true, reav:'Refazer o escore após o parto e se houver mudança no quadro clínico.'},
    {id:'pp', lab:'Pós-parto', puerp:true, pp:true, reav:'Refazer o escore se houver mudança no quadro clínico ou internação superior a 7 dias.'}
  ],
  tevPrevio:[
    ['', 'Não', 0, 0],
    ['gest', 'TEV prévio na gestação ou no pós-parto', 3, 3],
    ['horm', 'TEV prévio em uso de hormônios', 3, 3],
    ['semf', 'TEV prévio sem fator desencadeante', 3, 3],
    ['comf', 'TEV prévio associado a fator desencadeante', 2, 3]
  ],
  grupos:[
    ['Trombofilias de alto risco',3,'ta',[
      ['saf','Síndrome antifosfolípide'],['fvl2','Homozigose para o fator V de Leiden'],['pt2','Homozigose para a protrombina mutante'],['at','Deficiência de antitrombina']]],
    ['Morbidades clínicas de alto risco',3,'ma',[
      ['covid','Covid-19: casos graves e moderados'],['falc','Anemia falciforme'],['nefr','Proteinúria nefrótica (≥ 3,5 g/24 horas)'],
      ['card','Algumas cardiopatias <span class="note" style="display:block;margin:2px 0 0">Próteses valvares mecânicas, fibrilação ou flutter atrial, cardiopatias cianóticas, trombo intracavitário, disfunção ventricular grave, dilatação grave de câmaras e hipertensão pulmonar.</span>'],
      ['infl','Doenças reumatológicas ou intestinais inflamatórias em atividade com necessidade de internação'],['neo','Neoplasias malignas (pâncreas, estômago, pulmão)']]],
    ['Trombofilias de risco moderado',2,'tm',[
      ['ps','Deficiência de proteína S'],['pc','Deficiência de proteína C'],['pt1','Heterozigose para a protrombina mutante'],['fvl1','Heterozigose para o fator V de Leiden'],['aaf','Anticorpos antifosfolípides']]],
    ['Morbidades clínicas de risco moderado',2,'mm',[
      ['ca6','Câncer (nos últimos 6 meses)'],['qt6','Quimioterapia (nos últimos 6 meses)'],['inf','Infecções graves'],['cian','Patologias cianóticas específicas']]],
    ['Condições clínicas de risco moderado',2,'cm',[
      ['hpp','Hemorragia superior a 1 litro ou necessidade de transfusão']]],
    ['Morbidades clínicas ou cirúrgicas de baixo risco',1,'mb',[
      ['desid','Desidratação/hiperêmese'],['cir','Qualquer procedimento cirúrgico na gestação ou no pós-parto (exceto episiorrafia/rafia de períneo)'],['var','Varizes de grosso calibre'],['tab','Fumante com mais de 10 cigarros por dia']]],
    ['Condições clínicas de baixo risco',1,'cb',[
      ['gem','Gestação múltipla'],['mult','Multiparidade (≥ 3 partos prévios)'],['pegr','Pré-eclâmpsia grave'],['nati','Natimorto sem causa aparente'],['cesu','Cesárea de urgência']]]
  ],
  persistentes:{saf:1,fvl2:1,pt2:1,at:1,infl:1},
  contra:[
    ['sang','Sangramento ativo'],['has','Hipertensão não controlada (> 180 × 110 mmHg)'],['coag','Coagulopatia (plaquetas < 70 mil ou RNI > 1,5)'],
    ['hep','Alergia ou plaquetopenia por heparina'],['ir','Insuficiência renal (creatinina > 1,5 mg/dL)'],['meta','Metástase hepática ou cerebral'],
    ['farm','Fármacos que potencializam a anticoagulação (prednisona, cloroquina, AAS, ISRS, anti-inflamatórios)'],
    ['pp','Placenta prévia centro total'],['rpm','Amniorrexe prematura']
  ]
};
let tevMom=null;

function tevDose(kg){
  if(kg<=50) return 'Enoxaparina 20 mg SC 1x/dia';
  if(kg<=90) return 'Enoxaparina 40 mg SC 1x/dia';
  if(kg<=130) return 'Enoxaparina 60 mg SC 1x/dia';
  if(kg<=170) return 'Enoxaparina 80 mg SC 1x/dia';
  return `Enoxaparina 0,6 mg/kg/dia SC (${f1(kg*0.6)} mg/dia para ${f1(kg)} kg)`;
}

function buildTEV(){
  const c=$('tev-form'); if(!c) return;
  const cb=(id,t)=>`<label class="opt"><input type="checkbox" id="tv-${id}"><span>${t}</span></label>`;
  c.innerHTML=
    `<h2 style="font-size:16px;margin:0 0 8px">1. Momento clínico</h2>
     <div class="seg" id="tv-mom" style="margin-bottom:14px">${TEV.momentos.map(m=>`<button type="button" data-v="${m.id}">${m.lab}</button>`).join('')}</div>
     <h2 style="font-size:16px;margin:0 0 8px">2. Dados da paciente</h2>
     <div class="row">
       <div class="f sm"><label>Idade</label><div class="unit"><input type="number" id="tv-idade" min="10" max="60" inputmode="numeric"><span>anos</span></div></div>
       <div class="f sm"><label>Peso atual</label><div class="unit"><input type="number" id="tv-peso" step="0.1" inputmode="decimal"><span>kg</span></div></div>
       <div class="f sm"><label>Altura</label><div class="unit"><input type="number" id="tv-alt" inputmode="numeric"><span>cm</span></div></div>
     </div>
     <div class="note" id="tv-auto" style="margin:-4px 0 12px">Idade ≥ 40 anos e IMC ≥ 40 kg/m² pontuam automaticamente (2 pontos cada).</div>
     <h2 style="font-size:16px;margin:0 0 8px">3. Fatores de risco</h2>
     <div class="q"><div class="qt">TEV prévio <span class="note">(uma escolha; 2 pontos com fator desencadeante, 3 no puerpério)</span></div><div class="opts">`+
       TEV.tevPrevio.map(([id,t,p])=>`<label class="opt"><input type="radio" name="tv-tevp" value="${id}"${id===''?' checked':''}><span>${t}${p?` <b>· ${p} pts</b>`:''}</span></label>`).join('')+`</div></div>
     <div class="q"><div class="qt">Imobilidade <span class="note">(3 pontos se IMC ≥ 30; 2 pontos se IMC &lt; 30)</span></div><div class="opts">${cb('imob','Imobilidade no leito por mais de 4 dias')}</div></div>`+
     TEV.grupos.map(([g,p,gid,items])=>`<div class="q"><div class="qt">${g} <span class="tag ${p===3?'bad':p===2?'warn':'ok'}" style="font-size:11.5px;padding:1px 8px">${p} ${p>1?'pontos':'ponto'}</span></div><div class="opts">${items.map(([id,t])=>cb(id,t)).join('')}</div></div>`).join('')+
    `<h2 style="font-size:16px;margin:14px 0 4px">4. Contraindicações relativas à anticoagulação</h2>
     <div class="note" style="margin:0 0 8px">Marque só se houver. Com escore ≥ 3, a HBPM fica para quando o sangramento estiver controlado.</div>
     <div class="q"><div class="opts">${TEV.contra.map(([id,t])=>cb('c-'+id,t)).join('')}</div></div>
     <div class="res" id="tev-res"></div>
     <button class="btn ghost small" type="button" id="tv-clear" style="margin-top:6px">Limpar</button>
     <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Outras formas de calcular o risco de TEV</summary>
       <div style="font-size:14px;margin-top:8px">
       <p style="margin:6px 0">Este cálculo segue o <b>Protocolo FEBRASGO nº 56</b> (escore para gestantes internadas e puérperas; corte ≥ 3 pontos). Existem outros escores, com itens e cortes diferentes:</p>
       <p style="margin:6px 0"><b>RCOG Green-top 37a (2015)</b> — origem de todos; vale para toda a gestação, inclusive o pré-natal ambulatorial. Pontua idade &gt; 35, IMC ≥ 30, tabagismo, cesárea (em trabalho de parto 2; eletiva 1), parto operatório, TP &gt; 24 h e prematuridade; HBPM com ≥ 4 pontos desde o 1º trimestre, 3 pontos desde 28 semanas e ≥ 2 pontos no pós-parto (≥ 10 dias). <b>Posição RCOG 2026</b>: IMC ≥ 50 = HBPM na gestação inteira e 6 semanas pós-parto; cirurgia, infecção sistêmica e imobilidade passam a 4 pontos.</p>
       <p style="margin:6px 0"><b>Escore do HC-FMUSP (de Barros 2023)</b> — base do Quadro 1 da FEBRASGO. Também pontua idade 35–39 anos (1), natimorto prévio sem malformação, DPP e insuficiência placentária grave (3), homocisteína &gt; 15, paraplegia e suspeita de SAF (2); não pontua cesárea nem pré-eclâmpsia.</p>
       <p style="margin:6px 0"><b>Validade científica:</b> nenhum escore de TEV na gestação tem validação robusta. O RCOG é o mais avaliado externamente, com resultados heterogêneos e estudos de alto risco de viés (Pandor 2022; Davis 2024). O escore do HC foi aplicado prospectivamente em 10.694 internações (10 casos de TEV, nenhum óbito), sem grupo controle. O Quadro 1 da FEBRASGO é adaptação por consenso, sem estudo próprio de validação.</p>
       </div></details>`;
  segmented('tv-mom',v=>{ tevMom=v; calcTEV(); });
  $('tv-mom').querySelectorAll('button').forEach(b=>b.classList.remove('on'));
  c.addEventListener('change',()=>{ markSel(c); calcTEV(); });
  c.addEventListener('input',e=>{ if(e.target.type==='number') calcTEV(); });
  $('tv-clear').onclick=()=>{
    c.querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false);
    c.querySelector('input[name="tv-tevp"][value=""]').checked=true;
    ['tv-idade','tv-peso','tv-alt'].forEach(i=>$(i).value='');
    tevMom=null; $('tv-mom').querySelectorAll('button').forEach(b=>b.classList.remove('on'));
    markSel(c); calcTEV();
  };
  markSel(c);
}

function calcTEV(){
  const chk=(id)=>{ const e=$('tv-'+id); return !!(e&&e.checked); };
  const idade=num('tv-idade'), peso=num('tv-peso'), alt=num('tv-alt');
  const tp=(document.querySelector('input[name="tv-tevp"]:checked')||{}).value||'';
  const algumFator = tp!=='' || chk('imob') || TEV.grupos.some(g=>g[3].some(([id])=>chk(id)));
  const imc = (peso&&alt&&alt>=50) ? peso/Math.pow(alt/100,2) : null;
  $('tv-auto').innerHTML = imc ? `IMC ${f1(imc)} kg/m². Idade ≥ 40 anos e IMC ≥ 40 kg/m² pontuam automaticamente (2 pontos cada).`
                               : 'Idade ≥ 40 anos e IMC ≥ 40 kg/m² pontuam automaticamente (2 pontos cada).';
  const falta=[];
  if(!tevMom) falta.push('o momento clínico');
  if(idade===null) falta.push('a idade');
  if(peso===null) falta.push('o peso');
  if(alt===null) falta.push('a altura');
  if(falta.length){
    return showRes('tev-res', (algumFator||idade!==null||peso!==null||tevMom)? `<div class="note" style="margin:0">Informe ${falta.join(', ').replace(/, ([^,]*)$/,' e $1')}.</div>`:null);
  }
  if(alt<100||alt>230||peso<=25||peso>400||idade<10||idade>60) return errRes('tev-res','Confira idade, peso (kg) e altura (cm).');
  const m=TEV.momentos.find(x=>x.id===tevMom);
  const ap=[]; // [rótulo, pontos]
  if(tp){ const t=TEV.tevPrevio.find(x=>x[0]===tp); ap.push([t[1]+(m.puerp&&t[3]!==t[2]?' (puerpério)':''), m.puerp?t[3]:t[2]]); }
  TEV.grupos.forEach(([g,p,gid,items])=>items.forEach(([id,t])=>{ if(chk(id)) ap.push([t.replace(/<span[\s\S]*<\/span>/,'').trim(),p]); }));
  if(idade>=40) ap.push(['Idade ≥ 40 anos',2]);
  if(chk('imob')) ap.push(imc>=30?['Imobilidade no leito > 4 dias com IMC ≥ 30 kg/m²',3]:['Imobilidade no leito > 4 dias (IMC < 30 kg/m²)',2]);
  if(imc>=40) ap.push(['IMC ≥ 40 kg/m²',2]);
  const s=ap.reduce((a,x)=>a+x[1],0);
  const alto=s>=3;
  const contras=TEV.contra.filter(([id])=>chk('c-'+id)).map(x=>x[1]);
  const persist=[]; if(tp) persist.push(TEV.tevPrevio.find(x=>x[0]===tp)[1]);
  TEV.grupos.forEach(g=>g[3].forEach(([id,t])=>{ if(TEV.persistentes[id]&&chk(id)) persist.push(t); }));
  const dose=tevDose(peso);
  const mec=[]; if(imc>=40) mec.push('IMC ≥ 40 kg/m²'); if(chk('gem')) mec.push('gestação múltipla');

  let conduta, cls, rot;
  if(alto&&contras.length){ rot='Alto risco – anticoagulação adiada'; cls='bad';
    conduta=`Escore ≥ 3 com contraindicação relativa: <b>adiar a anticoagulação medicamentosa</b>; conduta imediata: <b>profilaxia mecânica</b> (meias elásticas e compressor vascular). Dose prevista quando o risco de sangramento estiver controlado: <b>${dose}</b>.`; }
  else if(alto){ rot='Alto risco – indicar HBPM'; cls='bad';
    conduta=`Escore ≥ 3, sem contraindicação: <b>iniciar HBPM</b> — <b>${dose}</b>.`; }
  else { rot='Baixo risco'; cls='ok';
    conduta='Escore abaixo de 3: <b>não indicar HBPM</b>. Medidas gerais: deambulação precoce, hidratação adequada e mobilização dos membros inferiores.'; }

  const dur = !alto ? null : (!m.pp ? 'Manter por 10 a 15 dias após a alta hospitalar.'
     : persist.length ? `6 semanas após o parto, por fator de alto risco persistente (${persist.join('; ')}).`
     : '10 a 15 dias. Estender para 6 semanas se houver outro fator de alto risco persistente para trombose.');
  const ini = (alto&&!contras.length&&m.pp) ? 'Iniciar 8 a 12 horas após o parto, se não houver contraindicação.' : null;
  const extras=[];
  if(!(alto&&contras.length)){
    if(mec.length) extras.push(`Meias elásticas e compressor vascular indicados por: ${mec.join('; ')}.`);
    if(m.pp) extras.push('Se não deambular em 6 horas após o parto: meias elásticas e compressor vascular.');
  }

  let html=`<div class="big">Escore ${s}</div><div style="margin:6px 0 8px"><span class="tag ${cls}">${rot}</span></div>`;
  if(contras.length) html+=`<div class="alert bad" style="margin:0 0 8px"><b>Alerta: risco de sangramento</b> (${contras.join('; ')}). ${alto?'Adiar a anticoagulação medicamentosa até o risco estar controlado ou individualizar a conduta com especialista.':'Considerar antes de qualquer anticoagulação.'}</div>`;
  html+=`<dl class="kv"><dt>Momento</dt><dd>${m.lab}</dd><dt>Idade / IMC</dt><dd>${f0(idade)} anos · ${f1(imc)} kg/m² (${f1(peso)} kg, ${f0(alt)} cm)</dd></dl>`;
  html+= ap.length ? `<div style="margin-top:8px;font-size:14.5px"><b>Fatores que pontuaram</b><ul style="margin:4px 0 0;padding-left:20px">${ap.map(([t,p])=>`<li>${t} — ${p} pt${p>1?'s':''}</li>`).join('')}</ul></div>`
                   : `<div class="note">Nenhum fator de risco pontuou.</div>`;
  html+=`<div class="alert ${alto?'warn':'info'}" style="margin-top:10px">${conduta}${ini?`<br>${ini}`:''}${dur?`<br><b>Duração:</b> ${dur}`:''}${extras.length?`<br>${extras.join(' ')}`:''}</div>`;
  html+=`<div class="note">${m.reav} A conduta deve ser validada pelo médico.</div>`;

  const strip=(h)=>h.replace(/<[^>]+>/g,'');
  let cp=`Risco de TEV (escore FEBRASGO nº 56) – ${m.lab}: ${s} ponto${s===1?'':'s'} – ${rot.toUpperCase()}.`;
  cp+= ap.length? ` Fatores: ${ap.map(([t,p])=>`${t} (${p})`).join('; ')}.` : ' Sem fatores de risco pontuados.';
  cp+=` Idade ${f0(idade)} anos; peso ${f1(peso)} kg; IMC ${f1(imc)} kg/m².`;
  if(contras.length) cp+=` Contraindicação relativa: ${contras.join('; ')}.`;
  cp+=` Conduta: ${strip(conduta)}`;
  if(ini) cp+=` ${ini}`;
  if(dur) cp+=` Duração: ${dur}`;
  if(extras.length) cp+=` ${extras.join(' ')}`;
  cp+=` ${m.reav}`;
  showRes('tev-res',html,cp);
}

document.addEventListener('DOMContentLoaded',buildTEV);
