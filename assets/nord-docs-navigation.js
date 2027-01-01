document.querySelectorAll('.nord-language-picker').forEach(picker => {
 const panel=picker.querySelector('.nord-language-panel'), search=picker.querySelector('.nord-language-search'), bar=picker.querySelector('.nord-language-search-bar'), empty=picker.querySelector('.nord-language-empty');
 if (!panel || !search || !bar || !empty) return;
 bar.hidden=false;
 const rows=[...picker.querySelectorAll('.nord-language-options li')];
 const normalize=(s)=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase().trim();
 function filter(){const query=normalize(search.value);let n=0;rows.forEach(row=>{row.hidden=!normalize(row.dataset.search||row.textContent).includes(query);if(!row.hidden)n++});empty.hidden=n!==0}
 search.addEventListener('input',filter);
 picker.addEventListener('toggle',()=>{if(!picker.open){search.value='';filter()}});
 document.addEventListener('click',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false});
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;picker.querySelector('summary').focus()}});
});
