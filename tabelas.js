/* App RGO HJ — v1.6: Tabelas de medidas (referência), a partir da planilha Tabela US V 1.0. */
"use strict";
(function(){
  const esc=(s)=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const norm=(s)=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const GRUPOS=[]; TABELAS.forEach(t=>{ if(!GRUPOS.find(g=>g.n===t.g)) GRUPOS.push({n:t.g,col:'#'+t.col}); });
  let filtroG='*', atual=null;

  function linkify(t){
    const keep=[]; const ph=(h)=>{ keep.push(h); return `\u0000${keep.length-1}\u0000`; };
    let x=esc(t)
      .replace(/doi: (10\.\S+?)(\.?)(?=\s|$)/g,(m,d,p)=>ph(`doi: <a href="https://doi.org/${d}" target="_blank" rel="noopener">${d}</a>`)+p)
      .replace(/PMID: (\d+)/g,(m,d)=>ph(`PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/${d}/" target="_blank" rel="noopener">${d}</a>`))
      .replace(/PMCID: (PMC\d+)/g,(m,d)=>ph(`PMCID: <a href="https://pmc.ncbi.nlm.nih.gov/articles/${d}/" target="_blank" rel="noopener">${d}</a>`))
      .replace(/(https?:\/\/[^\s<]+[^\s<.,;)])/g,(m,u)=>ph(`<a href="${u}" target="_blank" rel="noopener">${u}</a>`));
    return x.replace(/\u0000(\d+)\u0000/g,(m,i)=>keep[+i]);
  }
  function statusCls(s){ return s.startsWith('Transcrito')?'ok':s.startsWith('Calculado')?'calc':s.startsWith('Parcial')?'warn':'gray'; }

  function renderLista(){
    const q=norm($('tb-q').value.trim());
    const lst=TABELAS.filter(t=>(filtroG==='*'||t.g===filtroG) && (!q || norm(t.id+' '+t.desc+' '+t.src+' '+t.g).includes(q)));
    let html='', g0=null;
    lst.forEach(t=>{
      if(t.g!==g0){ if(g0!==null) html+='</div>'; g0=t.g; const col='#'+t.col;
        html+=`<h3 class="tb-gh" style="--gc:${col}">${esc(t.g)}</h3><div class="tb-grid">`; }
      html+=`<a class="tb-item" href="#tabelas/${encodeURIComponent(t.id)}" style="--gc:#${t.col}">
        <b>${esc(t.id)}</b><span>${esc(t.desc)}</span><small>${esc(t.src)}</small></a>`;
    });
    if(g0!==null) html+='</div>';
    $('tb-list').innerHTML = html || '<div class="note">Nenhuma tabela encontrada.</div>';
    $('tb-count').textContent = `${lst.length} de ${TABELAS.length} tabelas`;
  }

  function renderTabela(id){
    const t=TABELAS.find(x=>x.id===id); if(!t){ fecharTabela(); return; }
    atual=t;
    const irmas=TABELAS.filter(x=>x.g===t.g), i=irmas.indexOf(t);
    const prev=irmas[i-1], next=irmas[i+1];
    const blocks=t.blocks.map(b=>{
      let k=0;
      const rows=b.rows.map(r=>{
        const allH=r.every(c=>c.h||!c.t);
        const cls=allH?'hr':((k++)%2?'z':'');
        return `<tr${cls?` class="${cls}"`:''}>`+r.map((c,j)=>{
          const tag=c.h?'th':'td', a=(c.c?` colspan="${c.c}"`:'')+(c.r?` rowspan="${c.r}"`:'')+((c.t.length>26||(j===0&&c.t.length>18&&!(c.c>1)))?(c.c>1?' class="ww"':' class="w"'):'');
          const tx=esc(c.t).replace(/\n/g,'<br>');
          return `<${tag}${a}>${c.c>1&&c.t.length>26?`<div style="width:0;min-width:100%">${tx}</div>`:tx}</${tag}>`;
        }).join('')+'</tr>';
      }).join('');
      return (b.title&&t.blocks.length>1?`<div class="tb-bt">${esc(b.title.replace(/^Tabela:\s*/,''))}</div>`:'')+
        `<div class="tb-wrap"><table class="tb-t">${rows}</table></div>`;
    }).join('');
    const titulo=(t.blocks[0]&&t.blocks[0].title||t.id).replace(/^Tabela:\s*/,'');
    $('tb-det').innerHTML=`
      <div class="tb-top">
        <a class="btn ghost small" href="#tabelas">← Todas as tabelas</a>
        <span class="tb-nav">${prev?`<a class="btn ghost small" href="#tabelas/${encodeURIComponent(prev.id)}" title="${esc(prev.id)}">‹ ${esc(prev.id)}</a>`:''}${next?`<a class="btn ghost small" href="#tabelas/${encodeURIComponent(next.id)}" title="${esc(next.id)}">${esc(next.id)} ›</a>`:''}</span>
      </div>
      <div class="card tb-card" style="--gc:#${t.col}">
        <div class="tb-head"><span class="tb-chip">${esc(t.g)}</span><span class="tag ${statusCls(t.stat)}" title="Situação dos dados">${esc(t.stat)}</span></div>
        <h2 class="tb-title">${esc(t.id)}</h2>
        <div class="sub">${esc(titulo)}</div>
        <div class="tb-find"><label>Destacar linha</label><input type="search" id="tb-hl" placeholder="ex.: 24 (IG ou valor da 1ª coluna)" inputmode="decimal"></div>
        ${blocks}
        <div class="tb-notes">${t.notes.map(n=>`<p>${linkify(n).replace(/\n/g,'<br>')}</p>`).join('')}</div>
      </div>`;
    $('tb-lista').style.display='none'; $('tb-det').style.display='';
    document.querySelectorAll('#tb-det table.tb-t').forEach(tb=>{ let top=0;
      tb.querySelectorAll('tr.hr').forEach(tr=>{ tr.querySelectorAll('th').forEach(th=>th.style.top=top+'px'); top+=tr.getBoundingClientRect().height; }); });
    const hl=$('tb-hl'); hl.addEventListener('input',()=>destacar(hl.value));
    window.scrollTo(0,0);
  }
  function destacar(v){
    const q=String(v).trim().replace('.',',');
    document.querySelectorAll('#tb-det table.tb-t tr').forEach(tr=>{
      const c=tr.querySelector('td'); tr.classList.toggle('hl', !!q && !!c && (c.textContent.trim()===q || c.textContent.trim().split(/[\s–-]/)[0]===q));
    });
    const f=document.querySelector('#tb-det tr.hl'); if(f){ const w=f.closest('.tb-wrap'); const hh=[...w.querySelectorAll('tr.hr')].reduce((a,r)=>a+r.getBoundingClientRect().height,0); w.scrollTo({top:Math.max(0,f.offsetTop-hh-8),behavior:'smooth'}); }
  }
  function fecharTabela(){ atual=null; $('tb-det').style.display='none'; $('tb-lista').style.display=''; }

  function build(){
    const p=$('tabelas'); if(!p) return;
    $('tb-chips').innerHTML=`<button data-v="*" class="on">Todas</button>`+GRUPOS.map(g=>`<button data-v="${esc(g.n)}" style="--gc:${g.col}">${esc(g.n)}</button>`).join('');
    $('tb-chips').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
      $('tb-chips').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); filtroG=b.dataset.v; renderLista(); });
    $('tb-q').addEventListener('input',renderLista);
    $('tb-ver').textContent=TAB_VERSAO;
    renderLista();
  }
  window.tabelasRoute=function(hash){
    const m=hash.match(/^#tabelas\/(.+)$/);
    if(m) renderTabela(decodeURIComponent(m[1])); else fecharTabela();
  };
  document.addEventListener('DOMContentLoaded',()=>{ build(); window.tabelasRoute(location.hash); });
})();
