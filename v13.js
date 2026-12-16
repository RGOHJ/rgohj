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
  ciobanu:"Ciobanu A, Wright A, Syngelaki A, Wright D, Akolekar R, Nicolaides KH. Fetal Medicine Foundation reference ranges for umbilical artery and middle cerebral artery pulsatility index and cerebroplacental ratio. Ultrasound Obstet Gynecol. 2019;53(4):465-472. doi: 10.1002/uog.20157. PMID: 30353583.",
  gomez:"Gómez O, Figueras F, Fernández S, Bennasar M, Martínez JM, Puerto B, et al. Reference ranges for uterine artery mean pulsatility index at 11-41 weeks of gestation. Ultrasound Obstet Gynecol. 2008;32(2):128-32. doi: 10.1002/uog.5315. PMID: 18457355.",
  figueras:"Figueras F, Gratacós E. Update on the diagnosis and classification of fetal growth restriction and proposal of a stage-based management protocol. Fetal Diagn Ther. 2014;36(2):86-98. doi: 10.1159/000357592. PMID: 24457811.",
  bcnatal:"BCNatal – Fetal Medicine Barcelona (Hospital Clínic / Hospital Sant Joan de Déu). Protocolo: Defectos del crecimiento fetal. Atualização de 22/04/2026. Disponível em: https://fetalmedicinebarcelona.org",
  fescina:"Fescina RH, Quevedo C, Martell M, Nieto F, Schwarcz R. [Uterine height as a method of predicting fetal growth]. Bol Oficina Sanit Panam. 1984;96(5):377-86. PMID: 6233999.",
  ig21sfh:"Papageorghiou AT, Ohuma EO, Gravett MG, Hirst J, da Silveira MF, Lambert A, et al. International standards for symphysis-fundal height based on serial measurements from the Fetal Growth Longitudinal Study of the INTERGROWTH-21st Project: prospective cohort study in eight countries. BMJ. 2016;355:i5662. doi: 10.1136/bmj.i5662. PMID: 27821614.",
  kac:"Kac G, Carilho TRB, Rasmussen KM, Reichenheim ME, Farias DR, Hutcheon JA; Brazilian Maternal and Child Nutrition Consortium. Gestational weight gain charts: results from the Brazilian Maternal and Child Nutrition Consortium. Am J Clin Nutr. 2021;113(5):1351-1360. doi: 10.1093/ajcn/nqaa402. PMID: 33740055. PMCID: PMC8106749.",
  carrilho23:"Carrilho TRB, Hutcheon JA, Rasmussen KM, Reichenheim ME, Farias DR, Freitas-Costa NC, Kac G; Brazilian Maternal and Child Nutrition Consortium. Gestational weight gain according to the Brazilian charts and its association with maternal and infant adverse outcomes. Am J Clin Nutr. 2023;117(2):414-425. doi: 10.1016/j.ajcnut.2022.11.021. PMID: 36811564.",
  caderneta:"Brasil. Ministério da Saúde. Caderneta da Gestante — gráficos de acompanhamento do ganho de peso gestacional segundo o IMC pré-gestacional. Brasília: Ministério da Saúde; 2022.",
  sbd2026:"Zajdenverg L, et al. Diagnóstico e tratamento do diabetes na gestação. Diretriz Oficial da Sociedade Brasileira de Diabetes – Edição 2026. doi: 10.29327/5937145.2026-1.",
  bishop:"Bishop EH. Pelvic scoring for elective induction. Obstet Gynecol. 1964;24:266-8. PMID: 14199536.",
  koren:"Koren G, Boskovic R, Hard M, Maltepe C, Navioz Y, Einarson A. Motherisk-PUQE (pregnancy-unique quantification of emesis and nausea) scoring system for nausea and vomiting of pregnancy. Am J Obstet Gynecol. 2002;186(5 Suppl):S228-31. doi: 10.1067/mob.2002.123054. PMID: 12011891.",
  ebrahimi:"Ebrahimi N, Maltepe C, Bournissen FG, Koren G. Nausea and vomiting of pregnancy: using the 24-hour Pregnancy-Unique Quantification of Emesis (PUQE-24) scale. J Obstet Gynaecol Can. 2009;31(9):803-807. doi: 10.1016/S1701-2163(16)34298-0. PMID: 19941704.",
  cox:"Cox JL, Holden JM, Sagovsky R. Detection of postnatal depression. Development of the 10-item Edinburgh Postnatal Depression Scale. Br J Psychiatry. 1987;150:782-6. doi: 10.1192/bjp.150.6.782. PMID: 3651732.",
  santos:"Santos IS, Matijasevich A, Tavares BF, Barros AJ, Botelho IP, Lapolli C, et al. Validation of the Edinburgh Postnatal Depression Scale (EPDS) in a sample of mothers from the 2004 Pelotas Birth Cohort Study. Cad Saude Publica. 2007;23(11):2577-88. doi: 10.1590/s0102-311x2007001100005. PMID: 17952250.",
  rcog69:"Nelson-Piercy C, Dean C, Shehmar M, Gadsby R, O'Hara M, Hodson K, Nana M; Royal College of Obstetricians and Gynaecologists. The Management of Nausea and Vomiting in Pregnancy and Hyperemesis Gravidarum (Green-top Guideline No. 69). BJOG. 2024. doi: 10.1111/1471-0528.17739.",
  arduini:"Arduini D, Rizzo G. Normal values of Pulsatility Index from fetal vessels: a cross-sectional study on 1556 healthy fetuses. J Perinat Med. 1990;18(3):165-72. doi: 10.1515/jpme.1990.18.3.165. PMID: 2200862.",
  baschat:"Baschat AA, Gembruch U. The cerebroplacental Doppler ratio revisited. Ultrasound Obstet Gynecol. 2003;21(2):124-7. doi: 10.1002/uog.20. PMID: 12601831.",
  fmf18:"Nicolaides KH, Wright D, Syngelaki A, Wright A, Akolekar R. Fetal Medicine Foundation fetal and neonatal population weight charts. Ultrasound Obstet Gynecol. 2018;52(1):44-51. doi: 10.1002/uog.19073. PMID: 29696704.",
  figueras08:"Figueras F, Meler E, Iraola A, Eixarch E, Coll O, Figueras J, Francis A, Gratacos E, Gardosi J. Customized birthweight standards for a Spanish population. Eur J Obstet Gynecol Reprod Biol. 2008;136(1):20-4. doi: 10.1016/j.ejogrb.2006.12.015. PMID: 17287065.",
  gardosi95:"Gardosi J, Mongelli M, Wilcox M, Chang A. An adjustable fetal weight standard. Ultrasound Obstet Gynecol. 1995;6(3):168-74. doi: 10.1046/j.1469-0705.1995.06030168.x. PMID: 8521065.",
  gordijn16:"Gordijn SJ, Beune IM, Thilaganathan B, Papageorghiou A, Baschat AA, Baker PN, Silver RM, Wynia K, Ganzevoort W. Consensus definition of fetal growth restriction: a Delphi procedure. Ultrasound Obstet Gynecol. 2016;48(3):333-9. doi: 10.1002/uog.15884. PMID: 26909664.",
  isuog20:"Lees CC, Stampalija T, Baschat A, da Silva Costa F, Ferrazzi E, Figueras F, Hecher K, Kingdom J, Poon LC, Salomon LJ, Unterscheider J. ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction. Ultrasound Obstet Gynecol. 2020;56(2):298-312. doi: 10.1002/uog.22134. PMID: 32738107.",
  smfm52:"Society for Maternal-Fetal Medicine (SMFM); Martins JG, Biggio JR, Abuhamad A. Society for Maternal-Fetal Medicine Consult Series #52: Diagnosis and management of fetal growth restriction. Am J Obstet Gynecol. 2020;223(4):B2-B17. doi: 10.1016/j.ajog.2020.05.010.",
  msar:"Brasil. Ministério da Saúde. Secretaria de Atenção Primária à Saúde. Manual de gestação de alto risco. Brasília: Ministério da Saúde; 2022."
};
const PAGE_BIB = {
  datacao:[['Critérios de redatação (DUM × US) e datação por reprodução assistida',['acog700']],['IG pelo CCN',['robinson']]],
  'outros-ig':[['DUM, US, DPP, FIV e concepção',['acog700']],['CCN — Robinson',['robinson']],['CCN — INTERGROWTH-21st',['ig21crl']],['Saco gestacional (SG)',['daya']],['Biometria fetal (BF)',['hadlock84']]],
  'pct-peso-ca':[['Percentil do peso fetal',['hadlock91']],['Percentil da circunferência abdominal',['hadlock84']]],
  biometria:[['Percentis de DBP, CC, CA e CF',['hadlock84']],['Peso fetal estimado',['hadlock85']],['Percentil do peso fetal',['hadlock91']]],
  doppler:[['IP da artéria umbilical, da ACM e RCP (cartões principais)',['ciobanu']],['IP médio das artérias uterinas',['gomez']],['Estadiamento da RCF',['bcnatal','figueras']],['Peso fetal e percentil (cartão de RCF)',['hadlock85','hadlock91']],
    ['Classificação por instituição — Barcelona (BCNatal)',['bcnatal','figueras08','gardosi95','arduini','baschat','gomez']],['Classificação por instituição — FMF',['fmf18','ciobanu','gordijn16']],
    ['Classificação por instituição — SMFM/ACOG',['smfm52','hadlock91','hadlock84']],['Classificação por instituição — ISUOG (Delphi)',['isuog20','gordijn16']]],
  au:[['Curva CLAP / Ministério da Saúde',['fescina']],['INTERGROWTH-21st',['ig21sfh']]],
  glicemias:[['Metas glicêmicas na gestação',['sbd2026']]],
  imc:[['Curvas de ganho de peso gestacional',['kac']],['Faixas de ganho recomendado',['carrilho23','caderneta']]],
  bishop:[['Índice de Bishop',['bishop']]],
  puqe:[['PUQE-24 (pontos de corte: ≤ 6 leve, 7–12 moderada, ≥ 13 grave)',['koren','ebrahimi','rcog69']]],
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
  'CF':         {f:m=>10.35+2.460*m.cf+0.170*sq(m.cf), sd:1.28, tx:'10,35 + 2,460·CF + 0,170·CF²'},
  'DBP+CC':     {f:m=>10.32+0.009*sq(m.cc)+1.32*m.dbp+0.00012*cu(m.cc), sd:1.21, tx:'10,32 + 0,009·CC² + 1,32·DBP + 0,00012·CC³'},
  'DBP+CA':     {f:m=>9.57+0.524*m.ca+0.122*sq(m.dbp), sd:1.18, tx:'9,57 + 0,524·CA + 0,122·DBP²'},
  'DBP+CF':     {f:m=>10.50+0.197*m.dbp*m.cf+0.95*m.cf+0.73*m.dbp, sd:1.10, tx:'10,50 + 0,197·DBP·CF + 0,95·CF + 0,73·DBP'},
  'CC+CA':      {f:m=>10.31+0.012*sq(m.cc)+0.385*m.ca, sd:1.15, tx:'10,31 + 0,012·CC² + 0,385·CA'},
  'CC+CF':      {f:m=>11.19+0.070*m.cc*m.cf+0.263*m.cc, sd:1.04, tx:'11,19 + 0,070·CC·CF + 0,263·CC'},
  'DBP+CC+CF':  {f:m=>11.38+0.070*m.cc*m.cf+0.98*m.dbp, sd:1.04, tx:'11,38 + 0,070·CC·CF + 0,98·DBP'},
  'DBP+CA+CF':  {f:m=>10.61+0.175*m.dbp*m.cf+0.297*m.ca+0.710*m.cf, sd:1.06, tx:'10,61 + 0,175·DBP·CF + 0,297·CA + 0,710·CF'},
};
const ig21CRL=(mm)=>40.9041+3.21585*Math.sqrt(mm)+0.348956*mm;      // dias
const ig21CRLsd=(mm)=>2.39102+0.0193474*mm;                            // dias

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
     if(mm>95) w.push('INTERGROWTH-21st: equação derivada para CCN de 15 a 95 mm.');
     const mult=[{g:r,lab:'CCN (Robinson)',start:d-r}];
     if(mm>=15) mult.push({g:i,lab:'CCN (INTERGROWTH-21st)',start:d-i,pm:`± ${Math.round(2*ig21CRLsd(mm))} dias (2 DP)`});
     else w.push('INTERGROWTH-21st não calculado: válido a partir de 15 mm de CCN (abaixo disso superestima a IG).');
     return {multi:mult,
       exam:d, meas:`CCN ${f1(mm)} mm`, warn:w}; },
   fx:`<b>Robinson & Fleming (1975):</b> IG (dias) = 8,052 × √CCN(mm) + 23,73.<br><b>INTERGROWTH-21st (2014):</b> IG (dias) = 40,9041 + 3,21585 × CCN<sup>0,5</sup> + 0,348956 × CCN; DP (dias) = 2,39102 + 0,0193474 × CCN.`,
   tb:()=>`<table><tr><th>CCN (mm)</th><th>Robinson</th><th>INTERGROWTH</th></tr>${[5,10].map(m=>`<tr><td>${m}</td><td>${ga(Math.round(ccnDays(m))).short}</td><td>—</td></tr>`).join('')}${[15,20,25,30,35,40,45,50,55,60,65,70,75,80,84].map(m=>`<tr><td>${m}</td><td>${ga(Math.round(ccnDays(m))).short}</td><td>${ga(Math.round(ig21CRL(m))).short}</td></tr>`).join('')}</table>`},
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
     <div class="row"><button class="btn small" type="button" id="o-bf-go">Calcular</button><span class="note" style="margin:0;align-self:center">Usa a combinação com referência que tiver mais medidas: CF · DBP+CC · DBP+CA · DBP+CF · CC+CA · CC+CF · DBP+CC+CF · DBP+CA+CF.</span></div>`,
   calc(){ const d=dayOf('o-bf-dt'); if(d===null) return null;
     const m={}, used=[]; [['dbp','DBP'],['cc','CC'],['ca','CA'],['cf','CF']].forEach(([k,n])=>{ const v=num('o-bf-'+k); if(v!==null&&v>0){ m[k]=v/10; used.push(n);} });
     if(!used.length) return null;
     // combinações com equação conferida em fonte: escolhe a de mais medidas (empate → menor DP)
     const cands=Object.keys(HAD_GA).filter(k=>k.split('+').every(n=>used.includes(n)));
     if(!cands.length) return {err:`Sem equação de referência para ${used.join(' + ')}. Combinações disponíveis: ${Object.keys(HAD_GA).join(' · ')}.`};
     const nmax=Math.max(...cands.map(k=>k.split('+').length));
     const key=cands.filter(k=>k.split('+').length===nmax).sort((a,b)=>HAD_GA[a].sd-HAD_GA[b].sd)[0], eq=HAD_GA[key];
     const wk=eq.f(m), g=Math.round(wk*7), pm=Math.round(2*eq.sd*7);
     const w=[]; if(wk<12||wk>42) w.push('Resultado fora da faixa de 12–42 semanas: confira as medidas (em mm).');
     const nao=used.filter(n=>!key.split('+').includes(n));
     if(nao.length) w.unshift(`Não usada(s): ${nao.join(', ')} — não há equação de referência que inclua todas as medidas informadas.`);
     w.push('Biometria no 2º/3º trimestre tem maior variabilidade; prefira a datação do 1º trimestre (ACOG).');
     return {multi:[{g,lab:`Biometria (${key})`,start:d-g,pm:`± ${ga(pm).short} (2 DP)`}], exam:d,
       meas:key.split('+').map(n=>`${n} ${f1(m[n.toLowerCase()]*10)}`).join(', ')+' mm',
       used:`<div class="bf-used">Medidas usadas: <b>${key.split('+').join(', ')}</b> · Fórmula: Hadlock 1984 (${key}) — IG (sem) = ${eq.tx} <span class="note">(medidas em cm)</span></div>`, warn:w}; },
   fx:`<b>Hadlock 1984</b> — IG em semanas; medidas em <b>cm</b>. Só estão disponíveis as combinações com equação conferida em fonte. O app usa a de maior número de medidas preenchidas (empate: menor DP).<br><table style="margin-top:6px"><tr><th style="text-align:left">Combinação</th><th style="text-align:left">IG (semanas)</th><th>DP (sem)</th></tr>${Object.entries(HAD_GA).map(([k,e])=>`<tr><td style="text-align:left">${k}</td><td style="text-align:left"><code>${e.tx}</code></td><td>${f2(e.sd)}</td></tr>`).join('')}</table>`,
   tb:()=>`<table><tr><th>IG</th><th>DBP</th><th>CC</th><th>CA</th><th>CF</th></tr>${Array.from({length:27},(_,i)=>14+i).map(w=>`<tr><td>${w}s</td>${['dbp','cc','ca','cf'].map(k=>`<td>${f0(HAD[k].mean(w)*10)}</td>`).join('')}</tr>`).join('')}</table><div class="note">Valores médios (p50) de Hadlock em mm.</div>`}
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
  let t=String(txt).replace(/[\u00a0\u200b\ufeff]/g,' ').replace(/[`*]/g,'');
  t=t.replace(/\s*(DATA\s*[;|\t])/i,'\n$1').replace(/\s+(POS-?PRANDIAL\s*:)/i,'\n$1');
  t=t.replace(/[ \t]+(?=\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\s*[;|\t])/g,'\n');   // linhas grudadas
  const lines=t.split(/\r\n|\r|\n|\u2028|\u2029/).map(l=>l.trim()).filter(Boolean);
  const nk=(x)=>stripAcc(x.toLowerCase()).replace(/[^a-z]/g,'');
  let pp=null, header=null, rows=[], bad=0;
  lines.forEach(l=>{
    const n=nk(l);
    if(/^posprandial/.test(n)){ const m=l.match(/([12])\s*h/i); pp=m?m[1]:'?'; return; }
    let parts=l.split(/[;\t|]/).map(x=>x.trim());
    if(/^\|/.test(l)){ parts=parts.slice(1); if(parts.length&&parts[parts.length-1]==='') parts.pop(); }
    if(parts.every(x=>/^:?-+:?$/.test(x)||x==='')) return;   // separador de tabela markdown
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
const GW_BAND = { // faixa recomendada (percentis) — Carrilho/Kac, adotada pelo MS
  'Baixo peso':{pct:[18,34], cor:'#C9B5E6', tot:'9,7 a 12,2'},
  'Eutrofia':  {pct:[10,34], cor:'#B4D3EE', tot:'8,0 a 12,0'},
  'Sobrepeso': {pct:[18,27], cor:'#F4BDD0', tot:'7,0 a 9,0'},
  'Obesidade': {pct:[27,38], cor:'#F8CFA5', tot:'5,0 a 7,2'}
};
function imcCat(imc){ return imc<18.5?'Baixo peso':imc<25?'Eutrofia':imc<30?'Sobrepeso':'Obesidade'; }
function normInv(p){ // Acklam
  const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],
        b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],
        c=[-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],
        d=[0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416], pl=0.02425;
  if(p<pl){ const q=Math.sqrt(-2*Math.log(p)); return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  if(p>1-pl){ const q=Math.sqrt(-2*Math.log(1-p)); return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  const q=p-0.5, r=q*q; return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
}
const KAC_Z = KAC_P.map(normInv);
function kacCol(cat,g){ g=Math.max(10,Math.min(40,g)); const i=Math.min(29,Math.floor(g-10)), t=g-10-i, A=KAC[cat][i], B=KAC[cat][i+1]; return A.map((v,k)=>v+(B[k]-v)*t); }
function kacQ(cat,g,p){ const col=kacCol(cat,g), z=normInv(p/100);
  for(let k=0;k<KAC_Z.length-1;k++) if(z<=KAC_Z[k+1]||k===KAC_Z.length-2){ const t=(z-KAC_Z[k])/(KAC_Z[k+1]-KAC_Z[k]); return col[k]+(col[k+1]-col[k])*t; } }
function kacPct(cat,g,y){ const col=kacCol(cat,g);
  if(y<col[0]) return 0.5; if(y>col[col.length-1]) return 99.5;
  for(let k=0;k<col.length-1;k++) if(y<=col[k+1]){ const t=col[k+1]===col[k]?0:(y-col[k])/(col[k+1]-col[k]); return normCdf(KAC_Z[k]+(KAC_Z[k+1]-KAC_Z[k])*t)*100; } }
function calcGW(){
  const p=num('imc-p'), h=num('imc-h'), gd=gaDaysFrom('gw-s','gw-d'), pa=num('gw-p');
  let cat=null; if(p!==null&&h!==null&&p>0&&h>=100&&h<=230) cat=imcCat(p/((h/100)**2));
  drawGW(cat, gd, (cat&&pa!==null)?pa-p:null);
  if(gd===null&&pa===null) return showRes('gw-res');
  if(!cat) return showRes('gw-res',`<div class="note" style="margin:0">Informe o peso pré-gestacional e a altura no cartão do IMC.</div>`);
  if(gd===null||pa===null) return showRes('gw-res',`<div class="note" style="margin:0">Informe a IG e o peso atual.</div>`);
  if(isNaN(gd)) return errRes('gw-res','Dias devem estar entre 0 e 6.');
  const g=gd/7; if(g<10) return showRes('gw-res',`<div class="note" style="margin:0">As curvas começam em 10 semanas.</div>`);
  const gc=Math.min(40,g), gn=pa-p, [pl,ph]=GW_BAND[cat].pct, lo=kacQ(cat,gc,pl), hi=kacQ(cat,gc,ph), pc=kacPct(cat,gc,gn);
  let cl,cls; if(gn<lo){cl='Ganho insuficiente (abaixo da faixa recomendada)';cls='warn';} else if(gn>hi){cl='Ganho excessivo (acima da faixa recomendada)';cls='warn';} else {cl='Ganho adequado (dentro da faixa recomendada)';cls='ok';}
  const fx=(x)=>(x>=0?'+':'')+f1(x);
  let html=`<div class="big">Ganho ${fx(gn)} kg · ${pctLabel(pc)}</div><div style="margin:6px 0"><span class="tag ${cls}">${cl}</span></div>
    <dl class="kv"><dt>IMC pré-gestacional</dt><dd>${cat}</dd><dt>Ganho recomendado até agora</dt><dd>${fx(lo)} a ${fx(hi)} kg (com ${ga(gd).short})</dd><dt>Ganho recomendado até 40 sem</dt><dd>${GW_BAND[cat].tot} kg</dd><dt>Mediana da curva (P50)</dt><dd>${fx(kacQ(cat,gc,50))} kg</dd></dl>
    <div class="note">A faixa recomendada é o ganho associado ao menor risco de PIG, GIG e prematuridade (Carrilho 2023), adotado pelo Ministério da Saúde. Para ${cat.toLowerCase()}, ela corresponde aos percentis P${pl} a P${ph} da curva — por isso não é centrada na mediana.</div>`;
  if(g>40) html+=`<div class="note">Acima de 40 semanas: comparado com a curva de 40 semanas.</div>`;
  showRes('gw-res',html,`Ganho de peso gestacional: ${fx(gn)} kg com ${ga(gd).short} (${pctLabel(pc)}; peso pré ${f1(p)} kg → atual ${f1(pa)} kg; IMC pré: ${cat}) — ${cl.toLowerCase()}; faixa recomendada ${fx(lo)} a ${fx(hi)} kg (Kac 2021/MS).`);
}
function drawGW(cat, gd, gn){
  const el=$('gw-chart'); if(!el) return;
  if(!cat){ el.innerHTML=''; return; }
  const gs=[]; for(let g=10;g<=40;g+=0.5) gs.push(g);
  const q=(pp)=>gs.map(g=>kacQ(cat,g,pp));
  const P10=q(10),P50=q(50),P90=q(90),[pl,ph]=GW_BAND[cat].pct,BL=q(pl),BH=q(ph);
  let y0=Math.floor(Math.min(...P10, gn!==null?gn:0)/2)*2-2, y1=Math.ceil(Math.max(...P90, gn!==null?gn:0)/2)*2+2;
  const W=460,H=300,L=34,R=34,T=10,B=30, x0=10,x1=40;
  const X=g=>L+(g-x0)/(x1-x0)*(W-L-R), Y=v=>T+(1-(v-y0)/(y1-y0))*(H-T-B);
  let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" font-family="system-ui" font-size="10">`;
  for(let v=y0;v<=y1;v+=2){ s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v===0?'#B9C6BE':'#E3EAE6'}"/><text x="${L-5}" y="${Y(v)+3}" text-anchor="end" fill="#5B6B62">${v}</text>`; }
  for(let g=10;g<=40;g+=2) s+=`<text x="${X(g)}" y="${H-14}" text-anchor="middle" fill="#5B6B62">${g}</text>`;
  [13,27].forEach(g=>s+=`<line x1="${X(g)}" x2="${X(g)}" y1="${T}" y2="${H-B}" stroke="#D8E3DC" stroke-dasharray="3 3"/>`);
  s+=`<text x="${(W+L-R)/2}" y="${H-1}" text-anchor="middle" fill="#5B6B62">semanas</text><text x="4" y="${T+8}" fill="#5B6B62">kg</text>`;
  const pts=(arr)=>gs.map((g,i)=>`${X(g)},${Y(arr[i])}`).join(' ');
  s+=`<polygon points="${pts(BH)} ${gs.slice().reverse().map((g,i)=>`${X(g)},${Y(BL[gs.length-1-i])}`).join(' ')}" fill="${GW_BAND[cat].cor}" opacity=".85"/>`;
  s+=`<polyline points="${pts(P10)}" fill="none" stroke="#7A8C82" stroke-dasharray="4 3"/><polyline points="${pts(P90)}" fill="none" stroke="#7A8C82" stroke-dasharray="4 3"/><polyline points="${pts(P50)}" fill="none" stroke="#33423A" stroke-width="1.5"/>`;
  const lab=(arr,t)=>`<text x="${X(40)+3}" y="${Y(arr[arr.length-1])+3}" fill="#33423A" font-size="9.5">${t}</text>`;
  s+=lab(P90,'P90')+lab(P50,'P50')+lab(P10,'P10');
  s+=`<text x="${X(10.5)}" y="${T+12}" fill="#33423A" font-size="11" font-weight="600">${cat} · faixa colorida = ganho recomendado</text>`;
  if(gd!==null&&!isNaN(gd)&&gn!==null){ const g=Math.min(40,gd/7); if(g>=10) s+=`<circle cx="${X(g)}" cy="${Y(gn)}" r="5.5" fill="#B42318" stroke="#fff" stroke-width="2"/>`; }
  el.innerHTML=s+`</svg>`;
}

/* =====================================================================
   PERCENTIL PESO CA
   ===================================================================== */
function calcPC(){
  const gd=gaDaysFrom('pc-s','pc-d'), pfe=num('pc-pfe'), ca=num('pc-ca'), cp=[];
  const out=(id,p,isW)=>{ const sh=p<3?['< p3','bad']:p<10?['< p10','warn']:p>97?['> p97','bad']:p>90?['> p90','warn']:['Adequado','ok'];
    if(isW) sh[0]= p<3?'PIG < p3': p<10?'PIG': p>90?'GIG':'AIG';
    $(id).innerHTML=`${pctLabel(p)} <span class="tag ${sh[1]}">${sh[0]}</span>`; return pctLabel(p); };
  $('pc-pfe-o').innerHTML=''; $('pc-ca-o').innerHTML='';
  const ok=gd!==null&&!isNaN(gd);
  if(gd!==null&&isNaN(gd)) $('pc-pfe-o').innerHTML='<span class="note">Dias: 0 a 6</span>';
  if(ok){ const g=gd/7;
    if(pfe!==null&&pfe>0){ const m=efwMean1991(g); cp.push(`PFE ${f0(pfe)} g (${out('pc-pfe-o',normCdf((pfe-m)/(0.127*m))*100,true)})`); }
    if(ca!==null&&ca>0){ const m=HAD.ca.mean(g)*10; cp.push(`CA ${f1(ca)} mm (${out('pc-ca-o',normCdf((ca-m)/(HAD.ca.sd*10))*100,false)})`); } }
  const txt=cp.length?`IG ${ga(gd).short}: ${cp.join('; ')} — Hadlock.`:'';
  $('pc-copy').style.display=txt?'':'none'; $('pc-copy').onclick=()=>copyText(txt);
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
  on(['pc-s','pc-d','pc-pfe','pc-ca'],calcPC);
  $('pc-clear').onclick=()=>{ ['pc-s','pc-d','pc-pfe','pc-ca'].forEach(i=>$(i).value=''); calcPC(); };
  renderBib();
});

/* =====================================================================
   CLASSIFICAÇÃO POR INSTITUIÇÃO (Doppler / RCF)
   ===================================================================== */
let INST={tab:null, sex:''};
const zP=(z)=>normCdf(z)*100;
/* BCNatal — fórmulas da calculadora oficial (fetalmedicinebarcelona.org/calc, calc.js), conferidas em dez/2026 */
function bcnUA(gd,v){ const g=gd/7, m=3.55219-0.13558*g+0.00174*g*g, sd=0.299; return {p:zP((v-m)/sd), tx:`BCNatal (Arduini): média ${f2(m)}, p95 ${f2(m+1.6449*sd)}`}; }
function bcnMCA(gd,v){ const g=gd/7, m=-2.7317+0.3335*g-0.0058*g*g, sd=-0.88005+0.08182*g-0.00133*g*g; return {p:zP((v-m)/sd), tx:`BCNatal (Baschat): média ${f2(m)}, p5 ${f2(m-1.6449*sd)}`}; }
function bcnCPR(gd,v){ const g=gd/7, m=-4.0636+0.383*g-0.0059*g*g, sd=-0.9664+0.09027*g-0.0014*g*g; return {p:zP((v-m)/sd), tx:`BCNatal (Baschat): média ${f2(m)}, p5 ${f2(m-1.6449*sd)}`}; }
function bcnUtA(gd,v){ const m=1.39-0.012*gd+1.98e-5*gd*gd, sd=0.272-0.000259*gd; return {p:zP((Math.log(v)-m)/sd), tx:`BCNatal (Gómez): p95 ${f2(Math.exp(m+1.6449*sd))}`}; }
function bcnEFW(gd,v,fem){ const g=gd/7, T=3431.640+(fem?-103.056:0), pr=2.991-0.3185*g+0.01094*g*g-0.0001055*g*g*g, p50=T*pr, s=(p50-0.86*p50)/1.28, adj=v-(69.906-0.023*v);
  return {p:zP((adj-p50)/s), tx:`BCNatal (Figueras/Gardosi, ${fem?'feminino':'masculino'}): p10 ${f0(0.86*p50)} g · p50 ${f0(p50)} g`}; }
const bcnLab=(p)=>p<1?'< p1':p>99?'> p99':'p'+Math.round(p);
function arduiniUA(gd,v){ const w=Math.max(20,Math.min(42,Math.floor(gd/7))), r=ARDUINI_UA[w], sd=(r[2]-r[0])/(2*1.6449); return {p:zP((v-r[1])/sd), ref:r, tx:`Arduini 1990 (${w} sem): p5 ${f2(r[0])} · p50 ${f2(r[1])} · p95 ${f2(r[2])}`}; }
function baschatP(gd,v,k){ const w=Math.max(20,Math.min(40,Math.floor(gd/7))), r=BASCHAT[w], m=r[k*2], sd=r[k*2+1]; return {p:zP((v-m)/sd), tx:`Baschat 2003 (${w} sem): média ${f2(m)} ± ${f2(sd)} (p5 ${f2(m-1.6449*sd)})`}; }
function fmfDopP(gd,v,i){ const r=dopRef(gd,i); return {p:zP((L10(v)-L10(r.p50))/r.sd), tx:`FMF 2019: p5 ${f2(r.p5)} · p50 ${f2(r.p50)} · p95 ${f2(r.p95)}`}; }
function gomezP(gd,v){ const r=utaRef(gd); return {p:zP((Math.log(v)-Math.log(r.p50))/r.sd), tx:`Gómez 2008: p95 ${f2(r.p95)}`}; }
function hadEFWP(gd,v){ const m=efwMean1991(gd/7); return {p:zP((v-m)/(0.127*m)), tx:`Hadlock 1991: p10 ${f0(m*(1-1.2816*0.127))} g · p50 ${f0(m)} g`}; }
function hadACP(gd,v){ const m=HAD.ca.mean(gd/7)*10; return {p:zP((v-m)/(HAD.ca.sd*10)), tx:`Hadlock 1984: p10 ${f0(m-1.2816*13.4)} mm · p50 ${f0(m)} mm`}; }
const FMF_Z=FMF_EFW_P.map(p=>normInv(p/100));
function fmfEFWP(gd,v){ const wf=(gd-3)/7; const a=Math.max(20,Math.min(40,Math.floor(wf))), t=Math.max(0,Math.min(1,wf-a)), A=FMF_EFW[a], B=FMF_EFW[a+1];
  const col=A.map((x,i)=>Math.exp(Math.log(x)+(Math.log(B[i])-Math.log(x))*t)), lv=Math.log(v), lc=col.map(Math.log); let z;
  if(lv<=lc[1]) z=FMF_Z[0]+(lv-lc[0])*(FMF_Z[1]-FMF_Z[0])/(lc[1]-lc[0]);
  else if(lv>=lc[7]) z=FMF_Z[7]+(lv-lc[7])*(FMF_Z[8]-FMF_Z[7])/(lc[8]-lc[7]);
  else for(let k=0;k<8;k++) if(lv<=lc[k+1]){ z=FMF_Z[k]+(lv-lc[k])*(FMF_Z[k+1]-FMF_Z[k])/(lc[k+1]-lc[k]); break; }
  return {p:zP(z), tx:`FMF 2018: p10 ${f0(col[2])} g · p50 ${f0(col[4])} g`, out:(gd<143||gd>290)}; }
function bcnEFWP(gd,v,sex){ const g=gd/7, T=3269.47+(sex==='M'?51.79:sex==='F'?-51.79:0), pr=(299.1-31.85*g+1.094*g*g-0.01055*g*g*g)/100, m=T*pr;
  return {p:zP((v-m)/(0.11*m)), tx:`Figueras/Gardosi: p10 ${f0(m*(1-1.2816*0.11))} g · p50 ${f0(m)} g (${sex==='M'?'masculino':sex==='F'?'feminino':'sexo não informado'})`}; }

function instData(){
  const gd=gaDaysFrom('m-s','m-d'), v=id=>$(id)?num(id):null, c=id=>!!($(id)&&$(id).checked);
  let utm=v('m-utm'); const utd=v('m-utd'), ute=v('m-ute'); if(utd!==null&&ute!==null) utm=(utd+ute)/2;
  return {gd, ua:v('m-ua'), mca:v('m-mca'), utm, pfe:v('m-pfe'), ca:v('m-ca'), dvv:v('m-dv'), aedv:c('m-aedv'), redv:c('m-redv'), dvpi:false, dva:c('m-dva'), ctg:c('m-ctg'), pe:c('m-pe'), cross:c('m-cross')};
}
function bcnDV(gd,v){ const g=gd/7, m=0.903-0.0116*g, sd=0.1483; return {p:zP((v-m)/sd), tx:`BCNatal: média ${f2(m)}, p95 ${f2(m+1.6449*sd)}`}; }
function delphi(g, efwP, acP, uaHi, cprLo, utaHi, absent, cross){
  const minP=Math.min(efwP==null?101:efwP, acP==null?101:acP), crit=[];
  if(g<32){
    if(minP<3) crit.push('PFE ou CA < p3'); if(absent) crit.push('diástole zero/reversa na AU');
    if(crit.length) return {fgr:true, tipo:'RCF precoce (< 32 semanas)', crit};
    if(minP<10&&(uaHi||utaHi)){ crit.push('PFE ou CA < p10'); if(uaHi) crit.push('IP AU > p95'); if(utaHi) crit.push('IP uterinas > p95'); return {fgr:true,tipo:'RCF precoce (< 32 semanas)',crit}; }
  } else {
    if(minP<3) return {fgr:true,tipo:'RCF tardia (≥ 32 semanas)',crit:['PFE ou CA < p3']};
    const c=[]; if(minP<10) c.push('PFE ou CA < p10'); if(cross) c.push('queda > 2 quartis'); if(cprLo||uaHi) c.push(cprLo?'RCP < p5':'IP AU > p95');
    if(c.length>=2) return {fgr:true,tipo:'RCF tardia (≥ 32 semanas)',crit:c};
  }
  if(minP<10) return {fgr:false,tipo:'PIG — não preenche critérios de RCF (Delphi)',crit:['PFE ou CA < p10 sem critérios adicionais']};
  return {fgr:false,tipo:'Não é PIG nem RCF',crit:[]};
}
function calcInst(){
  const t=INST.tab; if(!t) return showRes('in-res');
  const d=instData();
  if(d.gd===null||isNaN(d.gd)) return showRes('in-res',`<div class="note" style="margin:0">${d.gd===null?'Informe a IG.':'Dias devem estar entre 0 e 6.'}</div>`);
  if([d.pfe,d.ca,d.ua,d.mca,d.utm].every(x=>x===null)) return showRes('in-res',`<div class="note" style="margin:0">Informe o PFE, a CA ou os índices do Doppler.</div>`);
  const g=d.gd/7, rows=[], cp=[], warn=[]; let efw=null, ac=null, ua=null, mca=null, cpr=null, uta=null;
  const row=(nome,val,r,unit='',flag='')=>{ rows.push(`<tr><td><b>${nome}</b></td><td>${val}${unit}</td><td>${pctLabel(r.p)}${flag?` <span class="tag bad">${flag}</span>`:''}</td><td class="note" style="font-size:12px">${r.tx}</td></tr>`); cp.push(`${nome} ${val}${unit} (${pctLabel(r.p)})`); };
  const absent=d.aedv||d.redv;
  let titulo='', cls='warn', extra='', bibk=[];
  if(t==='bcn'){
    bibk=['bcnatal','figueras08','gardosi95','arduini','baschat','gomez'];
    const rowB=(nome,val,r,unit='',flag='')=>{ rows.push(`<tr><td><b>${nome}</b></td><td>${val}${unit}</td><td>${bcnLab(r.p)}${flag?` <span class="tag bad">${flag}</span>`:''}</td><td class="note" style="font-size:12px">${r.tx}</td></tr>`); cp.push(`${nome} ${val}${unit} (${bcnLab(r.p)})`); };
    if(d.pfe!==null){ if(!INST.sex){ const f=bcnEFW(d.gd,d.pfe,true), m=bcnEFW(d.gd,d.pfe,false); rows.push(`<tr><td><b>PFE</b></td><td>${f0(d.pfe)} g</td><td>♀ ${bcnLab(f.p)} · ♂ ${bcnLab(m.p)}</td><td class="note" style="font-size:12px">Informe o sexo fetal</td></tr>`); }
      else { efw=bcnEFW(d.gd,d.pfe,INST.sex==='F'); rowB('PFE',f0(d.pfe),efw,' g'); } }
    if(d.ua!==null){ ua=bcnUA(d.gd,d.ua); rowB('IP AU',f2(d.ua),ua,'',ua.p>95?'> p95':''); }
    if(d.mca!==null){ mca=bcnMCA(d.gd,d.mca); rowB('IP ACM',f2(d.mca),mca,'',mca.p<5?'< p5':''); }
    if(d.ua&&d.mca){ cpr=bcnCPR(d.gd,d.mca/d.ua); rowB('RCP',f2(d.mca/d.ua),cpr,'',cpr.p<5?'< p5':''); }
    if(d.utm!==null){ uta=bcnUtA(d.gd,d.utm); rowB('IP médio uterinas',f2(d.utm),uta,'',uta.p>95?'> p95':''); }
    if(d.dvv!==null){ const dv=bcnDV(d.gd,d.dvv); d.dvpi=dv.p>95; rowB('IP ducto venoso',f2(d.dvv),dv,'',d.dvpi?'> p95':''); }
    if(!efw){ titulo= d.pfe!==null&&!INST.sex ? 'Informe o sexo fetal para o estadiamento de Barcelona' : 'Informe o PFE para o estadiamento de Barcelona'; }
    else {
      const lt10=efw.p<10, lt3=efw.p<3, uaA=ua&&ua.p>95, mcaA=mca&&mca.p<5, cprA=cpr&&cpr.p<5, utaA=uta&&uta.p>95;
      let est=null, crit=[], seg='', parto='', via='';
      if(!lt10){ titulo='Não é PIG nem RCF (PFE ≥ p10)'; cls='ok'; }
      else {
        if(d.dva||d.ctg){ est='IV'; if(d.dva) crit.push('DV com onda a ausente/reversa ou pulsação venosa umbilical'); if(d.ctg) crit.push('CTG alterada'); }
        else if(d.redv||d.dvpi){ est='III'; if(d.redv) crit.push('diástole reversa na AU'); if(d.dvpi) crit.push('IP DV > p95'); }
        else if(d.aedv){ est='II'; crit.push('diástole zero na AU'); }
        else if(lt3||uaA||mcaA||cprA||utaA){ est='I'; if(lt3) crit.push('PFE < p3'); if(uaA) crit.push('IP AU > p95'); if(mcaA) crit.push('IP ACM < p5'); if(cprA) crit.push('RCP < p5'); if(utaA) crit.push('IP uterinas > p95'); }
        if(!est){ titulo='PIG (pequeno para a idade gestacional)'; crit.push('PFE entre p3 e p10 com Doppler normal'); seg='a cada 2–3 semanas'; parto='a partir de 40 semanas'; via='parto vaginal não contraindicado'; }
        else { titulo=`RCF estágio ${est}`; cls=est==='I'?'warn':'bad';
          if(est==='I'){ seg='a cada 1–2 semanas'; via='parto vaginal não contraindicado'; const pp=[]; if(cprA||mcaA) pp.push('RCP/ACM < p5: 37 semanas'); if(lt3||utaA) pp.push('PFE < p3 ou uterinas > p95: 37 semanas (38 semanas se sFlt-1/PlGF < 38)'); if(uaA) pp.push('IP AU > p95: 37 semanas (a partir de 34 semanas se sFlt-1/PlGF ≥ 655)'); parto=pp.join('; '); }
          if(est==='II'){ seg='a cada 2–4 dias'; parto='a partir de 32–34 semanas (em geral 32)'; via='cesárea eletiva'; }
          if(est==='III'){ seg='a cada 24–48 horas'; parto='a partir de 30 semanas'; via='cesárea eletiva'; }
          if(est==='IV'){ seg='a cada 6–12 horas (> 26 semanas, durante a maturação pulmonar); < 26 semanas: individualizar'; parto='a partir de 26 semanas'; via='cesárea eletiva'; } }
        extra=`<dl class="kv"><dt>Critério(s)</dt><dd>${crit.join('; ')}</dd><dt>Seguimento</dt><dd>${seg}${d.pe&&est!=='IV'?' — <b>com pré-eclâmpsia grave, seguir como o estágio seguinte</b>':''}</dd><dt>Finalização</dt><dd>${parto}</dd><dt>Via de parto</dt><dd>${via}</dd></dl>`;
        cp.push(`${titulo} — ${crit.join('; ')}. Seguimento: ${seg}. Finalização: ${parto}; ${via}`);
      }
      warn.push('Percentis calculados com as mesmas fórmulas da calculadora oficial do BCNatal (peso ajustado por IG e sexo; AU, ACM, RCP e uterinas). O protocolo só personaliza o peso por altura/peso maternos se altura ≤ 150 cm ou peso ≤ 50 kg.');
    }
  } else {
    bibk = t==='fmf'?['fmf18','ciobanu','gordijn16','gomez'] : t==='smfm'?['smfm52','hadlock91','hadlock84','ciobanu'] : ['isuog20','gordijn16','hadlock91','hadlock84','ciobanu','gomez'];
    if(d.pfe!==null){ efw = t==='fmf'? fmfEFWP(d.gd,d.pfe) : hadEFWP(d.gd,d.pfe); row('PFE',f0(d.pfe),efw,' g'); if(efw.out) warn.push('FMF 2018: curva de peso de 20+3 a 41+3 semanas — fora disso o valor é extrapolado.'); }
    if(d.ca!==null){ ac=hadACP(d.gd,d.ca); row('CA',f1(d.ca),ac,' mm'); }
    if(d.ua!==null){ ua=fmfDopP(d.gd,d.ua,0); row('IP AU',f2(d.ua),ua,'',ua.p>95?'> p95':''); }
    if(t!=='smfm' && d.mca!==null){ mca=fmfDopP(d.gd,d.mca,1); row('IP ACM',f2(d.mca),mca,'',mca.p<5?'< p5':''); }
    if(t!=='smfm' && d.ua&&d.mca){ cpr=fmfDopP(d.gd,d.mca/d.ua,2); row('RCP',f2(d.mca/d.ua),cpr,'',cpr.p<5?'< p5':''); }
    if(t!=='smfm' && d.utm!==null){ uta=gomezP(d.gd,d.utm); row('IP médio uterinas',f2(d.utm),uta,'',uta.p>95?'> p95':''); }
    const efP=efw?efw.p:null, acP=ac?ac.p:null;
    if(efP===null&&acP===null){ titulo='Informe o PFE ou a CA para classificar'; cls='warn'; }
    else
    if(t==='smfm'){
      const minP=Math.min(efP==null?101:efP, acP==null?101:acP);
      if(minP>=10){ titulo='Não preenche critério de RCF (PFE e CA ≥ p10)'; cls='ok'; }
      else {
        const sev=efP!=null&&efP<3, uaA=ua&&ua.p>95; let parto, seg;
        titulo= sev?'RCF grave (PFE < p3)':'RCF (PFE ou CA < p10)'; cls=(sev||absent||uaA)?'bad':'warn';
        if(d.redv){ parto='30–32 semanas'; seg='internação e vigilância intensiva'; }
        else if(d.aedv){ parto='33–34 semanas'; seg='vigilância intensiva (Doppler e avaliação fetal frequentes)'; }
        else if(uaA||sev){ parto='37 semanas'; seg='Doppler da AU semanal'; }
        else { parto='38–39 semanas'; seg='Doppler da AU seriado (a cada 1–2 semanas)'; }
        extra=`<dl class="kv"><dt>Doppler AU</dt><dd>${d.redv?'diástole reversa':d.aedv?'diástole zero':uaA?'resistência aumentada (IP > p95)':ua?'normal':'não informado'}</dd><dt>Seguimento</dt><dd>${seg}</dd><dt>Parto</dt><dd>${parto}</dd></dl>`;
        cp.push(`${titulo} — parto ${parto} (SMFM)`);
        if(!ua&&!absent) warn.push('Informe o IP da AU: a conduta da SMFM depende do Doppler umbilical.');
      }
      warn.push('A SMFM recomenda curva populacional (Hadlock) e não define tabela própria para o IP da AU; o app usa a referência da FMF para o IP AU.');
    } else {
      const r=delphi(g, efP, acP, ua&&ua.p>95, cpr&&cpr.p<5, uta&&uta.p>95, absent, d.cross);
      titulo=r.tipo; cls=r.fgr?'bad':(r.crit.length?'warn':'ok');
      if(r.crit.length) extra=`<dl class="kv"><dt>Critério(s)</dt><dd>${r.crit.join('; ')}</dd></dl>`;
      cp.push(`${titulo}${r.crit.length?' — '+r.crit.join('; '):''} (${t==='fmf'?'FMF/Delphi':'ISUOG/Delphi'})`);
      if(t==='fmf') warn.push('A FMF não tem estadiamento próprio: classificação pelo consenso Delphi (Gordijn 2016), com as curvas da FMF. Uterinas: Gómez 2008. CA: Hadlock.');
      else warn.push('A ISUOG (2020) adota a definição Delphi e recomenda uma curva populacional; o app usa Hadlock para PFE/CA e FMF para o Doppler.');
      if(g>=32 && !d.cross) warn.push('Critério “queda > 2 quartis” não marcado — exige exame anterior.');
    }
  }
  const nome={bcn:'Barcelona (BCNatal)',fmf:'FMF',smfm:'SMFM/ACOG',isuog:'ISUOG (Delphi)'}[t];
  let html=`<div class="big">${titulo}</div><div style="margin:4px 0 8px"><span class="tag ${cls}">${nome} · ${ga(d.gd).short}</span></div>
    <table class="bio" style="margin-bottom:8px"><thead><tr><th>Parâmetro</th><th>Valor</th><th>Percentil</th><th>Referência</th></tr></thead><tbody>${rows.join('')}</tbody></table>${extra}`;
  warn.forEach(w=>html+=`<div class="note">• ${w}</div>`);
  $('im-refs').innerHTML=`<b>Referências</b><ol style="margin:4px 0 0;padding-left:18px">${bibk.map(k=>`<li>${bibItem(k)}</li>`).join('')}</ol>`;
  showRes('in-res',html,`${nome} — IG ${ga(d.gd).short}: ${cp.join('; ')}.`);
}
const INST_CFG={
  bcn:{t:'Barcelona (BCNatal)', f:['ga','sex','pfe','ua','mca','ut','dv','flags'], fl:['aedv','redv','dva','ctg','pe'],
    intro:'Protocolo “Defectos del crecimiento fetal” do BCNatal (atualização 2026). Percentis calculados com as fórmulas da calculadora oficial do BCNatal. <b>Usa:</b> IG, sexo fetal, PFE, IP da artéria umbilical, IP da ACM, RCP, IP médio das uterinas, IP do ducto venoso, onda a do ducto venoso e CTG. <b>Classifica:</b> PIG ou RCF estágios I a IV, com seguimento e momento do parto.'},
  fmf:{t:'FMF', f:['ga','pfe','ca','ua','mca','ut','flags'], fl:['aedv','redv','cross'],
    intro:'Fetal Medicine Foundation: curva de peso fetal (Nicolaides 2018) e Doppler fetal (Ciobanu 2019). A FMF não tem estadiamento próprio: a classificação segue o consenso Delphi (Gordijn 2016). <b>Usa:</b> IG, PFE, CA, IP AU, IP ACM, RCP, IP das uterinas, diástole zero/reversa e queda de percentis. <b>Classifica:</b> PIG, RCF precoce (< 32 sem) ou tardia (≥ 32 sem).'},
  smfm:{t:'SMFM/ACOG', f:['ga','pfe','ca','ua','flags'], fl:['aedv','redv'],
    intro:'SMFM Consult Series #52 (2020, reafirmado em 2024), adotado pelo ACOG. <b>Usa:</b> IG, PFE e CA (Hadlock) e o Doppler da artéria umbilical. <b>Classifica:</b> RCF se PFE ou CA < p10; grave se PFE < p3. A conduta e o momento do parto dependem do Doppler umbilical.'},
  isuog:{t:'ISUOG (Delphi)', f:['ga','pfe','ca','ua','mca','ut','flags'], fl:['aedv','redv','cross'],
    intro:'Diretriz ISUOG 2020, que adota a definição do consenso Delphi (Gordijn 2016). <b>Usa:</b> IG, PFE, CA, IP AU, IP ACM, RCP, IP das uterinas, diástole zero/reversa e queda de percentis. <b>Classifica:</b> PIG, RCF precoce (< 32 sem) ou tardia (≥ 32 sem).'}
};
const IM_FLAG={aedv:'Diástole zero na artéria umbilical', redv:'Diástole reversa na artéria umbilical', dva:'Ducto venoso com onda a ausente/reversa ou pulsação venosa umbilical', ctg:'CTG alterada (VCT reduzida ou desacelerações espontâneas)', pe:'Pré-eclâmpsia grave', cross:'Queda de mais de 2 quartis na curva de CA ou PFE em relação a exame anterior'};
function imNum(id,lab,unit,step='0.01'){ return `<div class="f"><label>${lab}</label>${unit?`<div class="unit"><input type="number" id="${id}" step="${step}" inputmode="decimal"><span>${unit}</span></div>`:`<input type="number" id="${id}" step="${step}" inputmode="decimal">`}</div>`; }
function openInst(t){
  const c=INST_CFG[t]; INST.tab=t; INST.sex='';
  $('im-title').textContent='Classificação — '+c.t; $('im-intro').innerHTML=c.intro; $('im-refs').innerHTML=''; showRes('in-res');
  let h='';
  c.f.forEach(k=>{
    if(k==='ga') h+=`<div class="im-sec">Idade gestacional</div><div class="row"><div class="f sm"><label>semanas</label><input type="number" id="m-s" inputmode="numeric"></div><div class="f sm"><label>dias</label><input type="number" id="m-d" inputmode="numeric"></div></div>`;
    if(k==='sex') h+=`<div class="row"><div class="f" style="flex:0 1 auto"><label>Sexo fetal</label><div class="seg" id="m-sex"><button data-v="F">Feminino</button><button data-v="M">Masculino</button></div></div></div>`;
    if(k==='pfe') h+=`<div class="im-sec">Biometria</div><div class="row">${imNum('m-pfe','Peso fetal estimado','g','1')}${c.f.includes('ca')?imNum('m-ca','Circunferência abdominal','mm','0.1'):''}</div>`;
    if(k==='ua') h+=`<div class="im-sec">Doppler</div><div class="row">${imNum('m-ua','IP artéria umbilical')}${c.f.includes('mca')?imNum('m-mca','IP artéria cerebral média'):''}</div>`;
    if(k==='ut') h+=`<div class="row">${imNum('m-utd','IP uterina direita')}${imNum('m-ute','IP uterina esquerda')}${imNum('m-utm','ou IP médio')}</div>`;
    if(k==='dv') h+=`<div class="row">${imNum('m-dv','IP ducto venoso (opcional)')}</div>`;
    if(k==='flags') h+=`<div class="im-sec">Achados</div><div class="opts">${c.fl.map(f=>`<label class="opt"><input type="checkbox" id="m-${f}"><span>${IM_FLAG[f]}</span></label>`).join('')}</div>`;
  });
  $('im-fields').innerHTML=h;
  // pré-preenche com o que já está na tela
  const cp=(a,b)=>{ if($(b)&&$(a)&&$(a).value!=='') $(b).value=$(a).value; };
  cp('dp-s','m-s'); cp('dp-d','m-d'); cp('rc-pfe','m-pfe'); cp('dp-ua','m-ua'); cp('dp-mca','m-mca'); cp('dp-utd','m-utd'); cp('dp-ute','m-ute'); cp('dp-utm','m-utm');
  ['aedv','redv','dva','ctg','pe'].forEach(f=>{ if($('m-'+f)&&$('rc-'+f).checked){ $('m-'+f).checked=true; $('m-'+f).closest('.opt').classList.add('sel'); } });
  $('im-fields').querySelectorAll('input').forEach(el=>{ el.addEventListener('input',calcInst); el.addEventListener('change',e=>{ if(el.type==='checkbox') el.closest('.opt').classList.toggle('sel',el.checked); calcInst(); }); });
  if($('m-sex')) segmented('m-sex',v=>{ INST.sex=v; calcInst(); });
  $('inst-modal').classList.add('open'); document.body.classList.add('modal-open');
  calcInst();
}
function closeInst(){ $('inst-modal').classList.remove('open'); document.body.classList.remove('modal-open'); }
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-inst]').forEach(b=>b.addEventListener('click',()=>openInst(b.dataset.inst)));
  $('im-close').onclick=closeInst;
  $('inst-modal').addEventListener('click',e=>{ if(e.target.id==='inst-modal') closeInst(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeInst(); });
  window.addEventListener('hashchange',closeInst);
});
