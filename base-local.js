/* Base de datos de demostración en localStorage. NO apta para información real. */
(function(){
'use strict';
const KEY='SistemaConstancias_Demo_Pages_v2';
function clone(obj){return JSON.parse(JSON.stringify(obj));}
let ephemeral=false; let data;
function validate(raw){
 if(!raw||typeof raw!=='object'||!Array.isArray(raw.persons)||!Array.isArray(raw.certificates)||!Array.isArray(raw.audit))throw new Error('Formato de respaldo no reconocido');
 if(raw.persons.length>5000||raw.certificates.length>5000||raw.audit.length>10000)throw new Error('Respaldo demasiado grande');
 for(const p of raw.persons){if(!p||!['codigo','fecha','nombre','paterno','materno','curp'].every(k=>typeof p[k]==='string')||p.codigo.length>20||p.curp.length!==18)throw new Error('Registro inválido en respaldo');}
 for(const c of raw.certificates){if(!c||!['folio','curp','nombre','codigo','fecha','token','estado'].every(k=>typeof c[k]==='string')||c.folio.length>50||c.token.length>200)throw new Error('Documento inválido en respaldo');}
 let seenCurp=new Set(),seenCode=new Set(); for(const p of raw.persons){if(seenCurp.has(p.curp)||seenCode.has(p.codigo))throw new Error('Duplicado en respaldo');seenCurp.add(p.curp);seenCode.add(p.codigo);}
 return {version:1,persons:raw.persons,certificates:raw.certificates,sequence:Math.max(0,Number(raw.sequence)||0),audit:raw.audit.filter(a=>a&&typeof a.when==='string'&&typeof a.action==='string'&&typeof a.result==='string')};
}
function load(){try{const saved=localStorage.getItem(KEY);data=saved?validate(JSON.parse(saved)):clone(window.SC_DEMO_INITIAL);if(!saved)save();}catch(e){ephemeral=true;data=clone(window.SC_DEMO_INITIAL);}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));ephemeral=false;}catch(e){ephemeral=true;}}
function commit(next){data=validate(next);save();}
load();
window.SC_DB={get:()=>clone(data),commit,reset:()=>commit(clone(window.SC_DEMO_INITIAL)),isEphemeral:()=>ephemeral,validate};
})();
