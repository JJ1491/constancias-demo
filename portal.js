/* Portal público. Sin llamadas a API ni claves. El catálogo es visible en el repositorio. */
(function(){'use strict';
const $=id=>document.getElementById(id);
const text=(tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=String(txt??'');if(cls)e.className=cls;return e;};
function qrCanvas(payload){if(typeof DemoQRMatrix!=='function')throw new Error('No se pudo cargar el generador QR');const modules=DemoQRMatrix(payload), n=modules.length,scale=5,quiet=4;const c=document.createElement('canvas');c.width=c.height=(n+quiet*2)*scale;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#142b21';for(let y=0;y<n;y++)for(let a=0;a<n;a++)if(modules[y][a])x.fillRect((a+quiet)*scale,(y+quiet)*scale,scale,scale);return c;}
function validFolio(v){return /^[A-Z0-9][A-Z0-9-]{2,59}$/.test(v);}
function verifyUrl(folio){return new URL('verificar.html?folio='+encodeURIComponent(folio),new URL('./',document.baseURI)).href;}
if($('lookup-form')){
 $('lookup-form').addEventListener('submit',e=>{e.preventDefault();const folio=$('folio').value.trim().toUpperCase();if(!validFolio(folio)){alert('Escribe un folio válido.');return;}location.href='verificar.html?folio='+encodeURIComponent(folio);});
 const first=window.SC_PUBLIC_CATALOG?.records?.find(r=>r&&validFolio(String(r.folio||'')));
 if(first){
   const link=verifyUrl(String(first.folio));$('demo-link').textContent=link;
   $('open-demo').href=link;$('open-demo').removeAttribute('aria-disabled');
   try{$('demo-qr').append(qrCanvas(link));}catch(e){$('demo-qr').textContent=e.message;}
 }else{
   $('demo-qr').textContent='Sin folios públicos todavía';
   $('demo-link').textContent='Publica catalogo-publico.js desde el gestor';
   $('open-demo').hidden=true;
 }

}
if($('verification')){
 const container=$('verification');
 const params=new URL(document.baseURI).searchParams;const folio=(params.get('folio')||'').trim().toUpperCase();
 const catalog=window.SC_PUBLIC_CATALOG;
 let record=null, reason='';
 if(!validFolio(folio))reason='El enlace no contiene un folio válido.';
 else if(!catalog||catalog.version!==1||!Array.isArray(catalog.records))reason='El catálogo público no está disponible o tiene un formato incorrecto.';
 else{record=catalog.records.find(r=>r&&String(r.folio||'').toUpperCase()===folio)||null;if(!record)reason='Este folio no aparece en el catálogo público publicado. Si acabas de crearlo, reemplaza catalogo-publico.js en GitHub y espera su actualización.';}
 const section=text('section','',reason?'result error':'result');
 const head=text('div','', 'result-head');head.append(text('div',reason?'SIN COINCIDENCIA':'REGISTRO PUBLICADO','kicker'));
 head.append(text('h2',reason?'Folio no encontrado':record.estado==='VIGENTE'?'Registro encontrado':'Registro no vigente'));
 head.append(text('p',reason||'Los datos proceden de un archivo público editable y no acreditan validez institucional.'));
 section.append(head);
 if(record){const status=text('span',String(record.estado||'SIN ESTADO'),record.estado==='VIGENTE'?'status':'status bad');const rows=document.createElement('dl');rows.className='rows';
 const values=[['Folio',record.folio],['Nombre publicado',record.nombre],['Código de registro',record.codigo],['Fecha',record.fecha],['Estado',status]];
 for(const [key,v] of values){const row=document.createElement('div');row.append(text('dt',key));const dd=document.createElement('dd');if(v instanceof Element)dd.append(v);else dd.textContent=String(v??'');row.append(dd);rows.append(row);}
 section.append(rows);
 const notice=text('p','No se publican CURP ni contraseñas. La información de este catálogo es pública y puede ser modificada por el propietario del repositorio.','notice');notice.style.margin='18px 22px 22px';section.append(notice);
 }
 container.append(section);
}
})();
