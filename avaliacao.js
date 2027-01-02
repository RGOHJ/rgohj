/* App RGO HJ — menus Preceptor e Residente (avaliação e contato com a COREME) */
(function(){
  const L = (typeof AVAL_LINKS!=='undefined') ? AVAL_LINKS : null;
  const LOCAIS = [
    {ico:'🚑', nome:'Pronto atendimento', f:'F1', c:['PA obstétrico','PA ginecológico']},
    {ico:'🩺', nome:'Ambulatórios', f:'F1', c:['Ambulatório de ginecologia','Pré-natal'], r:{'Ambulatório de ginecologia':'Ginecologia'}},
    {ico:'🛏️', nome:'Enfermaria', f:'F1', c:['Enfermaria / alojamento conjunto']},
    {ico:'👶', nome:'Centro obstétrico', f:'F2', c:['Admissão e acompanhamento do trabalho de parto','Indução do parto','Parto vaginal','Parto vaginal operatório','Emergência obstétrica']},
    {ico:'🔪', nome:'Centro cirúrgico e procedimentos', f:'F3', c:['Centro cirúrgico – cirurgia obstétrica','Centro cirúrgico – cirurgia ginecológica','Procedimento ambulatorial']},
    {ico:'💡', nome:'Discussão de caso', f:'F4', c:[], geral:'Discutir um caso'},
    {ico:'🔁', nome:'Passagem de plantão', f:'F5', c:['Centro obstétrico','Enfermaria','PA']},
    {ico:'🎓', nome:'Aula e seminário', f:'F6', c:['Aula','Seminário','Apresentação de caso']}
  ];
  const NOMES = {F1:'1 · Atendimento clínico (Mini-CEX)',F2:'2 · Assistência ao parto',F3:'3 · Procedimentos (DOPS / OSATS)',
    F4:'4 · Discussão de caso (CbD)',F5:'5 · Passagem de plantão (I-PASS)',F6:'6 · Apresentação (aula, seminário)'};
  const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function link(f, cen){
    if(!L || !L[f]) return null;
    if(cen && L[f].cenarios && L[f].cenarios[cen]) return L[f].cenarios[cen];
    return L[f].geral || null;
  }
  function btn(href, txt, cls){
    return href ? `<a class="btn ${cls||''}" href="${esc(href)}" target="_blank" rel="noopener">${esc(txt)}</a>`
                : `<span class="btn ${cls||''} av-off" title="Disponível após a instalação dos formulários">${esc(txt)}</span>`;
  }
  const aviso = L ? '' : '<div class="note av-aviso">⏳ Os formulários ainda estão sendo instalados. Os botões serão ativados na próxima atualização do app.</div>';

  function preceptor(){
    const el = document.getElementById('av-locais'); if(!el) return;
    el.innerHTML = LOCAIS.map(l => `
      <div class="card av-local">
        <h2><span class="av-ico">${l.ico}</span>${esc(l.nome)}</h2>
        <p class="sub">Formulário ${esc(NOMES[l.f])}</p>
        <div class="av-btns">${l.c.length ? l.c.map(c=>btn(link(l.f,c), (l.r&&l.r[c])||c, 'ghost')).join('') : btn(link(l.f), l.geral, 'ghost')}</div>
      </div>`).join('');
    const o = document.getElementById('av-outros');
    o.innerHTML = `
      <div class="card">
        <h2><span class="av-ico">🔄</span>Avaliação 360° (semestral)</h2>
        <p class="sub">Preceptores avaliam com login. A equipe (enfermagem, técnicos, internos) usa o formulário 7A com o código de avaliador entregue pela coordenação.</p>
        <div class="av-btns">${btn(link('F7B'),'Avaliar como preceptor (7B)','ghost')}${btn(link('F7A'),'Link da equipe (7A, com código)','ghost')}</div>
      </div>`;
    const fale = `
      <div class="card">
        <h2><span class="av-ico">✉️</span>Fale com a COREME</h2>
        <p class="sub">Canal dos <b>preceptores</b>: reclamações, sugestões, elogios e avaliações. Anônimo — identifique-se só se quiser retorno.</p>
        <div class="av-btns">${btn(link('CP'),'Enviar mensagem à COREME')}</div>
      </div>`;
    const f = document.getElementById('av-fale');
    if (f) f.innerHTML = fale; else o.innerHTML += fale;
  }
  function residente(){
    const el = document.getElementById('av-res'); if(!el) return;
    el.innerHTML = `
      <div class="card">
        <h2><span class="av-ico">✉️</span>Fale com a COREME</h2>
        <p class="sub">Canal dos <b>residentes</b>: reclamações, sugestões, elogios e avaliações. <b>Anônimo, sem login</b> — nenhum e-mail é registrado. Identifique-se só se quiser retorno.</p>
        <div class="av-btns">${btn(link('CR'),'Enviar mensagem à COREME')}</div>
      </div>
      <div class="card">
        <h2><span class="av-ico">🔄</span>Avaliação 360° (semestral)</h2>
        <p class="sub">Autoavaliação (escolha o seu próprio nome) e avaliação dos colegas residentes. Exige login com o e-mail cadastrado na COREME; os resultados mostram só médias, sem identificar quem avaliou. A autoavaliação não entra na nota.</p>
        <div class="av-btns">${btn(link('F7B'),'Autoavaliação / avaliar colega','ghost')}</div>
      </div>
      <div class="card wide">
        <h2><span class="av-ico">📋</span>Como você é avaliado</h2>
        <ul class="av-lista">
          <li><b>Avaliações em serviço (50%)</b>: o preceptor observa você no PA, ambulatórios, enfermaria, centro obstétrico, centro cirúrgico, discussões de caso, passagens de plantão e apresentações. Meta: 2 por mês.</li>
          <li>Cada item vai de 1 a 5, comparado com o esperado para o seu ano (R1, R2 ou R3). <b>"3 – Dentro do esperado" equivale a nota 6,0.</b></li>
          <li>Todo formulário traz pontos positivos, o que melhorar e uma meta — peça o retorno ao preceptor.</li>
          <li>O nível de <b>autonomia</b> (de "só observar" a "pode supervisionar") é acompanhado ao longo da residência e não entra na nota.</li>
          <li><b>Avaliação 360° (20%)</b>: preceptores, colegas e equipe multiprofissional; mínimo de 5 avaliadores.</li>
          <li><b>Prova teórica (30%)</b>. Reunião individual de acompanhamento com a COREME a cada semestre.</li>
        </ul>
      </div>`;
  }
  document.addEventListener('DOMContentLoaded', ()=>{ preceptor(); residente();
    ['av-aviso-p','av-aviso-r'].forEach(id=>{ const e=document.getElementById(id); if(e) e.innerHTML=aviso; }); });
})();
