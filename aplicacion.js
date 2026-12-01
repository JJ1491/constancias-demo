/* SistemaConstancias DEMO LOCAL — no es un emisor ni un verificador oficial. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const upper=s=>String(s??'').trim().toUpperCase();
const name=p=>[p.nombre,p.paterno,p.materno].filter(Boolean).join(' ');
const date=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const KEY_CURP=/^[A-ZÑ&]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;
const personForm=$('#person-form'),issueForm=$('#issue-form');
let selectedCertificate=null,importRows=[];
function showAlert(message,error=false){$('#alerts').innerHTML=`<div class="notice ${error?'error':''}">${esc(message)}</div>`;window.scrollTo({top:0,behavior:'smooth'});}
function switchTo(id){$$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.page===id));$$('.panel').forEach(p=>p.classList.toggle('active',p.id==='page-'+id));$('#alerts').innerHTML='';window.scrollTo({top:0,behavior:'smooth'});render();}
$$('.tab').forEach(b=>b.addEventListener('click',()=>switchTo(b.dataset.page)));
function audit(action,result){const d=SC_DB.get();d.audit.unshift({when:new Date().toISOString(),action,result});d.audit=d.audit.slice(0,800);SC_DB.commit(d);}
function queryCurp(value,target){const curp=upper(value);const d=SC_DB.get();const p=d.persons.find(x=>x.curp===curp);audit('BUSQUEDA_CURP',p?'ENCONTRADA':'SIN_RESULTADO');if(!p){target.innerHTML='<div class="result-box error"><h4>Sin resultados</h4><p>No existe un registro local que coincida.</p></div>';return;}
 target.innerHTML=`<div class="result-box"><h4>Registro de demostración encontrado</h4><p><strong>${esc(name(p))}</strong> · Código: ${esc(p.codigo)}</p><p>CURP: <code>${esc(p.curp)}</code> · Alta: ${esc(p.fecha)}</p></div>`;}
$('#quick-search').addEventListener('submit',e=>{e.preventDefault();queryCurp(e.target.elements.curp.value,$('#quick-result'));});
function render(){const d=SC_DB.get();$('#stat-personas').textContent=d.persons.length;$('#stat-constancias').textContent=d.certificates.length;$('#stat-vigentes').textContent=d.certificates.filter(c=>c.estado==='VIGENTE').length;
 if(SC_DB.isEphemeral()){$('#alerts').innerHTML='<div class="notice error">Tu navegador no permite guardar los datos en este archivo. Exporta un respaldo JSON antes de cerrar.</div>';}
 renderPersons();renderCertificates();renderAudit();}
function renderPersons(){const d=SC_DB.get(),q=upper($('#person-filter').value);const rows=d.persons.filter(p=>!q||[p.codigo,name(p),p.curp].some(x=>upper(x).includes(q)));$('#person-count').textContent=`${rows.length} resultado(s)`;$('#person-table').innerHTML=rows.length?rows.map(p=>`<tr><td>${esc(p.codigo)}</td><td><strong>${esc(name(p))}</strong></td><td><code>${esc(p.curp)}</code></td><td>${esc(p.fecha)}</td></tr>`).join(''):'<tr><td colspan="4" class="no-data">No hay registros coincidentes</td></tr>';
 const current=$('#issue-person').value;$('#issue-person').innerHTML='<option value="">Selecciona una persona...</option>'+d.persons.map(p=>`<option value="${esc(p.codigo)}">${esc(p.codigo)} · ${esc(name(p))}</option>`).join('');$('#issue-person').value=d.persons.some(p=>p.codigo===current)?current:'';}
$('#person-filter').addEventListener('input',renderPersons);$('#clear-search').addEventListener('click',()=>{$('#person-filter').value='';renderPersons();});
function validatePerson(p,db){if(!p.codigo||p.codigo.length>20||!p.nombre||!p.paterno||!p.materno) return 'Faltan datos obligatorios';if(!/^\d{4}-\d{2}-\d{2}$/.test(p.fecha)||isNaN(Date.parse(p.fecha+'T12:00:00')))return 'Fecha de alta no válida';if(!KEY_CURP.test(p.curp))return 'CURP no cumple el formato sintáctico de 18 posiciones';if(db.persons.some(x=>x.curp===p.curp))return 'CURP ya registrada';if(db.persons.some(x=>x.codigo===p.codigo))return 'Código de empleado ya registrado';return ''}
personForm.addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements;const p={codigo:upper(f.codigo.value),fecha:f.fecha.value,nombre:upper(f.nombre.value),paterno:upper(f.paterno.value),materno:upper(f.materno.value),curp:upper(f.curp.value)};const d=SC_DB.get();const error=validatePerson(p,d);if(error){showAlert(error,true);return;}if(p.curp.startsWith('X')&&!confirm('La CURP comienza con X. No equivale a una validación oficial. ¿Guardar esta fila ficticia?'))return;d.persons.push(p);SC_DB.commit(d);audit('ALTA_DEMO','OK');personForm.reset();showAlert('Registro ficticio guardado en este navegador.');render();});
function renderCertificates(){const d=SC_DB.get();$('#cert-table').innerHTML=d.certificates.length?[...d.certificates].reverse().map(c=>`<tr><td><strong>${esc(c.folio)}</strong></td><td>${esc(c.nombre)}</td><td>${esc(c.fecha)}</td><td><span class="tag ${c.estado==='VIGENTE'?'good':'bad'}">${esc(c.estado)}</span></td><td><button class="small-action" type="button" data-view="${esc(c.folio)}">Ver</button>${c.estado==='VIGENTE'?` · <button class="small-action" type="button" data-revoke="${esc(c.folio)}">Revocar demo</button>`:''}</td></tr>`).join(''):'<tr><td colspan="5" class="no-data">Todavía no hay documentos</td></tr>';
 $$('[data-view]').forEach(b=>b.onclick=()=>openDoc(b.dataset.view));$$('[data-revoke]').forEach(b=>b.onclick=()=>{if(!confirm('¿Revocar este documento DEMO? Esta acción no tiene validez oficial.'))return;const d=SC_DB.get(),c=d.certificates.find(x=>x.folio===b.dataset.revoke);if(!c)return;c.estado='REVOCADA';SC_DB.commit(d);audit('REVOCACION_DEMO','OK');render();if(selectedCertificate===c.folio)openDoc(c.folio);});}
function randomToken(){const a=new Uint8Array(20);if(!window.crypto?.getRandomValues)throw new Error('El navegador no dispone de generación aleatoria segura');crypto.getRandomValues(a);return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');}
issueForm.addEventListener('submit',e=>{e.preventDefault();const d=SC_DB.get(),p=d.persons.find(x=>x.codigo===$('#issue-person').value);if(!p){showAlert('Selecciona una persona de prueba',true);return;}let token;try{token=randomToken();}catch(err){showAlert(err.message,true);return;}d.sequence++;const folio=`DEMO-${new Date().getFullYear()}-${String(d.sequence).padStart(4,'0')}`;d.certificates.push({folio,curp:p.curp,nombre:name(p),codigo:p.codigo,fecha:date(),token,estado:'VIGENTE'});SC_DB.commit(d);audit('EMISION_DEMO','OK');render();openDoc(folio);showAlert('Se generó la constancia de demostración '+folio+'.');});
function qrCanvas(payload){const modules=DemoQRMatrix(payload);const size=modules.length,quiet=4,scale=5;const canvas=document.createElement('canvas');canvas.width=canvas.height=(size+quiet*2)*scale;const context=canvas.getContext('2d');context.fillStyle='white';context.fillRect(0,0,canvas.width,canvas.height);context.fillStyle='#131313';for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(modules[y][x])context.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);return canvas;}
const PUBLIC_URL_KEY='SC_Demo_GitHubPages_Base_v1';
let ephemeralPublicUrl='';
function cleanSiteUrl(raw){
  const s=String(raw||'').trim();if(!s)return '';
  try{const u=new URL(s);if(u.protocol!=='https:'||!u.hostname||u.username||u.password||u.search||u.hash)throw new Error('URL invalida');
    if(['localhost','127.0.0.1'].includes(u.hostname))throw new Error('Necesitas una URL publica');
    return u.origin+u.pathname.replace(/\/?$/, '/');
  }catch(e){throw new Error('Escribe la URL HTTPS real de GitHub Pages (por ejemplo https://usuario.github.io/repo/)');}
}
function currentSiteUrl(){
  let saved=ephemeralPublicUrl;
  try{saved=localStorage.getItem(PUBLIC_URL_KEY)||saved;}catch(e){}
  if(saved)return saved;
  if(location.protocol==='https:')return new URL('./',location.href).href;
  return '';
}
function verificationUrl(folio){let site=currentSiteUrl();if(!site)return '';
  return new URL('verificar.html?folio='+encodeURIComponent(folio),site).href;
}
function updatePublicSiteStatus(){const input=$('#public-site-url');if(!input)return;
  input.value=currentSiteUrl();
  $('#public-site-status').textContent=currentSiteUrl()?'Los QR nuevos apuntarán a: '+currentSiteUrl():'Primero configura la dirección HTTPS de tu GitHub Pages para generar QR públicos.';
}
$('#save-public-url').onclick=()=>{try{
  const u=cleanSiteUrl($('#public-site-url').value);
  if(!u)throw new Error('Falta la URL de GitHub Pages');
  try{localStorage.setItem(PUBLIC_URL_KEY,u);}catch(e){ephemeralPublicUrl=u;}updatePublicSiteStatus();
  if(selectedCertificate)openDoc(selectedCertificate);
  showAlert('Dirección pública guardada. Ahora puedes imprimir un QR que apunte al sitio publicado.');
}catch(e){showAlert(e.message,true);}};
$('#export-public').onclick=()=>{
  if(!$('#public-confirm').checked){showAlert('Confirma que son exclusivamente datos ficticios antes de exportar el catálogo público.',true);return;}
  const d=SC_DB.get();
  const publicRecords=d.certificates.map(c=>({folio:c.folio,nombre:c.nombre,codigo:c.codigo,fecha:c.fecha,estado:c.estado}));
  const blob='/* CATALOGO PUBLICO DE DEMOSTRACION. NO INTRODUCIR DATOS REALES. */\nwindow.SC_PUBLIC_CATALOG = '+
    JSON.stringify({version:1,updatedAt:new Date().toISOString(),records:publicRecords},null,2).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')+';\n';
  download(blob,'catalogo-publico.js','text/javascript;charset=utf-8');
  showAlert('Descargado catalogo-publico.js. Reemplaza el archivo en GitHub y publica el cambio: hasta entonces el QR nuevo no se verá desde el celular.');
};
updatePublicSiteStatus();
function openDoc(folio){const c=SC_DB.get().certificates.find(x=>x.folio===folio);if(!c)return;
  selectedCertificate=folio;$('#document-panel').hidden=false;
  const url=verificationUrl(c.folio);
  $('#printable-document').innerHTML=`<article class="certificate"><div class="seal">SC</div><div class="caption">SISTEMA DE CONSTANCIAS · DEMOSTRACIÓN PÚBLICA</div><h2>Constancia demostrativa de registro</h2><p class="longtext">Este documento de <strong>prueba sin validez oficial</strong> corresponde a un registro ficticio:</p><p class="person-name">${esc(c.nombre)}</p><div class="detail-row"><strong>Código</strong><span>${esc(c.codigo)}</span></div><div class="detail-row"><strong>CURP ficticia (solo local)</strong><span>${esc(c.curp)}</span></div><div class="detail-row"><strong>Folio demo</strong><span>${esc(c.folio)}</span></div><div class="detail-row"><strong>Fecha</strong><span>${esc(c.fecha)}</span></div><div class="detail-row"><strong>Estado local</strong><span>${esc(c.estado)}</span></div><div class="qr-zone"><div id="certificate-qr" class="qr-code"></div><div class="qr-caption"><strong>QR para verificación pública demo</strong><br>${url?'Al escanear, abrirá la página en GitHub Pages. El folio debe existir en el catalogo-publico.js publicado.':'Configura la URL HTTPS de GitHub Pages en Importar / Respaldar para generar este QR.'}<div class="wrap-any"><code>${esc(url||'FALTA URL PUBLICA')}</code></div></div></div><div class="waternote">DOCUMENTO FICTICIO — SIN VALIDEZ OFICIAL</div></article>`;
  if(url){try{$('#certificate-qr').appendChild(qrCanvas(url));}catch(e){$('#certificate-qr').textContent='QR no disponible: '+esc(e.message);}}
  else $('#certificate-qr').textContent='Configura tu URL pública';
  audit('VISUALIZACION_DEMO','OK');$('#document-panel').scrollIntoView({behavior:'smooth',block:'start'});
}
$('#copy-verification').onclick=()=>{
  if(!selectedCertificate)return;
  const url=verificationUrl(selectedCertificate);
  if(!url){showAlert('Primero configura la dirección HTTPS de GitHub Pages en la sección Importar / Respaldar.',true);return;}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(url).then(()=>showAlert('Enlace público copiado.')).catch(()=>prompt('Copia el enlace:',url));
  else prompt('Copia el enlace:',url);
};
$('#print-certificate').onclick=()=>{if(!selectedCertificate)return;audit('IMPRESION_DEMO','SOLICITADA');window.print();};
$('#verify-form').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements;let raw=String(f.folio.value).trim(),folio=upper(raw),token=String(f.token.value).trim();if(/^SCDEMO\|/i.test(raw)){const parts=raw.split('|');folio=upper(parts[1]||'');token=parts[2]||'';}const c=SC_DB.get().certificates.find(x=>x.folio===folio&&x.token===token);audit('VERIFICACION_DEMO',!c?'SIN_COINCIDENCIA':c.estado);const box=$('#verify-result');if(!c){box.innerHTML='<div class="result-box error"><h4>No verificable en esta base local</h4><p>El folio y la clave no coinciden con un documento de este navegador.</p></div>';return;}const valid=c.estado==='VIGENTE';box.innerHTML=`<div class="result-box ${valid?'':'error'}"><h4>${valid?'Documento demo encontrado':'Documento demo revocado'}</h4><p><strong>${esc(c.folio)}</strong> · ${esc(c.nombre)} · Estado: <strong>${esc(c.estado)}</strong></p><p>Esta comprobación NO es una validación institucional ni una consulta a Internet.</p></div>`;});
function csvParse(text){text=String(text).replace(/^\uFEFF/,'');const first=text.split(/\r?\n/,1)[0],delim=[';',',','\t'].sort((a,b)=>first.split(b).length-first.split(a).length)[0];let rows=[],fields=[],v='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){v+='"';i++;}else quoted=!quoted;}else if(c===delim&&!quoted){fields.push(v);v='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;fields.push(v);v='';if(fields.some(x=>x.trim()))rows.push(fields);fields=[];}else v+=c;}fields.push(v);if(fields.some(x=>x.trim()))rows.push(fields);return rows;}
function normalizeHeader(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[ _-]+/g,' ').trim();}
function parseDate(s){const v=String(s||'').trim();if(/^\d{4}-\d\d-\d\d$/.test(v))return v;const match=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);return match?`${match[3]}-${match[2].padStart(2,'0')}-${match[1].padStart(2,'0')}`:v;}
function analyzeImport(){if(!importRows.length)return;const d=SC_DB.get(),countCurp={},countCode={};importRows.forEach(r=>{countCurp[r.curp]=(countCurp[r.curp]||0)+1;countCode[r.codigo]=(countCode[r.codigo]||0)+1;});importRows.forEach(r=>{const err=validatePerson(r,d);r._status=err?'ERROR: '+err:countCurp[r.curp]>1||countCode[r.codigo]>1?'DUPLICADO EN CSV':r.curp.startsWith('X')&&!$('#import-x').checked?'ADVERTENCIA X (sin aceptar)':'VÁLIDA';});const valid=importRows.filter(x=>x._status==='VÁLIDA').length;$('#import-preview').innerHTML=`<div class="result-box"><h4>Vista previa: ${importRows.length} filas · ${valid} válidas</h4><p>No se importarán filas inválidas, repetidas o con X sin aceptación explícita.</p></div><div class="preview-list table-wrap"><table><thead><tr><th>Fila</th><th>Código</th><th>CURP</th><th>Estado</th></tr></thead><tbody>${importRows.map((r,i)=>`<tr><td>${i+2}</td><td>${esc(r.codigo)}</td><td>${esc(r.curp)}</td><td>${esc(r._status)}</td></tr>`).join('')}</tbody></table></div>`;$('#commit-import').disabled=valid===0;}
$('#csv-file').addEventListener('change',async e=>{importRows=[];$('#commit-import').disabled=true;const file=e.target.files[0];if(!file)return;try{if(file.size>2*1024*1024)throw new Error('CSV demasiado grande (máximo 2 MiB)');const rows=csvParse(await file.text());if(rows.length<2)throw new Error('CSV vacío');if(rows.length>501)throw new Error('Máximo 500 registros por CSV');const normalized=rows[0].map(normalizeHeader);let req={codigo:['codigo','codigo de empleado'],fecha:['fecha de alta','fecha alta'],paterno:['apellido paterno'],materno:['apellido materno'],nombre:['nombre','nombres'],curp:['curp']},idx={};for(const k in req){idx[k]=normalized.findIndex(h=>req[k].includes(h));if(idx[k]<0)throw new Error('Falta columna '+req[k][0]);}importRows=rows.slice(1).map(row=>({codigo:upper(row[idx.codigo]),fecha:parseDate(row[idx.fecha]),paterno:upper(row[idx.paterno]),materno:upper(row[idx.materno]),nombre:upper(row[idx.nombre]),curp:upper(row[idx.curp])}));analyzeImport();}catch(err){$('#import-preview').innerHTML=`<div class="result-box error"><h4>Error de lectura</h4><p>${esc(err.message)}</p></div>`;}});
$('#import-x').addEventListener('change',analyzeImport);
$('#commit-import').onclick=()=>{const accepted=importRows.filter(x=>x._status==='VÁLIDA');if(!accepted.length)return;const d=SC_DB.get();accepted.forEach(r=>{const p={...r};delete p._status;d.persons.push(p);});SC_DB.commit(d);audit('IMPORTACION_CSV_DEMO',accepted.length+' REGISTROS');importRows=[];$('#csv-file').value='';$('#import-preview').innerHTML='';$('#commit-import').disabled=true;render();showAlert(`${accepted.length} registro(s) ficticio(s) importado(s).`);};
function download(content,filename,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1000);}
$('#export-json').onclick=()=>{download(JSON.stringify(SC_DB.get(),null,2),'SistemaConstancias-demo-respaldo.json','application/json');audit('RESPALDO_JSON_DEMO','DESCARGADO');};
function csvSafe(v){const s=String(v??'');const neutral=/^[\s]*[=+@-]/.test(s)?"'"+s:s;return '"'+neutral.replace(/"/g,'""')+'"';}
$('#export-csv').onclick=()=>{const d=SC_DB.get(),heads=['Código','Fecha de alta','Apellido paterno','Apellido materno','Nombre','CURP'];const csv='\uFEFF'+[heads,...d.persons.map(p=>[p.codigo,p.fecha,p.paterno,p.materno,p.nombre,p.curp])].map(row=>row.map(csvSafe).join(',')).join('\r\n');download(csv,'empleados-demostracion.csv','text/csv;charset=utf-8');audit('EXPORTACION_CSV_DEMO','DESCARGADO');};
$('#restore-json').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>3*1024*1024)throw new Error('Archivo JSON demasiado grande');const next=SC_DB.validate(JSON.parse(await file.text()));if(!confirm('Se reemplazarán TODOS los datos locales actuales por los del archivo. ¿Continuar?'))return;SC_DB.commit(next);selectedCertificate=null;$('#document-panel').hidden=true;render();showAlert('Respaldo JSON restaurado correctamente.');}catch(err){showAlert('No se pudo restaurar: '+err.message,true);}finally{e.target.value='';}});
$('#reset-demo').onclick=()=>{if(!confirm('¿Eliminar los cambios locales y restaurar los datos ficticios de ejemplo?'))return;SC_DB.reset();selectedCertificate=null;$('#document-panel').hidden=true;render();showAlert('Demostración restablecida.');};
function renderAudit(){const d=SC_DB.get();$('#audit-table').innerHTML=d.audit.length?d.audit.map(a=>`<tr><td>${esc(new Date(a.when).toLocaleString('es-MX'))}</td><td>${esc(a.action)}</td><td>${esc(a.result)}</td></tr>`).join(''):'<tr><td colspan="3" class="no-data">Sin eventos locales</td></tr>';}
$('#clear-audit').onclick=()=>{if(!confirm('¿Vaciar auditoría ficticia?'))return;const d=SC_DB.get();d.audit=[];SC_DB.commit(d);renderAudit();};
render();
})();
