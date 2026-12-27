const state = { patients: [] };
const $ = id => document.getElementById(id);
const date = iso => new Intl.DateTimeFormat('es-ES', {day:'2-digit', month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(`${iso}T12:00:00Z`));
const age = birth => { const today = new Date(); const b = new Date(`${birth}T12:00:00Z`); return today.getFullYear()-b.getUTCFullYear()-(today.getMonth()<b.getUTCMonth() || (today.getMonth()===b.getUTCMonth() && today.getDate()<b.getUTCDate()) ? 1:0); };
const esc = value => String(value ?? '—').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list = values => values.length ? values.map(x=>`<li>${esc(x)}</li>`).join('') : '<li>No constan</li>';
const last = p => [...p.consultas].sort((a,b)=>b.fecha.localeCompare(a.fecha))[0].fecha;
function renderList(){
  const q = $('search').value.trim().toLocaleLowerCase('es');
  const matches = state.patients.filter(p=>`${p.id} ${p.nombre} ${p.apellidos}`.toLocaleLowerCase('es').includes(q));
  $('patient-count').textContent = `${state.patients.length} historias`;
  $('patient-rows').innerHTML = matches.map(p=>`<tr data-id="${esc(p.id)}"><td><button class="row-link id">${esc(p.id)}</button></td><td><button class="row-link name">${esc(p.nombre)} ${esc(p.apellidos)}</button></td><td>${age(p.nacimiento)} años</td><td>${esc(p.sexo)}</td><td>${date(last(p))}</td><td class="arrow">›</td></tr>`).join('');
  $('empty-results').hidden = matches.length > 0;
}
function field(label,value){return `<div class="field"><dt>${label}</dt><dd>${esc(value || 'No consta')}</dd></div>`;}
function renderDetail(p){
  const consultations = [...p.consultas].sort((a,b)=>b.fecha.localeCompare(a.fecha));
  $('detail-content').innerHTML = `<div class="patient-header"><div><p class="eyebrow">HISTORIA ${esc(p.id)}</p><h1 id="patient-title">${esc(p.nombre)} ${esc(p.apellidos)}</h1><p>${esc(p.sexo)} · ${age(p.nacimiento)} años · Nacimiento: ${date(p.nacimiento)}</p></div><span class="patient-avatar" aria-hidden="true">${esc(p.nombre[0])}${esc(p.apellidos[0])}</span></div>
    <div class="detail-grid"><div class="detail-main"><section class="panel card"><h2>Resumen clínico</h2><p>${esc(p.resumen)}</p></section><section class="panel card"><h2>Historial de consultas <span class="badge">${consultations.length}</span></h2><div class="timeline">${consultations.map((c,i)=>`<details class="visit" ${i===0?'open':''}><summary><span class="visit-date">${date(c.fecha)}</span><span class="visit-title">${esc(c.especialidad)}<small>${esc(c.motivo)}</small></span><span class="chevron">⌄</span></summary><dl>${field('Anamnesis',c.anamnesis)}${field('Exploración física',c.exploracion)}${field('Constantes vitales',c.constantes)}${field('Pruebas complementarias',c.pruebas)}${field('Diagnóstico',c.diagnostico)}${field('Tratamiento prescrito',c.tratamiento)}${field('Recomendaciones y seguimiento',c.plan)}</dl></details>`).join('')}</div></section></div>
    <aside class="detail-side"><section class="panel card"><h2>Antecedentes</h2><h3>Personales</h3><ul>${list(p.antecedentes_personales)}</ul><h3>Familiares</h3><ul>${list(p.antecedentes_familiares)}</ul><h3>Hábitos de vida</h3><ul>${list(p.habitos)}</ul></section><section class="panel card allergy"><h2>Alergias conocidas</h2><ul>${list(p.alergias)}</ul></section><section class="panel card"><h2>Diagnósticos activos</h2><ul>${list(p.diagnosticos_activos)}</ul></section><section class="panel card"><h2>Medicación habitual</h2><ul>${list(p.medicacion_habitual)}</ul></section></aside></div>`;
  $('list-view').hidden=true; $('detail-view').hidden=false; document.title=`${p.nombre} ${p.apellidos} · HCE Docente`;
  window.scrollTo(0,0);
}
function route(){ const id=decodeURIComponent(location.hash.slice(1)); const p=state.patients.find(x=>x.id===id); if(p) renderDetail(p); else { $('detail-view').hidden=true; $('list-view').hidden=false; document.title='HCE Docente · Hospital Falso 123'; } }
async function init(){try{const res=await fetch('./data/pacientes.json'); if(!res.ok) throw new Error(`HTTP ${res.status}`); const data=await res.json(); if(!Array.isArray(data)||data.length!==20) throw new Error('El archivo de datos debe contener 20 pacientes.'); state.patients=data; renderList(); route();}catch(e){$('status').innerHTML=`<div class="error">No se pudieron cargar las historias clínicas. Abre la web mediante un servidor local. ${esc(e.message)}</div>`;}}
$('search').addEventListener('input',renderList);
$('patient-rows').addEventListener('click',e=>{const row=e.target.closest('tr[data-id]'); if(row) location.hash=encodeURIComponent(row.dataset.id);});
$('back').addEventListener('click',()=>{location.hash=''; $('search').focus();});
window.addEventListener('hashchange',route);
init();
