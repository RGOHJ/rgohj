/* App RGO HJ — campo de data com digitação (dd/mm/aaaa) + ícone de calendário.
   O <input type="date"> original continua existindo (oculto) e guarda o valor ISO, de modo que
   todos os cálculos que leem .value continuam funcionando sem mudança. */
(function(){
  "use strict";
  const desc=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
  const pad=n=>String(n).padStart(2,'0');
  const isoToBr=v=>{ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||''); return m?`${m[3]}/${m[2]}/${m[1]}`:''; };
  function brToIso(t,short){
    const m=(short?/^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/:/^(\d{2})\/(\d{2})\/(\d{4})$/).exec(t); if(!m) return null;
    let d=+m[1], mo=+m[2], y=+m[3]; if(m[3].length===2) y+=2000;
    const dt=new Date(Date.UTC(y,mo-1,d));
    if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d||y<1900||y>2100) return null;
    return `${y}-${pad(mo)}-${pad(d)}`;
  }
  function mask(raw){
    const dg=raw.replace(/\D/g,'').slice(0,8);
    if(dg.length<=2) return dg;
    if(dg.length<=4) return dg.slice(0,2)+'/'+dg.slice(2);
    return dg.slice(0,2)+'/'+dg.slice(2,4)+'/'+dg.slice(4);
  }
  function enhance(hid){
    if(hid.dataset.df) return; hid.dataset.df='1';
    const wrap=document.createElement('div'); wrap.className='df-wrap';
    hid.parentNode.insertBefore(wrap,hid);
    const txt=document.createElement('input');
    txt.type='text'; txt.inputMode='numeric'; txt.autocomplete='off'; txt.placeholder='dd/mm/aaaa'; txt.maxLength=10;
    txt.className='df-txt'; txt.setAttribute('aria-label',(hid.closest('.f')?.querySelector('label')?.textContent||'Data')+' (dd/mm/aaaa)');
    const btn=document.createElement('button'); btn.type='button'; btn.className='df-cal'; btn.title='Escolher no calendário'; btn.setAttribute('aria-label','Abrir calendário');
    btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="7" y="13" width="3" height="3" rx=".6" fill="currentColor"/></svg>';
    wrap.appendChild(txt); wrap.appendChild(btn); wrap.appendChild(hid);
    hid.classList.add('df-hidden'); hid.tabIndex=-1; hid.setAttribute('aria-label','Abrir calendário');
    // mantém o texto sincronizado quando o código altera .value (limpar, data de hoje, voz)
    Object.defineProperty(hid,'value',{configurable:true,
      get(){ return desc.get.call(this); },
      set(v){ desc.set.call(this,v); if(document.activeElement!==txt || !v) txt.value=isoToBr(desc.get.call(this)); txt.classList.remove('df-bad'); }});
    txt.value=isoToBr(desc.get.call(hid));
    const fire=()=>{ hid.dispatchEvent(new Event('input',{bubbles:true})); hid.dispatchEvent(new Event('change',{bubbles:true})); };
    txt.addEventListener('input',()=>{
      const pos=txt.selectionStart, before=txt.value.length;
      txt.value=mask(txt.value);
      if(pos===before) txt.setSelectionRange(txt.value.length,txt.value.length);
      const iso=brToIso(txt.value);
      const cur=desc.get.call(hid);
      if(iso){ if(iso!==cur){ desc.set.call(hid,iso); fire(); } txt.classList.remove('df-bad'); }
      else if(cur){ desc.set.call(hid,''); fire(); }
    });
    txt.addEventListener('blur',()=>{
      const iso=brToIso(txt.value,true);
      if(iso){ txt.value=isoToBr(iso); if(iso!==desc.get.call(hid)){ desc.set.call(hid,iso); fire(); } }
      txt.classList.toggle('df-bad',!!txt.value && !iso);
    });
    const sync=()=>{ txt.value=isoToBr(desc.get.call(hid)); txt.classList.remove('df-bad'); };
    hid.addEventListener('change',sync); hid.addEventListener('input',sync); hid.addEventListener('blur',sync);
    btn.tabIndex=-1;
    // o <input type=date> transparente fica sobre o ícone: o toque abre o calendário nativo (iPhone/Android).
    // No computador, reforça com showPicker() (Chrome/Edge/Safari abrem só pelo indicador).
    hid.addEventListener('click',()=>{ try{ if(hid.showPicker && !/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) hid.showPicker(); }catch(e){} });
  }
  function scan(root){ (root||document).querySelectorAll('input[type=date]').forEach(enhance); }
  document.addEventListener('DOMContentLoaded',()=>{
    scan();
    new MutationObserver(ms=>{ for(const m of ms) m.addedNodes.forEach(n=>{ if(n.nodeType===1){ if(n.matches&&n.matches('input[type=date]')) enhance(n); else scan(n); } }); })
      .observe(document.body,{childList:true,subtree:true});
  });
  window.dfEnhance=scan;
})();
