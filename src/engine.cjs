'use strict';
// Todo el tratamiento se realiza en el navegador. No hay solicitudes de red.
const LocalEngine = (() => {
 const fields = {"centro": "Centro", "personal": "Número de personal", "nif": "NIF", "nombre": "Apellidos y nombre", "relacion_origen": "Relación al generar la deuda", "relacion_actual": "Relación actual", "tipo": "Código de tipo de deuda", "descripcion": "Descripción del tipo de deuda", "cuenta": "Cuenta contable actual", "saldo": "Saldo pendiente de capital", "meses": "Número de meses pendientes", "reintegro": "Forma de reintegro", "mensualidad": "Importe de mensualidad", "ultimo_pago": "Fecha del último pago", "concedido": "Importe concedido", "plazo": "Plazo teórico de amortización en meses", "fecha": "Fecha (significado pendiente)", "inicio": "Fecha de inicio deuda", "garantias": "Garantías", "observaciones": "Observaciones", "via": "Vía", "domicilio": "Domicilio", "numero": "Número", "poblacion": "Población", "cp": "Código postal", "telefonos": "Teléfonos", "accion1": "Acción emprendida 1", "fecha_accion1": "Fecha de acción 1", "accion2": "Acción emprendida 2", "fecha_accion2": "Fecha de acción 2", "accion3": "Acción emprendida 3", "fecha_accion3": "Fecha de acción 3", "accion4": "Acción emprendida 4", "fecha_accion4": "Fecha de acción 4", "accion5": "Acción emprendida 5", "fecha_accion5": "Fecha de acción 5", "accion6": "Acción emprendida 6", "fecha_accion6": "Fecha de acción 6", "accion7": "Acción emprendida 7", "fecha_accion7": "Fecha de acción 7", "accion8": "Acción emprendida 8", "fecha_accion8": "Fecha de acción 8", "accion9": "Acción emprendida 9", "fecha_accion9": "Fecha de acción 9", "accion10": "Acción emprendida 10", "fecha_accion10": "Fecha de acción 10"};
 const demoInitial = {"name": "Ejemplo ficticio", "rows": [["Centro", "Columna1", "NIF", "Apellido/nombre", "Código del tipo de deuda", "Descripción del tipo de deuda", "Saldo pendiente de capital", "Importe concedido", "Fecha de inicio deuda", "Observaciones", "Acción emprendida", "Fecha de acción"], ["Centro ficticio Norte", "000101", "FICTICIO-01", "Persona de ejemplo A", "LIQ", "Liquidación", "850", "1200", "2026-03-01", "Revisar las dos deudas por separado.", "Contacto de prueba", "2026-10-15"], ["Centro ficticio Norte", "000101", "FICTICIO-01", "Persona de ejemplo A", "LIQ", "Liquidación", "450", "500", "2026-09-01", "Segunda deuda independiente.", "", ""], ["Centro ficticio Sur", "000202", "FICTICIO-02", "Persona de ejemplo B", "ANT", "Anticipo", "1600", "2000", "2026-01-10", "", "Acuerdo ficticio", "2026-10-20"]]};
 const demoUpdate = {"name": "Ejemplo ficticio", "rows": [["Centro", "Columna1", "NIF", "Apellido/nombre", "Código del tipo de deuda", "Descripción del tipo de deuda", "Saldo pendiente de capital", "Importe concedido", "Fecha de inicio deuda"], ["Centro ficticio Norte", "000101", "FICTICIO-01", "Persona de ejemplo A", "LIQ", "Liquidación", "800", "1200", "2026-03-01"], ["Centro ficticio Norte", "000101", "FICTICIO-01", "Persona de ejemplo A", "LIQ", "Liquidación", "400", "500", "2026-09-01"], ["Centro ficticio Norte", "000303", "FICTICIO-03", "Persona de ejemplo C", "LIQ", "Liquidación", "300", "300", "2026-11-01"]]};
 const aliases = {"centro": "centro", "numerodepersonal": "personal", "nif": "nif", "apellidosynombre": "nombre", "relacionalgenerarladeuda": "relacion_origen", "relacionactual": "relacion_actual", "codigodetipodedeuda": "tipo", "descripciondeltipodedeuda": "descripcion", "cuentacontableactual": "cuenta", "saldopendientedecapital": "saldo", "numerodemesespendientes": "meses", "formadereintegro": "reintegro", "importedemensualidad": "mensualidad", "fechadelultimopago": "ultimo_pago", "importeconcedido": "concedido", "plazoteoricodeamortizacionenmeses": "plazo", "fechasignificadopendiente": "fecha", "fechadeiniciodeuda": "inicio", "garantias": "garantias", "observaciones": "observaciones", "via": "via", "domicilio": "domicilio", "numero": "numero", "poblacion": "poblacion", "codigopostal": "cp", "telefonos": "telefonos", "accionemprendida1": "accion1", "fechadeaccion1": "fecha_accion1", "accionemprendida2": "accion2", "fechadeaccion2": "fecha_accion2", "accionemprendida3": "accion3", "fechadeaccion3": "fecha_accion3", "accionemprendida4": "accion4", "fechadeaccion4": "fecha_accion4", "accionemprendida5": "accion5", "fechadeaccion5": "fecha_accion5", "accionemprendida6": "accion6", "fechadeaccion6": "fecha_accion6", "accionemprendida7": "accion7", "fechadeaccion7": "fecha_accion7", "accionemprendida8": "accion8", "fechadeaccion8": "fecha_accion8", "accionemprendida9": "accion9", "fechadeaccion9": "fecha_accion9", "accionemprendida10": "accion10", "fechadeaccion10": "fecha_accion10", "columna1": "personal", "cu": "personal", "nopersonal": "personal", "numeropersonal": "personal", "apellidonombre": "nombre", "nombreyapellidos": "nombre", "apellidoynombre": "nombre", "saldo": "saldo", "saldopendiente": "saldo", "capitalpendiente": "saldo", "tipodeuda": "tipo", "codigodeltipodedeuda": "tipo", "tipodedeuda": "descripcion", "descripciontipodeuda": "descripcion", "fechainiciodeuda": "inicio", "fecha": "fecha", "telefono": "telefonos", "telefono1": "telefonos", "fechaultimopago": "ultimo_pago", "relacionconlaoncealgenerarladeuda": "relacion_origen", "relacionactualonce": "relacion_actual"};
 const files = new Map(), plans = new Map();
 const numbers = new Set(['saldo','mensualidad','concedido','meses','plazo']);
 const manual = k => k==='observaciones'||/^accion\d+$|^fecha_accion\d+$/.test(k);
 const uid = () => {const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const s=Array.from(a,b=>b.toString(16).padStart(2,'0')).join('');return `${s.slice(0,8)}-${s.slice(8,12)}-${s.slice(12,16)}-${s.slice(16,20)}-${s.slice(20)}`};
 const now = () => new Date().toISOString();
 const clone = x => JSON.parse(JSON.stringify(x));
 const blank = () => ({schema:1,revision:uid(),debts:[],imports:[]});
 const fail = message => {throw new Error(message)};
 const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const isDate = s => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
 const requireDate = s => {if(!isDate(s))fail('Indica una fecha válida.');return s};
 const hasPending = s => s.imports.some(i=>i.rows.some(r=>r.decision==='pending'));
 let dbPromise;
 function database(){
  if(!dbPromise) dbPromise=new Promise((resolve,reject)=>{
   if(!globalThis.indexedDB)return reject(new Error('El navegador no permite guardar datos. Abre este archivo en Edge o Chrome, fuera del modo privado.'));
   const request=indexedDB.open('seguimiento-deudas-once-portable',1);
   request.onupgradeneeded=()=>request.result.createObjectStore('datos');
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(new Error('No se puede abrir el almacenamiento local. Prueba con Edge o Chrome fuera del modo privado.'));
   request.onblocked=()=>reject(new Error('Cierra otras pestañas de esta aplicación y vuelve a abrirla.'));
  });
  return dbPromise;
 }
 async function get(key='current'){
  const db=await database();
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('datos','readwrite'),store=tx.objectStore('datos'),request=store.get(key);let result;
   request.onsuccess=()=>{result=request.result;if(!result&&key==='current'){result=blank();store.put(result,key)}};
   tx.oncomplete=()=>resolve(result||null);
   tx.onerror=()=>reject(new Error('No se pudieron leer los datos guardados.'));
  });
 }
 async function mutate(revision,fn,recovery=false){
  const db=await database();
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('datos','readwrite'),store=tx.objectStore('datos'),req=store.get('current');let result,error;
   req.onsuccess=()=>{
    try{
     const s=req.result||blank();if(s.revision!==revision)fail('El seguimiento cambió en otra pestaña. Recarga y vuelve a revisar antes de guardar.');
     result=fn(clone(s));result.revision=uid();validate(result);
     if(recovery)store.put(s,'recovery');
     store.put(result,'current');
    }catch(e){error=e;tx.abort()}
   };
   tx.oncomplete=()=>resolve(result);
   tx.onabort=()=>reject(error||new Error('No se pudo guardar. Es posible que el navegador no tenga espacio; descarga una copia.'));
   tx.onerror=()=>{error=error||new Error('No se pudo guardar en este navegador. Descarga una copia antes de cerrar.');};
  });
 }
 function normalizeValue(k,v){
  const value=String(v??'').trim();if(!value)return '';
  if(numbers.has(k)){
   let raw=value.replace(/[€\s\u00a0]/g,'');
   if(/^[+-]?\d{1,3}(\.\d{3})+$/.test(raw))fail(`Importe ambiguo en ${fields[k]}: ${value}. Usa 1234 o 1.234,00.`);
   if(raw.includes(','))raw=raw.replace(/\./g,'').replace(',','.');
   if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(Number(raw)))fail(`Valor numérico no reconocido en ${fields[k]}: ${value}`);
   const negative=raw.startsWith('-');raw=raw.replace(/^[+-]/,'');let [whole,decimal='']=raw.split('.');whole=(whole||'0').replace(/^0+(?=\d)/,'');decimal=decimal.replace(/0+$/,'');
   return (negative&&(whole!=='0'||decimal)?'-':'')+whole+(decimal?'.'+decimal:'');
  }
  if(['fecha','inicio','ultimo_pago'].includes(k)||/^fecha_accion/.test(k)){
   if(isDate(value))return value;
   const m=value.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
   if(m){const d=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;if(isDate(d))return d;}
  }
  return value;
 }
 function suggest(headers){
  let action=0,actionDate=0;
  return headers.map(h=>{const n=norm(h);if(n==='accionemprendida')return 'accion'+(++action);if(['fechadeaccion','fechaaccion'].includes(n))return 'fecha_accion'+(++actionDate);return aliases[n]||''});
 }
 function mapRows(sheet,header,mapping){
  if(!Number.isInteger(header)||header<0||header>=sheet.rows.length)fail('Fila de encabezados incorrecta.');
  const keys=mapping.filter(Boolean);
  if(new Set(keys).size!==keys.length)fail('Dos columnas no pueden apuntar al mismo campo.');
  if(keys.some(k=>!Object.hasOwn(fields,k)))fail('Campo desconocido.');
  if(!keys.includes('personal')||!keys.includes('saldo'))fail('Asocia Número de personal y Saldo pendiente de capital.');
  const output=[];
  sheet.rows.slice(header+1).forEach((row,n)=>{
   if(!row.some(v=>String(v??'').trim()))return;
   const f={};mapping.forEach((k,i)=>{if(k)f[k]=normalizeValue(k,row[i]??'')});
   if(!f.personal)fail(`Falta número de personal en fila ${header+n+2}. No se ha incorporado nada.`);
   output.push({row:header+n+2,fields:f,raw:row,decision:'pending'});
  });
  return output;
 }
 function validate(s){
  const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const id=x=>typeof x==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(x);
  const fieldSet=f=>object(f)&&typeof f.personal==='string'&&f.personal.length>0&&Object.entries(f).every(([k,v])=>Object.hasOwn(fields,k)&&typeof v==='string')&&Object.entries(f).every(([k,v])=>!numbers.has(k)||v===''||/^[+-]?\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(Number(v)));
  if(!object(s)||s.schema!==1||!id(s.revision)||!Array.isArray(s.debts)||!Array.isArray(s.imports))fail('Formato de copia no válido.');
  const ids=new Set(),importIds=new Set();
  for(const d of s.debts){
   if(!object(d)||!id(d.id)||ids.has(d.id)||!fieldSet(d.fields)||typeof d.notes!=='string'||!Array.isArray(d.actions)||!Array.isArray(d.history)||!['presente','ausente'].includes(d.status))fail('Datos de deuda no válidos en la copia.');
   ids.add(d.id);
   if(d.actions.some(a=>!object(a)||['text','date','author','at'].some(k=>typeof a[k]!=='string')))fail('Gestiones no válidas en la copia.');
   if(d.history.some(h=>!object(h)||typeof h.at!=='string'||typeof h.text!=='string'))fail('Historial no válido en la copia.');
  }
  for(const imp of s.imports){
   if(!object(imp)||!id(imp.id)||importIds.has(imp.id)||['name','loaded','download','hash','mode','scope'].some(k=>typeof imp[k]!=='string')||!isDate(imp.download)||!['initial','update'].includes(imp.mode)||typeof imp.complete!=='boolean'||!Array.isArray(imp.baseline)||imp.baseline.some(x=>!ids.has(x))||!Array.isArray(imp.rows))fail('Importación no válida en la copia.');
   importIds.add(imp.id);const used=new Set();
   for(const r of imp.rows){
    if(!object(r)||!fieldSet(r.fields)||!Number.isInteger(r.row)||!Array.isArray(r.raw)||(r.decision!=='pending'&&!ids.has(r.decision)))fail('Fila de importación no válida en la copia.');
    if(r.decision!=='pending'){if(used.has(r.decision))fail('Dos filas de la copia apuntan a una misma deuda.');used.add(r.decision);}
   }
  }
  return s;
 }
 function incorporate(original,plan,choices){
  const s=clone(original);let imp=s.imports.find(i=>i.id===plan.id);
  if(!imp){
   if(hasPending(s))fail('Resuelve las filas pendientes antes de incorporar otra descarga.');
   if(s.imports.some(i=>i.hash===plan.hash))fail('Este archivo ya se incorporó. Revisa su registro en Importaciones.');
   if(plan.mode==='initial'&&s.debts.length)fail('La carga inicial requiere un seguimiento vacío.');
   if(s.imports.some(i=>i.download>plan.download))fail('La fecha de descarga es anterior a una ya incorporada.');
   imp=clone(plan);imp.loaded=now();s.imports.push(imp);
  }
  const used=new Set(imp.rows.filter(r=>r.decision!=='pending').map(r=>r.decision));
  const debts=new Map(s.debts.map(d=>[d.id,d]));
  for(const r of imp.rows){
   if(r.decision!=='pending')continue;
   const choice=choices[String(r.row)]||'pending';if(choice==='pending')continue;
   const f=r.fields,at=now();let d;
   if(choice==='new'){
    d={id:uid(),fields:Object.fromEntries(Object.entries(f).filter(([k])=>!manual(k))),notes:f.observaciones||'',actions:[],history:[],status:'presente'};
    for(let n=1;n<=10;n++){const text=f['accion'+n]||'',date=f['fecha_accion'+n]||'';if(text||date)d.actions.push({text:text||'(Acción sin texto en origen)',date,author:'Seguimiento importado',at});}
    d.history.push({at,text:'Deuda creada desde '+imp.name,import_id:imp.id});s.debts.push(d);debts.set(d.id,d);
   }else{
    if(imp.mode==='initial')fail('Cada fila inicial debe ser nueva o quedar pendiente.');
    if(used.has(choice))fail('Dos filas no pueden vincularse a la misma deuda.');
    d=debts.get(choice);if(!d||d.fields.personal!==f.personal)fail('La deuda seleccionada no corresponde a esta persona.');
    for(const [k,v] of Object.entries(f)){
     if(manual(k))continue;const old=d.fields[k]||'';
     if(old!==v)d.history.push({at,text:`${fields[k]||k}: ${old||'vacío'} → ${v||'vacío'}`,field:k,before:old,after:v,import_id:imp.id});
     d.fields[k]=v;
    }
    if(Object.entries(f).some(([k,v])=>manual(k)&&v))d.history.push({at,text:'Anotaciones de la descarga conservadas en la importación; las gestiones manuales no se sustituyen.',import_id:imp.id});
    if(d.status==='ausente')d.history.push({at,text:'Vuelve a aparecer en la descarga.',import_id:imp.id});d.status='presente';
   }
   r.decision=d.id;used.add(d.id);
  }
  if(imp.complete&&!imp.rows.some(r=>r.decision==='pending')&&!imp.absence_done&&imp.mode==='update'){
   if(imp.id===s.imports[s.imports.length-1].id){
    for(const id of imp.baseline)if(!used.has(id)){const d=debts.get(id);d.status='ausente';d.history.push({at:now(),text:`No aparece en la descarga ${imp.name}. No implica cancelación.`,import_id:imp.id});}
    imp.absence_done=true;
   }else imp.absence_skipped='No evaluada: existen importaciones posteriores.';
  }
  s.revision=uid();return s;
 }
 function csvParse(text){
  // Cuenta separadores fuera de comillas en la primera fila lógica.
  const counts={';':0,',':0,'\t':0};let quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"')i++;else quoted=!quoted;}else if(!quoted){if(c==='\n'||c==='\r')break;if(Object.hasOwn(counts,c))counts[c]++;}}
  const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
  const rows=[];let row=[],value='',inQuotes=false;
  for(let i=0;i<text.length;i++){
   const c=text[i];
   if(c==='"'){if(inQuotes&&text[i+1]==='"'){value+='"';i++;}else if(inQuotes||value==='')inQuotes=!inQuotes;else value+=c;}
   else if(!inQuotes&&c===delimiter){row.push(value);value='';}
   else if(!inQuotes&&(c==='\n'||c==='\r')){row.push(value);rows.push(row);row=[];value='';if(c==='\r'&&text[i+1]==='\n')i++;}
   else value+=c;
   if(rows.length>20000||row.length>200)fail('Máximo 20.000 filas y 200 columnas.');
  }
  if(inQuotes)fail('El CSV tiene comillas sin cerrar. Vuelve a guardarlo desde Excel.');
  if(value||row.length){row.push(value);rows.push(row);}
  return [{name:'CSV',rows}];
 }
 function xml(text){const doc=new DOMParser().parseFromString(text,'application/xml');if(doc.getElementsByTagName('parsererror').length)fail('El Excel contiene XML no válido.');return doc;}
 const elements=(root,tag)=>Array.from(root.getElementsByTagNameNS('*',tag));
 async function unzip(bytes){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let end=-1;
  for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(view.getUint32(i,true)===0x06054b50){end=i;break;}
  if(end<0)fail('No se reconoce el archivo .xlsx. Si tiene contraseña, guarda una copia sin contraseña.');
  if(view.getUint16(end+4,true)||view.getUint16(end+6,true))fail('Formato ZIP no admitido.');
  let count=view.getUint16(end+10,true),offset=view.getUint32(end+16,true),total=0;
  if(count===65535||offset===0xffffffff)fail('El Excel es demasiado grande.');
  const entries=new Map(),decoder=new TextDecoder();
  for(let n=0;n<count;n++){
   if(offset+46>bytes.length||view.getUint32(offset,true)!==0x02014b50)fail('Archivo Excel incompleto.');
   const flags=view.getUint16(offset+8,true),method=view.getUint16(offset+10,true),compressed=view.getUint32(offset+20,true),size=view.getUint32(offset+24,true),nameLength=view.getUint16(offset+28,true),extra=view.getUint16(offset+30,true),comment=view.getUint16(offset+32,true),local=view.getUint32(offset+42,true);
   if(flags&1)fail('No se admiten archivos con contraseña.');
   total+=size;if(total>80*1024*1024)fail('El Excel descomprimido supera 80 MB.');
   const name=decoder.decode(bytes.subarray(offset+46,offset+46+nameLength));
   entries.set(name,{method,compressed,size,local});offset+=46+nameLength+extra+comment;
  }
  return {has:name=>entries.has(name),text:async name=>{
   const entry=entries.get(name);if(!entry)fail('Falta una parte del Excel: '+name);
   const {local,method,compressed,size}=entry;
   if(local+30>bytes.length||view.getUint32(local,true)!==0x04034b50)fail('Excel dañado.');
   const start=local+30+view.getUint16(local+26,true)+view.getUint16(local+28,true);if(start+compressed>bytes.length)fail('Excel incompleto.');
   const compressedBytes=bytes.subarray(start,start+compressed);let result;
   if(method===0)result=compressedBytes;
   else if(method===8){
    let stream;try{stream=new DecompressionStream('deflate-raw');}catch{fail('Este navegador no puede descomprimir Excel. Abre el archivo HTML en Edge o Chrome actualizado, o guarda el Excel como CSV.');}
    const reader=new Blob([compressedBytes]).stream().pipeThrough(stream).getReader(),parts=[];let length=0;
    for(;;){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>size||length>80*1024*1024){await reader.cancel();fail('Excel con tamaño de descompresión no válido.');}parts.push(value);}
    result=new Uint8Array(length);let cursor=0;for(const part of parts){result.set(part,cursor);cursor+=part.length;}
   }else fail('Compresión de Excel no admitida.');
   if(result.length!==size)fail('Contenido incompleto en el Excel.');
   return decoder.decode(result);
  }};
 }
 async function readXlsx(bytes){
  const archive=await unzip(bytes),wb=xml(await archive.text('xl/workbook.xml')),rels=xml(await archive.text('xl/_rels/workbook.xml.rels'));
  const relationships=new Map(elements(rels,'Relationship').filter(r=>r.getAttribute('TargetMode')!=='External').map(r=>[r.getAttribute('Id'),r.getAttribute('Target')]));
  let strings=[],styles=[],formats=new Map();
  if(archive.has('xl/sharedStrings.xml'))strings=elements(xml(await archive.text('xl/sharedStrings.xml')),'si').map(n=>elements(n,'t').map(t=>t.textContent).join(''));
  if(archive.has('xl/styles.xml')){
   const doc=xml(await archive.text('xl/styles.xml'));formats=new Map(elements(doc,'numFmt').map(n=>[Number(n.getAttribute('numFmtId')),n.getAttribute('formatCode')]));
   const xfs=elements(doc,'cellXfs')[0];if(xfs)styles=elements(xfs,'xf').map(n=>Number(n.getAttribute('numFmtId')||0));
  }
  const date1904=['1','true'].includes(elements(wb,'workbookPr')[0]?.getAttribute('date1904'));
  const sheets=[];
  for(const sheet of elements(wb,'sheet')){
   const id=sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),target=relationships.get(id);
   if(!target)fail('Relación de hoja no reconocida.');
   const segments=(target.startsWith('/')?target.slice(1):'xl/'+target).split('/'),clean=[];for(const p of segments){if(p==='..')clean.pop();else if(p!=='.')clean.push(p);}
   const doc=xml(await archive.text(clean.join('/')));
   if(elements(doc,'mergeCells').length)fail('La hoja contiene celdas combinadas. Usa una tabla sin combinaciones.');
   const rows=[];const sheetData=elements(doc,'sheetData')[0];if(!sheetData){sheets.push({name:sheet.getAttribute('name'),rows});continue;}
   for(const row of elements(sheetData,'row')){
    const rn=Number(row.getAttribute('r')||rows.length+1);if(!Number.isInteger(rn)||rn<1||rn>20000)fail('Máximo 20.000 filas por hoja.');
    while(rows.length<rn)rows.push([]);const values=rows[rn-1];
    for(const cell of elements(row,'c')){
     const letters=(cell.getAttribute('r')||'A').match(/^[A-Z]+/);if(!letters)fail('Celda no reconocida.');let col=0;for(const c of letters[0])col=col*26+c.charCodeAt(0)-64;
     if(col>200)fail('Máximo 200 columnas por hoja.');while(values.length<col)values.push('');
     let value=elements(cell,'v')[0]?.textContent||'';const type=cell.getAttribute('t');
     if(elements(cell,'f').length&&!value)fail('Fórmula sin resultado guardado. Recalcula y guarda el archivo desde Excel.');
     if(type==='s'){if(!Object.hasOwn(strings,Number(value)))fail('Texto de Excel no válido.');value=strings[Number(value)];}
     else if(type==='inlineStr')value=elements(cell,'t').map(n=>n.textContent).join('');
     else if(type==='e')fail('El Excel contiene un error de fórmula: '+value);
     else if(value&&!['str','b','d'].includes(type)){
      const fmt=styles[Number(cell.getAttribute('s')||0)]||0,code=formats.get(fmt)||'',clean=code.replace(/"[^"]*"|\[[^\]]*\]/g,'').toLowerCase();
      if([14,15,16,17,22].includes(fmt)||(clean.includes('d')&&(clean.includes('m')||clean.includes('y')))){
       const serial=Number(value);if(!Number.isFinite(serial))fail('Fecha Excel no válida.');
       value=new Date((date1904?Date.UTC(1904,0,1):Date.UTC(1899,11,30))+Math.floor(serial)*86400000).toISOString().slice(0,10);
      }else if(/^0+$/.test(code)&&/^\d+$/.test(value))value=value.padStart(code.length,'0');
     }
     values[col-1]=value;
    }
   }
   sheets.push({name:sheet.getAttribute('name'),rows});
  }
  if(!sheets.length)fail('El Excel no contiene hojas legibles.');return sheets;
 }
 async function readFile(name,bytes){
  if(bytes.length>15*1024*1024)fail('El archivo supera 15 MB.');
  if(/\.xlsx$/i.test(name))return readXlsx(bytes);
  if(/\.csv$/i.test(name)){let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{text=new TextDecoder('windows-1252').decode(bytes);}return csvParse(text.replace(/^\uFEFF/,''));}
  fail('Admite .xlsx y .csv. Guarda los .xls antiguos como .xlsx desde Excel.');
 }
 async function api(path,p={}){
  if(path==='state')return {state:await get(),fields,token:'local'};
  if(path==='backup')return get();
  if(path==='recovery')return get('recovery');
  if(path==='parse'){
   let sheets,name,hash;
   if(p.demo){sheets=[clone(demoUpdate)];name='Descarga ficticia.xlsx';hash='demo-download-v1';}
   else{const bytes=Uint8Array.from(atob(p.data),c=>c.charCodeAt(0));sheets=await readFile(p.name,bytes);name=p.name;hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');}
   const file_id=uid();files.clear();files.set(file_id,{sheets,name,hash});return {file_id,sheets};
  }
  if(path==='preview'){
   const file=files.get(p.file_id);if(!file)fail('Vuelve a seleccionar el archivo.');const s=await get();
   if(hasPending(s))fail('Hay filas pendientes. Resuélvelas desde Importaciones antes de otra carga.');
   if(s.imports.some(i=>i.hash===file.hash))fail('Este archivo ya se incorporó. Abre Importaciones para consultar el registro.');
   requireDate(p.download);if(s.imports.some(i=>i.download>p.download))fail('La fecha de descarga es anterior a una ya incorporada.');
   const sheet=file.sheets[p.sheet];if(!sheet)fail('Selecciona una hoja válida.');const rows=mapRows(sheet,p.header,p.mapping);
   if(!['initial','update'].includes(p.mode))fail('Tipo de importación incorrecto.');
   if(p.mode==='initial'&&s.debts.length)fail('La carga inicial requiere una base vacía.');
   const scope=(p.scope||'').trim(),complete=!!p.complete;
   if(!rows.length&&(p.mode==='initial'||!complete))fail('No hay filas de datos. Solo una descarga completa puede confirmar un ámbito vacío.');
   if(complete&&scope&&rows.some(r=>r.fields.centro!==scope))fail('Hay filas fuera del centro indicado. Corrige el alcance o la correspondencia de Centro.');
   const plan={id:uid(),name:file.name,hash:file.hash,sheet:sheet.name,headers:sheet.rows[p.header],mapping:p.mapping,rows,loaded:now(),download:p.download,mode:p.mode,complete,scope,baseline:s.debts.filter(d=>!scope||d.fields.centro===scope).map(d=>d.id)};
   plans.set(plan.id,{revision:s.revision,plan});return {plan};
  }
  if(path==='commit'){
   const cached=plans.get(p.id);
   const result=await mutate(p.revision,s=>{
    const plan=cached?.plan||s.imports.find(i=>i.id===p.id);if(!plan)fail('No se encuentra la revisión.');
    if(cached&&cached.revision!==p.revision)fail('Los datos cambiaron. Genera de nuevo la revisión.');return incorporate(s,plan,p.choices||{});
   });plans.delete(p.id);return result;
  }
  if(path==='manual')return mutate(p.revision,s=>{
   const d=s.debts.find(d=>d.id===p.id);if(!d)fail('No se encuentra la deuda.');const author=(p.author||'').trim(),at=now();if(!author)fail('Indica el nombre del gestor.');
   if(p.kind==='action'){if(!p.text?.trim())fail('Escribe la gestión.');if(p.date)requireDate(p.date);d.actions.push({text:p.text.trim(),date:p.date||'',author,at});}
   else{const before=d.notes;d.notes=p.text;d.history.push({at,text:'Observaciones editadas por '+author,before,after:p.text});}return s;
  });
  if(path==='demo')return mutate(p.revision,s=>{
   if(s.debts.length||s.imports.length)fail('El ejemplo solo se puede cargar en un seguimiento vacío.');
   const sheet=clone(demoInitial),mapping=suggest(sheet.rows[0]),rows=mapRows(sheet,0,mapping);
   const plan={id:uid(),name:'Seguimiento ficticio.xlsx',hash:'demo-initial',headers:sheet.rows[0],mapping,sheet:sheet.name,rows,loaded:now(),download:'2026-11-01',mode:'initial',complete:false,scope:'',baseline:[]};
   return incorporate(s,plan,Object.fromEntries(rows.map(r=>[r.row,'new'])));
  });
  if(path==='restore'){validate(p.backup);return mutate(p.revision,()=>clone(p.backup),true);}
  if(path==='clear-demo')return mutate(p.revision,s=>{
   if(!s.imports.length||s.imports.some(i=>!['demo-initial','demo-download-v1'].includes(i.hash)))fail('Solo se puede reiniciar desde aquí un seguimiento formado por ejemplos ficticios.');
   return blank();
  },true);
  fail('Operación no reconocida.');
 }
 return {api,fields,suggest,mapRows,normalizeValue,validate,incorporate,csvParse,readFile,blank,demoInitial,demoUpdate,uid};
})();

if(typeof module!=="undefined")module.exports=LocalEngine;
