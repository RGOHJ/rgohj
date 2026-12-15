/* App RGO HJ — v1.3: outros métodos de IG, glicemias pela foto, ganho de peso gestacional, referências completas */
"use strict";

/* =====================================================================
   REFERÊNCIAS (formato PubMed)
   ===================================================================== */
const BIB = {
  acog700:"Committee on Obstetric Practice, American Institute of Ultrasound in Medicine, Society for Maternal-Fetal Medicine. Committee Opinion No 700: Methods for Estimating the Due Date. Obstet Gynecol. 2017;129(5):e150-e154. doi: 10.1097/AOG.0000000000002046. PMID: 28426621.",
  robinson:"Robinson HP, Fleming JE. A critical evaluation of sonar \"crown-rump length\" measurements. Br J Obstet Gynaecol. 1975;82(9):702-10. doi: 10.1111/j.1471-0528.1975.tb00710.x. PMID: 1182090.",
  ig21crl:"Papageorghiou AT, Kennedy SH, Salomon LJ, Ohuma EO, Cheikh Ismail L, Barros FC, et al. International standards for early fetal size and pregnancy dating based on ultrasound measurement of crown-rump length in the first trimester of pregnancy. Ultrasound Obstet Gynecol. 2014;44(6):641-8. doi: 10.1002/uog.13448. PMID: 25044000.",
  daya:"Daya S, Woods S, Ward S, Lappalainen R, Caco C. Early pregnancy assessment with transvaginal ultrasound scanning. CMAJ. 1991;144(4):441-6. PMID: 1993291. PMCID: PMC1452794.",
  hadlock84:"Hadlock FP, Deter RL, Harrist RB, Park SK. Estimating fetal age: computer-assisted analysis of multiple fetal growth parameters. Radiology. 1984;152(2):497-501. doi: 10.1148/radiology.152.2.6739822. PMID: 6739822.",
  hadlock85:"Hadlock FP, Harrist RB, Sharman RS, Deter RL, Park SK. Estimation of fetal weight with the use of head, body, and femur measurements--a prospective study. Am J Obstet Gynecol. 1985;151(3):333-7. doi: 10.1016/0002-9378(85)90298-4. PMID: 3881966.",
  hadlock91:"Hadlock FP, Harrist RB, Martinez-Poyer J. In utero analysis of fetal growth: a sonographic weight standard. Radiology. 1991;181(1):129-33. doi: 10.1148/radiology.181.1.1887021. PMID: 1887021.",
  rodsib:"Rodriguez-Sibaja MJ, Villar J, Ohuma EO, Napolitano R, Heyl S, Carvalho M, et al. Fetal cerebellar growth and Sylvian fissure maturation: international standards from Fetal Growth Longitudinal Study of INTERGROWTH-21st Project. Ultrasound Obstet Gynecol. 2021;57(4):614-623. doi: 10.1002/uog.22017. PMID: 32196791.",
  self22:"Self A, Daher L, Schlussel M, Roberts N, Ioannou C, Papageorghiou AT. Second and third trimester estimation of gestational age using ultrasound or maternal symphysis-fundal height measurements: a systematic review. BJOG. 2022;129(9):1447-1458. doi: 10.1111/1471-0528.17123. PMID: 35157348.",
  chatterjee:"Chatterjee MS, Izquierdo LA, Nevils B, Gilson GJ, Barada C. Fetal foot: evaluation of gestational age. TheFetus.net; 2002 [acesso em dez 2026]. Disponível em: https://thefetus.net/content/fetal-foot-evaluation-of-gestational-age",
  mercer:"Mercer BM, Sklar S, Shariatmadar A, Gillieson MS, D'Alton ME. Fetal foot length as a predictor of gestational age. Am J Obstet Gynecol. 1987;156(2):350-5. doi: 10.1016/0002-9378(87)90282-1. PMID: 3548369.",
  ciobanu:"Ciobanu A, Wright A, Syngelaki A, Wright D, Akolekar R, Nicolaides KH. Fetal Medicine Foundation reference ranges for umbilical artery and middle cerebral artery pulsatility index and cerebroplacental ratio. Ultrasound Obstet Gynecol. 2019;53(4):465-472. doi: 10.1002/uog.20157. PMID: 30353583.",
  gomez:"Gómez O, Figueras F, Fernández S, Bennasar M, Martínez JM, Puerto B, et al. Reference ranges for uterine artery mean pulsatility index at 11-41 weeks of gestation. Ultrasound Obstet Gynecol. 2008;32(2):128-32. doi: 10.1002/uog.5315. PMID: 18457355.",
  figueras:"Figueras F, Gratacós E. Update on the diagnosis and classification of fetal growth restriction and proposal of a stage-based management protocol. Fetal Diagn Ther. 2014;36(2):86-98. doi: 10.1159/000357592. PMID: 24457811.",
  bcnatal:"BCNatal – Fetal Medicine Barcelona (Hospital Clínic / Hospital Sant Joan de Déu). Protocolo: Defectos del crecimiento fetal. Atualização de 22/04/2026. Disponível em: https://fetalmedicinebarcelona.org",
  fescina:"Fescina RH, Quevedo C, Martell M, Nieto F, Schwarcz R. [Uterine height as a method of predicting fetal growth]. Bol Oficina Sanit Panam. 1984;96(5):377-86. PMID: 6233999.",
  ig21sfh:"Papageorghiou AT, Ohuma EO, Gravett MG, Hirst J, da Silveira MF, Lambert A, et al. International standards for symphysis-fundal height based on serial measurements from the Fetal Growth Longitudinal Study of the INTERGROWTH-21st Project: prospective cohort study in eight countries. BMJ. 2016;355:i5662. doi: 10.1136/bmj.i5662. PMID: 27821614.",
  kac:"Kac G, Carilho TRB, Rasmussen KM, Reichenheim ME, Farias DR, Hutcheon JA; Brazilian Maternal and Child Nutrition Consortium. Gestational weight gain charts: results from the Brazilian Maternal and Child Nutrition Consortium. Am J Clin Nutr. 2021;113(5):1351-1360. doi: 10.1093/ajcn/nqaa402. PMID: 33740055. PMCID: PMC8106749.",
  caderneta:"Brasil. Ministério da Saúde. Caderneta da Gestante — gráficos de acompanhamento do ganho de peso gestacional segundo o IMC pré-gestacional. Brasília: Ministério da Saúde; 2022.",
  sbd2026:"Zajdenverg L, et al. Diagnóstico e tratamento do diabetes na gestação. Diretriz Oficial da Sociedade Brasileira de Diabetes – Edição 2026. doi: 10.29327/5937145.2026-1.",
  bishop:"Bishop EH. Pelvic scoring for elective induction. Obstet Gynecol. 1964;24:266-8. PMID: 14199536.",
  koren:"Koren G, Boskovic R, Hard M, Maltepe C, Navioz Y, Einarson A. Motherisk-PUQE (pregnancy-unique quantification of emesis and nausea) scoring system for nausea and vomiting of pregnancy. Am J Obstet Gynecol. 2002;186(5 Suppl):S228-31. doi: 10.1067/mob.2002.123054. PMID: 12011891.",
  ebrahimi:"Ebrahimi N, Maltepe C, Bournissen FG, Koren G. Nausea and vomiting of pregnancy: using the 24-hour Pregnancy-Unique Quantification of Emesis (PUQE-24) scale. J Obstet Gynaecol Can. 2009;31(9):803-807. doi: 10.1016/S1701-2163(16)34298-0. PMID: 19941704.",
  cox:"Cox JL, Holden JM, Sagovsky R. Detection of postnatal depression. Development of the 10-item Edinburgh Postnatal Depression Scale. Br J Psychiatry. 1987;150:782-6. doi: 10.1192/bjp.150.6.782. PMID: 3651732.",
  santos:"Santos IS, Matijasevich A, Tavares BF, Barros AJ, Botelho IP, Lapolli C, et al. Validation of the Edinburgh Postnatal Depression Scale (EPDS) in a sample of mothers from the 2004 Pelotas Birth Cohort Study. Cad Saude Publica. 2007;23(11):2577-88. doi: 10.1590/s0102-311x2007001100005. PMID: 17952250.",
  msar:"Brasil. Ministério da Saúde. Secretaria de Atenção Primária à Saúde. Manual de gestação de alto risco. Brasília: Ministério da Saúde; 2022."
};
const PAGE_BIB = {
  datacao:[['Critérios de redatação (DUM × US) e datação por reprodução assistida',['acog700']],['IG pelo CCN',['robinson']]],
  'outros-ig':[['DUM, US, DPP, FIV e concepção',['acog700']],['CCN — Robinson',['robinson']],['CCN — INTERGROWTH-21st',['ig21crl']],['Saco gestacional (SG)',['daya']],['Biometria fetal (BF)',['hadlock84']],['Diâmetro transverso do cerebelo (Cereb)',['rodsib','self22']],['Comprimento do pé (Pé)',['chatterjee','mercer']]],
  biometria:[['Percentis de DBP, CC, CA e CF',['hadlock84']],['Peso fetal estimado',['hadlock85']],['Percentil do peso fetal',['hadlock91']]],
  doppler:[['IP da artéria umbilical, da ACM e RCP',['ciobanu']],['IP médio das artérias uterinas',['gomez']],['Estadiamento da RCF',['bcnatal','figueras']],['Peso fetal e percentil (cartão de RCF)',['hadlock85','hadlock91']]],
  au:[['Curva CLAP / Ministério da Saúde',['fescina']],['INTERGROWTH-21st',['ig21sfh']]],
  glicemias:[['Metas glicêmicas na gestação',['sbd2026']]],
  imc:[['Classificação do IMC e ganho de peso gestacional',['kac','caderneta']]],
  bishop:[['Índice de Bishop',['bishop']]],
  puqe:[['PUQE-24',['koren','ebrahimi']]],
  edimburgo:[['EPDS',['cox','santos']]],
  biblioteca:[['Manual',['msar']]]
};
function bibItem(k){
  const t=escapeHTML(BIB[k]);
  return t.replace(/doi: (10\.\S+?)\.(?=\s|$)/,(m,d)=>`doi: <a href="https://doi.org/${d}" target="_blank" rel="noopener">${d}</a>.`)
          .replace(/PMID: (\d+)/,(m,d)=>`PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/${d}/" target="_blank" rel="noopener">${d}</a>`)
          .replace(/Disponível em: (https:\/\/\S+)/,(m,u)=>`Disponível em: <a href="${u}" target="_blank" rel="noopener">${u}</a>`);
}
function renderBib(){
  Object.entries(PAGE_BIB).forEach(([pg,groups])=>{
    const sec=$(pg); if(!sec) return;
    const box=document.createElement('div'); box.className='card bibbox';
    box.innerHTML=`<h2>Referências</h2>`+groups.map(([g,ks])=>`<div class="bibg"><b>${g}</b><ol>${ks.map(k=>`<li>${bibItem(k)}</li>`).join('')}</ol></div>`).join('');
    sec.appendChild(box);
  });
  const all=[...new Set(Object.values(PAGE_BIB).flatMap(g=>g.flatMap(x=>x[1])))];
  const sb=$('sobre-bib'); if(sb) sb.innerHTML=`<ol style="font-size:13px;padding-left:20px">${all.map(k=>`<li style="margin-bottom:4px;overflow-wrap:anywhere">${bibItem(k)}</li>`).join('')}</ol>`;
}

/* =====================================================================
   OUTROS MÉTODOS DE IG
   ===================================================================== */
const sq=(x)=>x*x, cu=(x)=>x*x*x;
/* Hadlock 1984 — IG (semanas) a partir de medidas em cm; DP em semanas */
const HAD_GA = {
  'DBP':        {f:m=>9.54+1.482*m.dbp+0.1676*sq(m.dbp), sd:1.36, tx:'9,54 + 1,482·DBP + 0,1676·DBP²'},
  'CC':         {f:m=>8.96+0.540*m.cc+0.0003*cu(m.cc), sd:1.23, tx:'8,96 + 0,540·CC + 0,0003·CC³'},
  'CA':         {f:m=>8.14+0.753*m.ca+0.0036*sq(m.ca), sd:1.31, tx:'8,14 + 0,753·CA + 0,0036·CA²'},
  'CF':         {f:m=>10.35+2.460*m.cf+0.170*sq(m.cf), sd:1.28, tx:'10,35 + 2,460·CF + 0,170·CF²'},
  'DBP+CC':     {f:m=>10.32+0.009*sq(m.cc)+1.32*m.dbp+0.00012*cu(m.cc), sd:1.21, tx:'10,32 + 0,009·CC² + 1,32·DBP + 0,00012·CC³'},
  'DBP+CA':     {f:m=>9.57+0.524*m.ca+0.122*sq(m.dbp), sd:1.18, tx:'9,57 + 0,524·CA + 0,122·DBP²'},
  'DBP+CF':     {f:m=>10.50+0.197*m.dbp*m.cf+0.95*m.cf+0.73*m.dbp, sd:1.10, tx:'10,50 + 0,197·DBP·CF + 0,95·CF + 0,73·DBP'},
  'CC+CA':      {f:m=>10.31+0.012*sq(m.cc)+0.385*m.ca, sd:1.15, tx:'10,31 + 0,012·CC² + 0,385·CA'},
  'CC+CF':      {f:m=>11.19+0.070*m.cc*m.cf+0.263*m.cc, sd:1.04, tx:'11,19 + 0,070·CC·CF + 0,263·CC'},
  'CA+CF':      {f:m=>10.47+0.442*m.ca+0.314*sq(m.cf)-0.0121*cu(m.cf), sd:1.11, tx:'10,47 + 0,442·CA + 0,314·CF² − 0,0121·CF³'},
  'DBP+CC+CA':  {f:m=>10.58+0.005*sq(m.cc)+0.3635*m.ca+0.02864*m.dbp*m.ca, sd:1.14, tx:'10,58 + 0,005·CC² + 0,3635·CA + 0,02864·DBP·CA'},
  'DBP+CC+CF':  {f:m=>11.38+0.070*m.cc*m.cf+0.98*m.dbp, sd:1.04, tx:'11,38 + 0,070·CC·CF + 0,98·DBP'},
  'DBP+CA+CF':  {f:m=>10.61+0.175*m.dbp*m.cf+0.297*m.ca+0.710*m.cf, sd:1.06, tx:'10,61 + 0,175·DBP·CF + 0,297·CA + 0,710·CF'},
  'CC+CA+CF':   {f:m=>10.33+0.031*m.cc*m.cf+0.361*m.cc+0.0298*m.ca*m.cf, sd:1.03, tx:'10,33 + 0,031·CC·CF + 0,361·CC + 0,0298·CA·CF'},
  'DBP+CC+CA+CF':{f:m=>10.85+0.060*m.cc*m.cf+0.67*m.dbp+0.168*m.ca, sd:1.02, tx:'10,85 + 0,060·CC·CF + 0,67·DBP + 0,168·CA'}
};
/* Comprimento do pé: p50 por semana (Chatterjee 2002), mm */
const FOOT_P50 = {15:20,16:22,17:25,18:27,19:30,20:32,21:35,22:37,23:40,24:42,25:45,26:48,27:50,28:53,29:55,30:58,31:60,32:63,33:65,34:68,35:70,36:73,37:75,38:78,39:80,40:83};
const FOOT_P5 = {15:14,16:17,17:19,18:22,19:24,20:27,21:29,22:32,23:35,24:37,25:40,26:42,27:45,28:47,29:50,30:52,31:55,32:57,33:60,34:62,35:65,36:67,37:70,38:72,39:75,40:77};
const FOOT_P95= {15:25,16:28,17:30,18:33,19:35,20:38,21:40,22:43,23:45,24:48,25:50,26:53,27:55,28:58,29:61,30:63,31:66,32:68,33:71,34:73,35:76,36:78,37:81,38:83,39:86,40:88};
function footGA(mm){ // → dias (interpolação linear do p50)
  const ws=Object.keys(FOOT_P50).map(Number);
  if(mm<FOOT_P50[15]||mm>FOOT_P50[40]) return null;
  for(let i=0;i<ws.length-1;i++){ const a=FOOT_P50[ws[i]], b=FOOT_P50[ws[i+1]]; if(mm>=a&&mm<=b) return Math.round((ws[i]+(mm-a)/(b-a))*7); }
  return null;
}
const ig21CRL=(mm)=>40.9041+3.21585*Math.sqrt(mm)+0.348956*mm;      // dias
const ig21CRLsd=(mm)=>2.39102+0.0193474*mm;                            // dias
const tcdGA=(mm)=>{ const c=mm/10; return 3.957113+8.154074*c-0.076187*c*c*c; }; // semanas

const FIELD_DATE=(id,lab)=>`<div class="f" style="max-width:230px"><label>${lab}</label><input type="date" id="${id}"></div>`;
const FIELD_NUM=(id,lab,unit,step='0.1')=>`<div class="f"><label>${lab}</label><div class="unit"><input type="number" id="${id}" step="${step}" inputmode="decimal"><span>${unit}</span></div></div>`;
const EXAM=(id)=>FIELD_DATE(id,'Data do exame');

const OIG = [
  {id:'dum', lab:'DUM', title:'Data da última menstruação',
   html:`<div class="row">${FIELD_DATE('o-dum','Data da última menstruação')}</div>`,
   calc(){ const d=dayOf('o-dum'); if(d===null) return null; return {start:d, tag:'DUM', cp:`DUM: ${fmtDate(d,false)}`}; },
   fx:`<b>IG</b> = data de referência − DUM. <b>DPP</b> = DUM + 280 dias (regra de Naegele: DUM + 7 dias − 3 meses + 1 ano).`},
  {id:'us', lab:'US', title:'Ultrassonografia (IG informada no laudo)',
   html:`<div class="row">${FIELD_DATE('o-us-dt','Data do US')}<div class="f sm"><label>semanas</label><input type="number" id="o-us-s" min="4" max="42" inputmode="numeric"></div><div class="f sm"><label>dias</label><input type="number" id="o-us-d" min="0" max="6" inputmode="numeric"></div></div>`,
   calc(){ const d=dayOf('o-us-dt'), g=gaDaysFrom('o-us-s','o-us-d'); if(d===null||g===null) return null; if(isNaN(g)) return {err:'Dias devem estar entre 0 e 6.'}; return {start:d-g, tag:'US', cp:`US: ${fmtDate(d,false)} com ${ga(g).short}`}; },
   fx:`<b>Início da gestação</b> = data do US − IG no US. <b>IG</b> = data de referência − início. <b>DPP</b> = início + 280 dias.`},
  {id:'dpp', lab:'DPP', title:'Data provável do parto conhecida',
   html:`<div class="row">${FIELD_DATE('o-dpp','DPP')}</div>`,
   calc(){ const d=dayOf('o-dpp'); if(d===null) return null; return {start:d-280, tag:'DPP', cp:`DPP informada: ${fmtDate(d,false)}`, nodpp:true}; },
   fx:`<b>IG</b> = 280 dias − (DPP − data de referência).`},
  {id:'fiv', lab:'FIV', title:'Fertilização in vitro / reprodução assistida',
   html:`<div class="row">${FIELD_DATE('o-fiv-dt','Data da transferência')}<div class="f" style="flex:0 1 auto"><label>Idade do embrião</label><div class="seg" id="o-fiv-e"><button data-v="2">D2</button><button data-v="3">D3</button><button data-v="5" class="on">D5</button><button data-v="6">D6</button></div></div></div>
     <div class="note">Para inseminação intrauterina ou punção ovocitária, use a aba Concep (data = dia 0).</div>`,
   calc(){ const d=dayOf('o-fiv-dt'); if(d===null) return null; const e=OIG_STATE.fivDay; return {start:d-(14+e), tag:'FIV', cp:`Transferência de embrião D${e} em ${fmtDate(d,false)}`}; },
   fx:`<b>Início (DUM equivalente)</b> = data da transferência − (14 + idade do embrião em dias). <b>DPP</b> = transferência + 266 − idade do embrião (D5: +261 dias; D3: +263 dias — ACOG).`,
   tb:()=>`<table><tr><th>Embrião</th><th>DUM equivalente</th><th>DPP</th></tr>${[2,3,5,6].map(e=>`<tr><td>D${e}</td><td>transf. − ${14+e} d</td><td>transf. + ${266-e} d</td></tr>`).join('')}</table>`},
  {id:'concep', lab:'Concep', title:'Data da concepção / ovulação / inseminação',
   html:`<div class="row">${FIELD_DATE('o-con','Data da concepção (ovulação, relação única, IIU ou punção)')}</div>`,
   calc(){ const d=dayOf('o-con'); if(d===null) return null; return {start:d-14, tag:'concepção', cp:`Concepção: ${fmtDate(d,false)}`}; },
   fx:`<b>Início (DUM equivalente)</b> = concepção − 14 dias. <b>DPP</b> = concepção + 266 dias.`},
  {id:'ccn', lab:'CCN', title:'Comprimento cabeça-nádega (Robinson e INTERGROWTH-21st)',
   html:`<div class="row">${EXAM('o-ccn-dt')}${FIELD_NUM('o-ccn','CCN','mm')}</div>`,
   calc(){ const d=dayOf('o-ccn-dt'), mm=num('o-ccn'); if(d===null||mm===null||mm<=0) return null;
     const r=Math.round(ccnDays(mm)), i=Math.round(ig21CRL(mm)); const w=[];
     if(mm>84) w.push('Robinson: CCN &gt; 84 mm, fora da faixa recomendada.');
     if(mm<15||mm>95) w.push('INTERGROWTH-21st: equação derivada para CCN de 15 a 95 mm.');
     return {multi:[{g:r,lab:'CCN (Robinson)',start:d-r},{g:i,lab:'CCN (INTERGROWTH-21st)',start:d-i,pm:`± ${Math.round(2*ig21CRLsd(mm))} dias (2 DP)`}],
       exam:d, meas:`CCN ${f1(mm)} mm`, warn:w}; },
   fx:`<b>Robinson & Fleming (1975):</b> IG (dias) = 8,052 × √CCN(mm) + 23,73.<br><b>INTERGROWTH-21st (2014):</b> IG (dias) = 40,9041 + 3,21585 × CCN<sup>0,5</sup> + 0,348956 × CCN; DP (dias) = 2,39102 + 0,0193474 × CCN.`,
   tb:()=>`<table><tr><th>CCN (mm)</th><th>Robinson</th><th>INTERGROWTH</th></tr>${[5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,84].map(m=>`<tr><td>${m}</td><td>${ga(Math.round(ccnDays(m))).short}</td><td>${ga(Math.round(ig21CRL(m))).short}</td></tr>`).join('')}</table>`},
  {id:'sg', lab:'SG', title:'Saco gestacional — diâmetro médio (antes de ver o embrião)',
   html:`<div class="row">${EXAM('o-sg-dt')}</div><div class="row">${FIELD_NUM('o-sg1','Diâmetro 1','mm')}${FIELD_NUM('o-sg2','Diâmetro 2','mm')}${FIELD_NUM('o-sg3','Diâmetro 3','mm')}</div><div class="note" style="margin-top:-4px">Informe os 3 diâmetros (o app calcula a média) ou só o diâmetro médio no 1º campo.</div>`,
   calc(){ const d=dayOf('o-sg-dt'); const v=['o-sg1','o-sg2','o-sg3'].map(num).filter(x=>x!==null&&x>0); if(d===null||!v.length) return null;
     const msd=v.length===3?(v[0]+v[1]+v[2])/3:v[0]; const g=Math.round(msd+30); const w=[];
     if(v.length===2) w.push('Com 2 diâmetros foi usado apenas o 1º. Informe os 3 ou só o diâmetro médio.');
     if(msd>25) w.push('Diâmetro médio &gt; 25 mm: método válido apenas antes da visualização do embrião — use o CCN.');
     return {multi:[{g,lab:'SG (Daya)',start:d-g}], exam:d, meas:`SG médio ${f1(msd)} mm${v.length===3?` (${v.map(f1).join(' × ')})`:''}`, warn:w}; },
   fx:`<b>Diâmetro médio do saco (DMSG)</b> = (D1 + D2 + D3) ÷ 3. <b>IG (dias)</b> = DMSG (mm) + 30. Crescimento médio do saco ≈ 1 mm/dia (Daya 1991: 0,9 mm/dia).`,
   tb:()=>`<table><tr><th>DMSG (mm)</th><th>IG</th></tr>${[2,4,6,8,10,12,14,16,18,20,22,25].map(m=>`<tr><td>${m}</td><td>${ga(m+30).short}</td></tr>`).join('')}</table>`},
  {id:'bf', lab:'BF', title:'Biometria fetal — Hadlock 1984 (DBP, CC, CA, CF)',
   html:`<div class="row">${EXAM('o-bf-dt')}</div><div class="row">${FIELD_NUM('o-bf-dbp','DBP','mm')}${FIELD_NUM('o-bf-cc','CC','mm')}${FIELD_NUM('o-bf-ca','CA','mm')}${FIELD_NUM('o-bf-cf','CF','mm')}</div>
     <div class="row"><button class="btn small" type="button" id="o-bf-go">Calcular</button><span class="note" style="margin:0;align-self:center">Usa a combinação com todas as medidas preenchidas (1, 2, 3 ou 4).</span></div>`,
   calc(){ const d=dayOf('o-bf-dt'); if(d===null) return null;
     const m={}, used=[]; [['dbp','DBP'],['cc','CC'],['ca','CA'],['cf','CF']].forEach(([k,n])=>{ const v=num('o-bf-'+k); if(v!==null&&v>0){ m[k]=v/10; used.push(n);} });
     if(!used.length) return null;
     const key=used.join('+'), eq=HAD_GA[key]; const wk=eq.f(m), g=Math.round(wk*7), pm=Math.round(2*eq.sd*7);
     const w=[]; if(wk<12||wk>42) w.push('Resultado fora da faixa de 12–42 semanas: confira as medidas (em mm).');
     w.push('Biometria no 2º/3º trimestre tem maior variabilidade; prefira a datação do 1º trimestre (ACOG).');
     return {multi:[{g,lab:`Biometria (${key})`,start:d-g,pm:`± ${ga(pm).short} (2 DP)`}], exam:d,
       meas:used.map(n=>`${n} ${f1(m[n.toLowerCase()]*10)}`).join(', ')+' mm',
       used:`<div class="bf-used">Medidas usadas: <b>${used.join(', ')}</b> · Fórmula: Hadlock 1984 (${key}) — IG (sem) = ${eq.tx} <span class="note">(medidas em cm)</span></div>`, warn:w}; },
   fx:`<b>Hadlock 1984</b> — IG em semanas; medidas em <b>cm</b>. O app usa a equação da combinação de todas as medidas preenchidas.<br><table style="margin-top:6px"><tr><th style="text-align:left">Combinação</th><th style="text-align:left">IG (semanas)</th><th>DP (sem)</th></tr>${Object.entries(HAD_GA).map(([k,e])=>`<tr><td style="text-align:left">${k}</td><td style="text-align:left"><code>${e.tx}</code></td><td>${f2(e.sd)}</td></tr>`).join('')}</table>`,
   tb:()=>`<table><tr><th>IG</th><th>DBP</th><th>CC</th><th>CA</th><th>CF</th></tr>${Array.from({length:27},(_,i)=>14+i).map(w=>`<tr><td>${w}s</td>${['dbp','cc','ca','cf'].map(k=>`<td>${f0(HAD[k].mean(w)*10)}</td>`).join('')}</tr>`).join('')}</table><div class="note">Valores médios (p50) de Hadlock em mm.</div>`},
  {id:'cereb', lab:'Cereb', title:'Diâmetro transverso do cerebelo (INTERGROWTH-21st)',
   html:`<div class="row">${EXAM('o-tcd-dt')}${FIELD_NUM('o-tcd','Diâmetro transverso do cerebelo','mm')}</div>`,
   calc(){ const d=dayOf('o-tcd-dt'), mm=num('o-tcd'); if(d===null||mm===null||mm<=0) return null;
     const wk=tcdGA(mm), g=Math.round(wk*7); const w=[]; if(wk<14||wk>40) w.push('Fora da faixa de 14–40 semanas do padrão.');
     const pi=wk<24?9:wk<31?12:13;
     return {multi:[{g,lab:'Cerebelo (INTERGROWTH-21st)',start:d-g,pm:`± ${pi} dias (IP 95%)`}], exam:d, meas:`DTC ${f1(mm)} mm`, warn:w}; },
   fx:`<b>INTERGROWTH-21st (Rodriguez-Sibaja 2021):</b> IG (semanas) = 3,957113 + 8,154074 × (DTC/10) − 0,076187 × (DTC/10)³, com DTC em mm. Intervalo de predição 95% ≈ ± 9 dias com 20 semanas, ± 12 com 28 e ± 13 com 34 semanas (Self 2022). Útil quando há alteração do polo cefálico ou de ossos longos (pouco afetado pela RCF).`,
   tb:()=>`<table><tr><th>DTC (mm)</th><th>IG</th></tr>${[14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52].map(m=>`<tr><td>${m}</td><td>${ga(Math.round(tcdGA(m)*7)).short}</td></tr>`).join('')}</table>`},
  {id:'pe', lab:'Pé', title:'Comprimento do pé fetal',
   html:`<div class="row">${EXAM('o-pe-dt')}${FIELD_NUM('o-pe','Comprimento do pé','mm')}</div>`,
   calc(){ const d=dayOf('o-pe-dt'), mm=num('o-pe'); if(d===null||mm===null||mm<=0) return null;
     const g=footGA(mm); if(g===null) return {err:`Comprimento do pé fora da tabela (${FOOT_P50[15]}–${FOOT_P50[40]} mm, 15–40 semanas).`};
     return {multi:[{g,lab:'Pé (Chatterjee)',start:d-g,pm:'± 2 semanas (p5–p95)'}], exam:d, meas:`pé ${f1(mm)} mm`, warn:['Método auxiliar — útil em displasias esqueléticas, hidrocefalia ou anencefalia, quando DBP/CC/CF não são confiáveis.']}; },
   fx:`IG obtida por interpolação linear do p50 da tabela de comprimento do pé (Chatterjee 2002, 15–40 semanas). Aproximação: IG (sem) ≈ 15 + (pé − 20) ÷ 2,52. Mercer 1987 validou o pé como preditor da IG (R² 0,98).`,
   tb:()=>`<table><tr><th>IG</th><th>p5</th><th>p50</th><th>p95</th></tr>${Object.keys(FOOT_P50).map(w=>`<tr><td>${w}s</td><td>${FOOT_P5[w]}</td><td>${FOOT_P50[w]}</td><td>${FOOT_P95[w]}</td></tr>`).join('')}</table><div class="note">Comprimento do pé em mm (Chatterjee 2002).</div>`}
];
const OIG_STATE={tab:'dum', fivDay:5};
function oigTab(id){
  OIG_STATE.tab=id;
  $('oig-tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===id));
  const m=OIG.find(x=>x.id===id);
  $('oig-body').innerHTML=`<h2>${m.title}</h2>`+m.html;
  const t=isoOf(todayDay());
  $('oig-body').querySelectorAll('input[type=date]').forEach(el=>{ if(/-dt$/.test(el.id)) el.value=t; });
  $('oig-body').querySelectorAll('input').forEach(el=>{ if(id==='bf') return; el.addEventListener('input',calcOIG); el.addEventListener('change',calcOIG); });
  if(id==='bf'){ $('o-bf-go').onclick=calcOIG; $('o-bf-dt').addEventListener('change',()=>{ if($('oig-res').classList.contains('show')) calcOIG(); });
    $('oig-body').querySelectorAll('input[type=number]').forEach(el=>el.addEventListener('keydown',e=>{ if(e.key==='Enter') calcOIG(); })); }
  if(id==='fiv'){ $('o-fiv-e').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===OIG_STATE.fivDay)); segmented('o-fiv-e',v=>{ OIG_STATE.fivDay=+v; calcOIG(); }); }
  $('oig-fxbtns').innerHTML=`<button class="btn ghost small" type="button" data-fx="f">ƒ Fórmula</button>`+(m.tb?`<button class="btn ghost small" type="button" data-fx="t">▦ Tabela</button>`:'');
  $('oig-fx-f').classList.remove('show'); $('oig-fx-t').classList.remove('show');
  $('oig-fx-f').innerHTML=m.fx; $('oig-fx-t').innerHTML=m.tb?m.tb():'';
  calcOIG();
}
function calcOIG(){
  const m=OIG.find(x=>x.id===OIG_STATE.tab), ref=dayOf('oig-ref');
  const r=m.calc();
  if(!r) return showRes('oig-res');
  if(r.err) return errRes('oig-res',r.err);
  if(ref===null) return errRes('oig-res','Informe a data de referência.');
  let html='', copy=[];
  const block=(start,lab,extraLine)=>{
    const g=ref-start; if(g<0) return {h:`<div class="alert warn" style="margin:0">A data de referência é anterior ao início da gestação (${lab}).</div>`,c:''};
    const w=g>44*7?`<div class="alert warn">IG acima de 44 semanas — confira as datas.</div>`:'';
    return {h:`<div class="ig-row sel" style="margin-bottom:8px"><b>${lab}</b> <span class="v">${ga(g).short}</span> <span class="d">em ${fmtDate(ref,false)} | DPP: ${fmtDate(start+280,false)}</span>${extraLine?`<div class="note" style="margin:2px 0 0">${extraLine}</div>`:''}</div>${w}`, g};
  };
  if(r.multi){
    if(r.used) html+=r.used;
    r.multi.forEach(x=>{ const b=block(x.start,`IG ${x.lab}`,`No exame (${fmtDate(r.exam,false)}): ${ga(x.g).short}${x.pm?' '+x.pm:''}`); html+=b.h;
      if(b.c!=='') copy.push(`IG ${x.lab}: ${ga(ref-x.start).short} | US: ${fmtDate(r.exam,false)} com ${r.meas} → ${ga(x.g).short}${x.pm?' '+x.pm.replace(/ \(.*\)/,''):''} | DPP: ${fmtDate(x.start+280,false)}`); });
    (r.warn||[]).forEach(w=>html+=`<div class="alert warn">${w}</div>`);
  } else {
    const b=block(r.start,`IG ${r.tag}`); html+=b.h;
    if(b.c!=='') copy.push(`IG ${r.tag}: ${ga(ref-r.start).short} | ${r.cp}${r.nodpp?'':` | DPP (${r.tag}): ${fmtDate(r.start+280,false)}`}`);
  }
  const st=r.multi?r.multi[0].start:r.start;
  if(ref-st>=0) html+=`<details style="margin-top:6px"><summary style="cursor:pointer;color:var(--g700);font-weight:600">Datas importantes</summary><dl class="kv" style="margin-top:8px;font-size:14px">${keyDates(st).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>`;
  showRes('oig-res',html,copy.length?copy.join('\n'):null);
}

/* =====================================================================
   GLICEMIAS PELA FOTO
   ===================================================================== */
const GP_PROMPT=`Leia a foto anexada da tabela de glicemias capilares (glicemia de ponta de dedo) de uma gestante e transcreva os valores exatamente como estão escritos, sem corrigir nem interpretar.

Responda SOMENTE com o bloco abaixo, sem nenhum comentário antes ou depois:

PERFIL GLICEMICO
POS-PRANDIAL: 1h
DATA;JEJUM;POS-CAFE;PRE-ALMOCO;POS-ALMOCO;PRE-JANTAR;POS-JANTAR;MADRUGADA
dd/mm/aaaa;valor;valor;valor;valor;valor;valor;valor

Regras:
1. Na linha POS-PRANDIAL escreva 1h ou 2h conforme o cabeçalho da tabela (ex.: "1 h após o café" = 1h; "2 h após" = 2h). Se não estiver indicado, escreva ?.
2. Uma linha por dia, na mesma ordem da tabela. Use ponto e vírgula entre os campos e mantenha sempre as 8 colunas.
3. Deixe o campo vazio quando não houver medida naquele horário.
4. Use apenas números inteiros em mg/dL. Se um valor estiver ilegível, escreva ?.
5. Se a data tiver só dia e mês, escreva dd/mm. Se a tabela tiver só o número do dia, complete com o mês e o ano do cabeçalho.
6. "Antes do café" corresponde a JEJUM. "Antes do almoço/jantar" = PRE-ALMOCO/PRE-JANTAR. Medidas de madrugada ou "3 h" = MADRUGADA.
7. Não inclua nome, prontuário ou qualquer outro dado da paciente.`;
const GP_COLS=[['jejum','Jejum','pre'],['poscafe','Pós-café','pos'],['prealmoco','Pré-almoço','pre'],['posalmoco','Pós-almoço','pos'],['prejantar','Pré-jantar','pre'],['posjantar','Pós-jantar','pos'],['madrugada','Madrugada','pre']];
let gpPP='1';
function gpParse(txt){
  const lines=String(txt).split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  const nk=(x)=>stripAcc(x.toLowerCase()).replace(/[^a-z]/g,'');
  let pp=null, header=null, rows=[], bad=0;
  lines.forEach(l=>{
    const n=nk(l);
    if(/^posprandial/.test(n)){ const m=l.match(/([12])\s*h/i); pp=m?m[1]:'?'; return; }
    const parts=l.split(/[;\t|]/).map(x=>x.trim());
    if(parts.length>1 && nk(parts[0])==='data'){ header=parts.map(nk); return; }
    if(header && parts.length>1){
      const dm=parts[0].match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
      const row={day:dm?mkDay(+dm[1],+dm[2],dm[3]):null, raw:parts[0], v:{}};
      header.forEach((h,i)=>{ if(i===0) return; const col=GP_COLS.find(c=>c[0]===h); if(!col) return; const t=(parts[i]||'').replace(',','.');
        if(t==='') return; if(/^\d{2,3}(\.\d)?$/.test(t)) row.v[col[0]]=Number(t); else bad++; });
      rows.push(row);
    }
  });
  return {pp,header,rows,bad};
}
function gpCalc(){
  const txt=$('gp-txt').value.trim();
  if(!txt) return showRes('gp-res');
  const P=gpParse(txt);
  if(!P.header) return errRes('gp-res','Não encontrei a linha de cabeçalho (DATA;JEJUM;…). Cole o texto exatamente como a IA respondeu.');
  if(P.pp==='1'||P.pp==='2'){ if(gpPP!==P.pp){ gpPP=P.pp; $('gp-pp').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===gpPP)); } }
  const from=dayOf('gp-from');
  let rows=P.rows, semData=rows.filter(r=>r.day===null).length;
  if(from!==null) rows=rows.filter(r=>r.day!==null&&r.day>=from);
  const lim=gpPP==='1'?140:120;
  const inT=(kind,v)=>kind==='pos'? v<lim : (v>65&&v<95);
  const st={}; GP_COLS.forEach(c=>st[c[0]]={n:0,ok:0,lo:0});
  rows.forEach(r=>GP_COLS.forEach(([k,,kind])=>{ const v=r.v[k]; if(v==null) return; st[k].n++; if(inT(kind,v)) st[k].ok++; else if(kind!=='pos'&&v<=65) st[k].lo++; }));
  let N=0,OK=0,LO=0; const tr=[], cp=[];
  GP_COLS.forEach(([k,lab,kind])=>{ const s=st[k]; if(!s.n) return; N+=s.n; OK+=s.ok; LO+=s.lo; const p=s.ok/s.n*100;
    tr.push(`<tr><td><b>${lab}</b> <span class="note">${kind==='pos'?`&lt; ${lim}`:'65–94'}</span></td><td>${s.ok}/${s.n}</td><td>${f1(p)}%</td><td><span class="tag ${p>=70?'ok':'bad'}">${p>=70?'≥ 70%':'&lt; 70%'}</span>${s.lo?` <span class="tag warn">${s.lo} ≤ 65</span>`:''}</td></tr>`);
    cp.push(`${lab} ${s.ok}/${s.n} (${f1(p)}%)`); });
  if(!N) return errRes('gp-res', from!==null?'Nenhuma medida a partir da data escolhida.':'Nenhum valor numérico encontrado.');
  const P_=OK/N*100, ok=P_>=70, dias=rows.length;
  const ds=rows.filter(r=>r.day!==null).map(r=>r.day); const per=ds.length?`${fmtDate(Math.min(...ds),false)} a ${fmtDate(Math.max(...ds),false)}`:'';
  let html=`<div class="big">${f1(P_)}% na meta</div><div style="margin:6px 0"><span class="tag ${ok?'ok':'bad'}">${ok?'Controle adequado (≥ 70%)':'Controle inadequado (&lt; 70%)'}</span></div>
    <div class="note" style="margin-top:0">${dias} dia${dias===1?'':'s'}${per?` (${per})`:''} · pós-prandial de ${gpPP} h</div>
    <table class="gl"><thead><tr><th>Horário</th><th>Na meta</th><th>%</th><th></th></tr></thead><tbody>${tr.join('')}<tr class="tot"><td>Total</td><td>${OK}/${N}</td><td>${f1(P_)}%</td><td></td></tr></tbody></table>`;
  if(LO) html+=`<div class="alert warn">${LO} medida${LO>1?'s':''} de jejum/pré-prandial/madrugada ≤ 65 mg/dL (abaixo da meta) — avaliar hipoglicemia.</div>`;
  if(P.pp!=='1'&&P.pp!=='2') html+=`<div class="alert warn">O texto não indica se o pós-prandial é de 1 h ou 2 h — confira o seletor (usado: ${gpPP} h).</div>`;
  if(P.bad) html+=`<div class="alert warn">${P.bad} valor${P.bad>1?'es':''} ilegíve${P.bad>1?'is':'l'} (?) ignorado${P.bad>1?'s':''}.</div>`;
  if(from!==null&&semData) html+=`<div class="alert warn">${semData} linha${semData>1?'s':''} sem data reconhecida ficou de fora do filtro.</div>`;
  const copy=`Perfil glicêmico${per?` ${per}`:''} (pós-prandial ${gpPP} h): ${cp.join('; ')}. Total ${OK}/${N} na meta (${f1(P_)}%) — ${ok?'controle adequado':'controle inadequado'} (meta ≥ 70%).`;
  showRes('gp-res',html,copy);
}

/* =====================================================================
   GANHO DE PESO GESTACIONAL — faixas do MS (Kac 2021)
   ===================================================================== */
const GW_BAND = { // [semana, mín, máx] ganho acumulado (kg)
  'Baixo peso':{pct:'P18–P34', pts:[[13,0.2,1.2],[27,5.6,7.2],[40,9.7,12.2]], cor:'#B9A3D9'},
  'Eutrofia':  {pct:'P10–P34', pts:[[13,-1.8,0.7],[27,3.1,6.3],[40,8.0,12.0]], cor:'#A9CBEA'},
  'Sobrepeso': {pct:'P18–P27', pts:[[13,-1.6,-0.05],[27,2.3,3.7],[40,7.0,9.0]], cor:'#F0B3C8'},
  'Obesidade': {pct:'P27–P38', pts:[[13,-1.6,0.05],[27,1.1,2.7],[40,5.0,7.2]], cor:'#F6C79B'}
};
function imcCat(imc){ return imc<18.5?'Baixo peso':imc<25?'Eutrofia':imc<30?'Sobrepeso':'Obesidade'; }
function gwBand(cat,g){ const p=GW_BAND[cat].pts; if(g<=13) return [p[0][1],p[0][2]];
  const [a,b]=g<=27?[p[0],p[1]]:[p[1],p[2]]; const t=(Math.min(g,40)-a[0])/(b[0]-a[0]); return [a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; }
function calcGW(){
  const p=num('imc-p'), h=num('imc-h'), gd=gaDaysFrom('gw-s','gw-d'), pa=num('gw-p');
  let cat=null; if(p!==null&&h!==null&&p>0&&h>=100&&h<=230) cat=imcCat(p/((h/100)**2));
  drawGW(cat, gd, (cat&&pa!==null)?pa-p:null);
  if(gd===null&&pa===null) return showRes('gw-res');
  if(!cat) return showRes('gw-res',`<div class="note" style="margin:0">Informe o peso pré-gestacional e a altura no cartão do IMC.</div>`);
  if(gd===null||pa===null) return showRes('gw-res',`<div class="note" style="margin:0">Informe a IG e o peso atual.</div>`);
  if(isNaN(gd)) return errRes('gw-res','Dias devem estar entre 0 e 6.');
  const g=gd/7; if(g<10) return showRes('gw-res',`<div class="note" style="margin:0">As curvas começam em 10 semanas.</div>`);
  const gn=pa-p, [lo,hi]=gwBand(cat,g);
  let cl,cls; if(gn<lo){cl='Abaixo da faixa recomendada';cls='warn';} else if(gn>hi){cl='Acima da faixa recomendada';cls='warn';} else {cl='Dentro da faixa recomendada';cls='ok';}
  const fx=(x)=>(x>=0?'+':'')+f1(x);
  let html=`<div class="big">Ganho ${fx(gn)} kg</div><div style="margin:6px 0"><span class="tag ${cls}">${cl}</span></div>
    <dl class="kv"><dt>IMC pré-gestacional</dt><dd>${cat} (faixa ${GW_BAND[cat].pct})</dd><dt>Faixa para ${ga(gd).short}</dt><dd>${fx(lo)} a ${fx(hi)} kg</dd><dt>Faixa até 40 semanas</dt><dd>${fx(GW_BAND[cat].pts[2][1])} a ${fx(GW_BAND[cat].pts[2][2])} kg</dd></dl>`;
  if(g>40) html+=`<div class="note">Acima de 40 semanas: comparado com a faixa de 40 semanas.</div>`;
  showRes('gw-res',html,`Ganho de peso gestacional: ${fx(gn)} kg com ${ga(gd).short} (peso pré ${f1(p)} kg → atual ${f1(pa)} kg; ${cat}) — ${cl.toLowerCase()} (${fx(lo)} a ${fx(hi)} kg; Kac 2021/MS).`);
}
function drawGW(cat, gd, gn){
  const el=$('gw-chart'); if(!el) return;
  if(!cat){ el.innerHTML=''; return; }
  const W=460,H=280,L=34,R=10,T=10,B=30, x0=10,x1=40, y0=-4, y1=Math.max(20, gn!==null?Math.ceil(gn+2):0);
  const X=g=>L+(g-x0)/(x1-x0)*(W-L-R), Y=v=>T+(1-(v-y0)/(y1-y0))*(H-T-B);
  let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" font-family="system-ui" font-size="10">`;
  for(let v=y0;v<=y1;v+=2){ s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v===0?'#B9C6BE':'#E3EAE6'}"/><text x="${L-5}" y="${Y(v)+3}" text-anchor="end" fill="#5B6B62">${v}</text>`; }
  for(let g=10;g<=40;g+=2) s+=`<text x="${X(g)}" y="${H-14}" text-anchor="middle" fill="#5B6B62">${g}</text>`;
  [13,27].forEach(g=>s+=`<line x1="${X(g)}" x2="${X(g)}" y1="${T}" y2="${H-B}" stroke="#D8E3DC" stroke-dasharray="3 3"/>`);
  s+=`<text x="${(W+L)/2}" y="${H-1}" text-anchor="middle" fill="#5B6B62">semanas</text><text x="4" y="${T+8}" fill="#5B6B62">kg</text>`;
  const gs=[]; for(let g=10;g<=40;g+=0.5) gs.push(g);
  const up=gs.map(g=>`${X(g)},${Y(gwBand(cat,g)[1])}`).join(' '), lo=gs.slice().reverse().map(g=>`${X(g)},${Y(gwBand(cat,g)[0])}`).join(' ');
  s+=`<polygon points="${up} ${lo}" fill="${GW_BAND[cat].cor}" opacity=".8"/><text x="${X(11)}" y="${T+12}" fill="#33423A" font-size="11" font-weight="600">${cat} · ${GW_BAND[cat].pct}</text>`;
  if(gd!==null&&!isNaN(gd)&&gn!==null){ const g=Math.min(40,gd/7); if(g>=10&&gn>=y0&&gn<=y1) s+=`<circle cx="${X(g)}" cy="${Y(gn)}" r="5.5" fill="#B42318" stroke="#fff" stroke-width="2"/>`; }
  el.innerHTML=s+`</svg>`;
}

/* =====================================================================
   INICIALIZAÇÃO
   ===================================================================== */
document.addEventListener('DOMContentLoaded',()=>{
  // outros métodos
  $('oig-tabs').innerHTML=OIG.map(m=>`<button type="button" data-v="${m.id}" title="${m.title}">${m.lab}</button>`).join('');
  $('oig-tabs').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) oigTab(b.dataset.v); });
  on(['oig-ref'],calcOIG);
  $('oig-clear').onclick=()=>{ $('oig-body').querySelectorAll('input[type=number]').forEach(i=>i.value=''); $('oig-body').querySelectorAll('input[type=date]').forEach(i=>{ i.value=/-dt$/.test(i.id)?isoOf(todayDay()):''; }); calcOIG(); };
  $('oig-fxbtns').addEventListener('click',e=>{ const b=e.target.closest('[data-fx]'); if(!b) return; const el=$('oig-fx-'+b.dataset.fx); el.classList.toggle('show'); });
  oigTab('dum');
  // glicemias
  $('gp-prompt').textContent=GP_PROMPT;
  $('gp-copyprompt').onclick=()=>copyText(GP_PROMPT);
  $('gp-showprompt').onclick=()=>$('gp-prompt').classList.toggle('show');
  $('gp-go').onclick=gpCalc;
  segmented('gp-pp',v=>{ gpPP=v; if($('gp-res').classList.contains('show')) gpCalc(); });
  $('gp-from').addEventListener('change',()=>{ if($('gp-txt').value.trim()) gpCalc(); });
  $('gp-clear').onclick=()=>{ $('gp-txt').value=''; $('gp-from').value=''; showRes('gp-res'); };
  // ganho de peso
  on(['gw-s','gw-d','gw-p'],calcGW); calcGW();
  renderBib();
});
