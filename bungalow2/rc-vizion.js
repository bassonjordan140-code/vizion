/* BUNGALOW 2 — remplissage d'un outil RC V2.2 depuis un export ViZion « Rétrocommissioning ».
   Entrée : le classeur Outil_RC (.xlsm/.xlsx, copie vierge ou en cours), le retro.json exporté par ViZion
   (docs/FORMAT_RETRO.md du dépôt ViZion) et, facultatif, les photos du dossier photos/ du zip.
   Sortie : le classeur rempli. Comme pour rc.js, le classeur n'est jamais reconstruit : seules les cellules
   listées dans `ecritures` sont réécrites dans le XML des feuilles (macros, mise en forme, formules intactes).
   Dépend de rc.js (RC.lire / RC.ecrire) et de JSZip. */
(function(root){
'use strict';
const RC=()=>root.RC;
const FORMAT='vizion-retrocommissioning';
const pl=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
const enc=s=>String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const nCol=s=>[...s].reduce((a,k)=>a*26+k.charCodeAt(0)-64,0);
const EMU=9525;
/* textes d'attente du modèle vierge (numéro d'action « 1 - », XXXXXX, NOM DE L'HOTEL, cases ☐/☑) : ce n'est pas une saisie remplacée */
const ATTENTE=/^\s*\d+\s*-?\s*$|X{2,}|NOM DE L'HOTEL\s*$|^\s*[\u2610\u2611]\s*$/i;

function reconnu(j){return !!(j&&j.meta&&j.meta.format===FORMAT&&Array.isArray(j.ecritures))}

/* ---------- Synthèse : lignes supplémentaires (copie de la dernière ligne du tableau) ---------- */
function etendreSynthese(S,jusqua){
 const rows=[...S.xml.matchAll(/<row\b[^>]*\br="(\d+)"/g)].map(m=>+m[1]),der=Math.max(...rows);
 if(jusqua<=der)return 0;
 const m=new RegExp(`<row\\b(?=[^>]*\\br="${der}")[^>]*>.*?</row>`,'s').exec(S.xml);if(!m)return 0;
 let neuf='';
 for(let r=der+1;r<=jusqua;r++)neuf+=m[0].replace(new RegExp(`\\br="([A-Z]*)${der}"`,'g'),`r="$1${r}"`).replace(/<c\b([^>]*)\bt="\w+"([^>]*)>.*?<\/c>/gs,'<c$1$2/>').replace(/(<c\b[^>]*[^\/])>\s*<v>[^<]*<\/v>\s*<\/c>/g,'$1/>');
 S.xml=S.xml.slice(0,m.index+m[0].length)+neuf+S.xml.slice(m.index+m[0].length);
 S.xml=S.xml.replace(/<dimension ref="([A-Z]+\d+):([A-Z]+)\d+"\/>/,(x,a,b)=>`<dimension ref="${a}:${b}${jusqua}"/>`);
 for(const c of Object.keys(S.c))if(+/\d+/.exec(c)[0]>der)delete S.c[c];
 return jusqua-der}

/* ---------- Dimensions d'un JPEG / PNG (pour tenir dans la cellule sans déformer) ---------- */
function tailleImage(b){
 if(b[0]===0xff&&b[1]===0xd8){let i=2;while(i<b.length-9){if(b[i]!==0xff){i++;continue}const t=b[i+1];
  if(t>=0xc0&&t<=0xcf&&t!==0xc4&&t!==0xc8&&t!==0xcc)return{h:b[i+5]*256+b[i+6],w:b[i+7]*256+b[i+8]};
  i+=2+b[i+2]*256+b[i+3]}}
 if(b[0]===0x89&&b[1]===0x50)return{w:(b[16]<<24|b[17]<<16|b[18]<<8|b[19])>>>0,h:(b[20]<<24|b[21]<<16|b[22]<<8|b[23])>>>0};
 return{w:4,h:3}}

/* ---------- Onglet Photos : images placées dans les cellules « image » + légende dans l'étiquette ---------- */
async function placerPhotos(W,json,photos){
 const zip=W.zip,rap={placees:0,sansFichier:[],horsModele:0};
 const lis=async p=>{const f=zip.file(p);return f?f.async('string'):''};
 const wbRel=await lis('xl/_rels/workbook.xml.rels');
 const m=[...W.wb.matchAll(/<sheet\b[^>]*>/g)].map(x=>x[0]).find(t=>pl(/\bname="([^"]*)"/.exec(t)[1])==='photos');
 if(!m)return{...rap,erreur:"Onglet Photos introuvable."};
 const rid=/\br:id="([^"]+)"/.exec(m)[1],cible=new RegExp(`<Relationship\\b[^>]*\\bId="${rid}"[^>]*>`).exec(wbRel)[0],tg=/Target="([^"]+)"/.exec(cible)[1];
 const sp=tg.startsWith('/')?tg.slice(1):'xl/'+tg,nom=sp.split('/').pop(),rp=`xl/worksheets/_rels/${nom}.rels`;
 let sx=await lis(sp);
 const liste=(json.photos?.liste||[]).filter(p=>p.emplacement&&!p.horsModele);
 rap.horsModele=(json.photos?.liste||[]).filter(p=>p.horsModele||!p.emplacement).length;
 const items=[];
 for(const p of liste){const oct=photos&&photos[p.fichier];if(!oct){rap.sansFichier.push(p.fichier);continue}items.push({p,oct})}
 /* étiquettes : « Réf. : N - Fiche » */
 for(const p of liste){const ref=p.emplacement.etiquette,t=`Réf. : ${p.ref} - ${p.fiche}`;
  const re=new RegExp(`<c\\b(?=[^>]*\\br="${ref}")([^>]*?)(?:/>|>.*?</c>)`,'s'),c=re.exec(sx);
  if(c)sx=sx.replace(re,`<c${c[1].replace(/\s+t="\w+"/,'').replace(/\s*\/?$/,'')} t="inlineStr"><is><t>${enc(t)}</t></is></c>`)}
 if(items.length){
  const N=Math.floor(Math.random()*1e6);let corps='';let n=0;
  const largeur=(/<col\b[^>]*min="2"[^>]*width="([\d.]+)"/.exec(sx)?.[1]||30.8)*7+5,pxW=Math.floor(largeur)-8;
  for(const{p,oct}of items){n++;
   const img=p.emplacement.image,[,col,lig]=/([A-Z]+)(\d+)/.exec(img),rh=+(new RegExp(`<row\\b(?=[^>]*\\br="${lig}")[^>]*\\bht="([\\d.]+)"`).exec(sx)?.[1]||100),pxH=Math.floor(rh*96/72)-6;
   const t=tailleImage(oct),k=Math.min(pxW/t.w,pxH/t.h),w=Math.max(1,Math.round(t.w*k)),h=Math.max(1,Math.round(t.h*k));
   const ext=/\.png$/i.test(p.fichier)?'png':'jpg',mp=`xl/media/vz${N}_${String(p.ref).padStart(2,'0')}.${ext}`;
   zip.file(mp,oct);
   corps+=`<xdr:oneCellAnchor><xdr:from><xdr:col>${nCol(col)-1}</xdr:col><xdr:colOff>${Math.round((pxW-w)/2+3)*EMU}</xdr:colOff><xdr:row>${+lig-1}</xdr:row><xdr:rowOff>${Math.round((pxH-h)/2+3)*EMU}</xdr:rowOff></xdr:from><xdr:ext cx="${w*EMU}" cy="${h*EMU}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${100+n}" name="Photo Réf ${p.ref}" descr="${enc(p.fiche+' - '+(p.champ||''))}"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="rIdP${n}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${w*EMU}" cy="${h*EMU}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>`;
   rap.placees++}
  const dn=`vzphotos${N}`,dp=`xl/drawings/${dn}.xml`;
  zip.file(dp,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">${corps}</xdr:wsDr>`);
  zip.file(`xl/drawings/_rels/${dn}.xml.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${items.map((x,i)=>`<Relationship Id="rIdP${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/vz${N}_${String(x.p.ref).padStart(2,'0')}.${/\.png$/i.test(x.p.fichier)?'png':'jpg'}"/>`).join('')}</Relationships>`);
  let rels=await lis(rp);
  const rel=`<Relationship Id="rIdVzDr" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/${dn}.xml"/>`;
  rels=rels?rels.replace('</Relationships>',rel+'</Relationships>'):`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel}</Relationships>`;
  zip.file(rp,rels);
  if(/<drawing\b/.test(sx))rap.erreur="L'onglet Photos contient déjà un dessin : photos ajoutées à côté non gérées.";
  else{const tag='<drawing r:id="rIdVzDr"/>',pos=['<legacyDrawing','<legacyDrawingHF','<picture','<oleObjects','<controls','<webPublishItems','<tableParts','<extLst','</worksheet>'].map(k=>sx.indexOf(k)).filter(i=>i>=0).sort((a,b)=>a-b)[0];
   sx=sx.slice(0,pos)+tag+sx.slice(pos);
   if(!/xmlns:r=/.test(sx.slice(0,800)))sx=sx.replace('<worksheet ','<worksheet xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ')}
  let ct=await lis('[Content_Types].xml');
  for(const e of ['jpg','png'])if(!new RegExp(`<Default[^>]*Extension="${e}"`,'i').test(ct))ct=ct.replace(/(<Types\b[^>]*>)/,`$1<Default Extension="${e}" ContentType="image/${e==='jpg'?'jpeg':'png'}"/>`);
  ct=ct.replace('</Types>',`<Override PartName="/${dp}" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>`);
  zip.file('[Content_Types].xml',ct)}
 zip.file(sp,sx);return rap}

/* ---------- Analyse (sans rien écrire) ---------- */
function preparer(W,json){
 const cle=n=>Object.keys(W.F).find(k=>pl(k)===pl(n)),ch=[],inconnues=new Set(),surFormule=[],ecrases=[];
 const maxSyn=json.ecritures.filter(e=>pl(e.feuille)==='synthese').reduce((m,e)=>Math.max(m,+/\d+/.exec(e.cellule)[0]),0);
 for(const e of json.ecritures){const f=cle(e.feuille);if(!f){inconnues.add(e.feuille);continue}
  const c=W.F[f].c[e.cellule],force=!!e.ecraseFormule;
  if(c?.f&&!c.fixe&&!force){surFormule.push(`${f}!${e.cellule}`);continue}
  if(c&&c.v!==''&&!c.f&&!ATTENTE.test(c.v)&&String(c.v).trim()!==String(e.valeur).trim())ecrases.push({f,ref:e.cellule,avant:c.v,apres:e.valeur});
  ch.push({f,ref:e.cellule,v:e.valeur,t:force?'gain':'vizion'})}
 return{ch,inconnues:[...inconnues],surFormule,ecrases,maxSyn}}

async function analyser(JSZip,buf,json){
 if(!reconnu(json))throw new Error("Ce fichier n'est pas un export ViZion « Rétrocommissioning » (retro.json).");
 const W=await RC().lire(JSZip,buf),P=preparer(W,json);
 return{W,...P,fiches:json.fiches.filter(f=>f.concernee).length,photos:(json.photos?.liste||[]).length}}

/* ---------- Remplissage ---------- */
async function appliquer(JSZip,buf,json,photos){
 const A=await analyser(JSZip,buf,json),W=A.W;
 const S=Object.entries(W.F).find(([k])=>pl(k)==='synthese')?.[1];
 const nouvelles=S&&A.maxSyn?etendreSynthese(S,A.maxSyn):0;
 const ph=await placerPhotos(W,json,photos||{});
 /* RC.ecrire recopie l'onglet Rapport depuis son XML d'origine : une écriture directe dans Rapport y serait perdue.
    On écrit donc d'abord les fiches et la Synthèse, puis le Rapport (page de garde, cases) dans une seconde passe. */
 const dansRapport=c=>pl(c.f)==='rapport',r1=await RC().ecrire(W,A.ch.filter(c=>!dansRapport(c)));
 let r=r1;const cr=A.ch.filter(dansRapport);
 if(cr.length){const W2=await RC().lire(JSZip,r1.out),r2=await RC().ecrire(W2,cr);r={out:r2.out,rates:r1.rates.concat(r2.rates)}}
 return{out:r.out,rapport:{ecritures:A.ch.length-r.rates.length,rates:r.rates,inconnues:A.inconnues,surFormule:A.surFormule,ecrases:A.ecrases,lignesSyntheseAjoutees:nouvelles,photos:ph,nonPlaces:(json.extensions||[]).length?{motif:'Le modèle Excel ne prévoit que 2 piscines et 2 jacuzzis : blocs n°3 et suivants à ajouter à la main',blocs:json.blocsSupplementaires||[],cellules:json.extensions.length}:null,aRemplirParWiffor:(json.fiches||[]).filter(f=>f.concernee&&(f.aRemplirParWiffor||[]).length).map(f=>({fiche:f.titre,cellules:f.aRemplirParWiffor.map(w=>w.cellule)})),aRemplirParArtefact:(json.fiches||[]).filter(f=>f.concernee&&(f.aRemplirParArtefact||[]).length).map(f=>({fiche:f.titre,cellules:f.aRemplirParArtefact.map(w=>w.cellule)}))}}}

root.RCV={reconnu,analyser,appliquer,preparer};
})(typeof window!=='undefined'?window:globalThis);
