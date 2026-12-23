(()=>{
const books='1. Mose|2. Mose|3. Mose|4. Mose|5. Mose|Josua|Richter|Ruth|1. Samuel|2. Samuel|1. Könige|2. Könige|1. Chronika|2. Chronika|Esra|Nehemia|Esther|Hiob|Psalm|Sprüche|Prediger|Hohes Lied|Jesaja|Jeremia|Klagelieder|Hesekiel|Daniel|Hosea|Joel|Amos|Obadja|Jona|Micha|Nahum|Habakuk|Zephanja|Haggai|Sacharja|Maleachi|Matthäus|Markus|Lukas|Johannes|Apostelgeschichte|Römer|1. Korinther|2. Korinther|Galater|Epheser|Philipper|Kolosser|1. Thessalonicher|2. Thessalonicher|1. Timotheus|2. Timotheus|Titus|Philemon|Hebräer|Jakobus|1. Petrus|2. Petrus|1. Johannes|2. Johannes|3. Johannes|Judas|Offenbarung'.split('|');
const max=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const $=id=>document.getElementById(id),panel=document.createElement('details');panel.id='places';
panel.innerHTML='<summary>Wo sind meine JW-Notizen?</summary><p>Wähle eine .jwlibrary-Datei. Die App liest deine Notizen nur auf diesem Gerät. Sie ändert keine Sicherung.</p><input type="file" id="localNotes" accept=".jwlibrary" aria-label="Sicherung für den Notizcheck"><p id="placeState" role="status"></p><div id="placeCheck"></div><h3>Frühere Notiz zum Vers</h3><form id="verseFind"><label>Bibelbuch<select id="bbook"></select></label><label>Kapitel<input required type="number" min="1" value="8" id="bchap"></label><label>Vers<input required type="number" min="1" max="176" value="12" id="bverse"></label><button>Vers nachschlagen</button></form><div id="placeResult"></div><button id="discardNotes" hidden>Geladene Notizen entfernen</button>';
$('audit').after(panel);
const chooser=document.createElement('label');chooser.className='localChooser';chooser.textContent='JW-Library-Sicherung auswählen';$('localNotes').before(chooser);chooser.append($('localNotes'));
const make=(parent,tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;parent.append(n);return n};
books.forEach((b,i)=>$('bbook').add(new Option(b,i+1)));$('bbook').value='26';
let data=null;
const week=document.querySelector('#weekly header select');
function current(){return window.mwbMeta?.[week.value]}
function readVerse(book,ch,v){return [...(data?.passages.get([book,ch,v].join(':'))?.values()||[])]}
function check(){
 const root=$('placeCheck');root.replaceChildren();
 if(!current()){make(root,'p','Für diese Woche sind die Notizorte im Arbeitsheft noch nicht hinterlegt. Du kannst einzelne Bibelverse nachschlagen.');return}
 const m=current(),record=data?.weeks?.[week.value],chapter=Number(m.chapter),verse=Number(m.verse);
 make(root,'h3',week.selectedOptions[0].textContent);
 const link=make(root,'a','Punkt 3 · '+m.reading+' ↗');link.href='https://wol.jw.org/de/wol/d/r10/lp-x/'+m.doc;link.target='_blank';link.rel='noopener noreferrer';
 const lines=[['Geistige Schätze · Antwortfeld „Beim Bibellesen“',record?.field?.length],['Punkt 3 · Notiz an Überschrift oder Lesestelle',record?.lesson?.length],['Hesekiel '+chapter+':'+verse+' · direkt am Vers',readVerse(26,chapter,verse).filter(n=>n.attached).length]];
 for(const [name,count] of lines){
 const row=make(root,'div','');row.className='placeRow';make(row,'span',name);const badge=make(row,'strong',!data||count==null?'Ungeprüft':count?'Vorhanden':'Fehlt');badge.className=!data||count==null?'':count?'yes':'missing';
 }
 if(!data)return;
 const open=make(root,'details','');make(open,'summary','Einträge im Arbeitsheft ansehen');
 for(const [value] of record?.field||[])make(open,'p',value);
 for(const [title,value] of record?.lesson||[]){make(open,'strong',title||'Punkt 3');make(open,'p',value||'')}
 if(!record?.field?.length&&!record?.lesson?.length)make(open,'p','Keine Einträge an den geprüften Orten gefunden.');
 make(root,'p','Geprüft wird der Ablageort, nicht die inhaltliche Richtigkeit. Eine allgemeine Arbeitsheftnotiz zählt nicht als Notiz zu Punkt 3.');
 const verses=make(root,'div','');
 const start=7+2*Number(week.value);
 for(const c of new Set([start,start+1,chapter]))for(let v=1;v<=176;v++){
 const count=readVerse(26,c,v).length;
 if(count||c===chapter&&v===verse){const b=make(verses,'button','Hesekiel '+c+':'+v+' ('+count+')');b.onclick=()=>go(26,c,v)}
 }
}
function show(){
 const book=+$('bbook').value,ch=+$('bchap').value,v=+$('bverse').value;
 const key=[book,ch,v].join(':'),title=books[book-1]+' '+ch+':'+v,root=$('placeResult');root.replaceChildren();
 if(!$('verseFind').checkValidity())return;
 const list=readVerse(book,ch,v);
 make(root,'h3',title);
 const grid=make(root,'div','');grid.className='pair';
 const past=make(grid,'div','');make(past,'strong','Aus deiner Sicherung');
 if(!data)make(past,'p','Noch keine Datei ausgewählt.');
 else if(!list.length)make(past,'p','Für diese Versangabe wurde keine direkt zugeordnete Notiz gefunden. Prüfe bei längeren Passagen auch den Anfangsvers.');
 for(const item of list){
 const detail=make(past,'details','');make(detail,'summary',(item.attached?'Versnotiz':'Über Markierung')+' · '+(item.edition||'Bibel'));if(item.title)make(detail,'strong',item.title);make(detail,'p',item.content||'');
 }
 const fresh=make(grid,'div','');make(fresh,'strong','Neuer Gedanke');
 const t=make(fresh,'textarea','');t.setAttribute('aria-label','Neuer Gedanke zu '+title);
 const row=window.janMWB?.[week.value]?.find(r=>r.label.includes('Beim Bibellesen'));
 const proposal=key==='26:8:12'?studyCards(1,0)[2].answer:key==='26:7:19'?studyCards(1,0)[1].answer:row&&key==='26:'+current().chapter+':'+current().verse?extraCards(Number(week.value),1,0).find(c=>c.label===row.label)?.answer||'':'';
 t.value=handNotes()['verse:'+key]??proposal;t.placeholder='Was ist mir diesmal aufgefallen?';
 t.oninput=()=>{handNotes()['verse:'+key]=t.value;handChanged()};
 const copy=make(fresh,'button','Gedanken kopieren');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(title+'\n'+t.value);copy.textContent='Kopiert'}catch{t.focus();t.select();copy.textContent='Text ausgewählt · manuell kopieren'}};
 make(root,'p','Eigene Entwürfe über „Fortschritt sichern / laden“ mitnehmen. Die gelesenen JW-Notizen werden nicht in die Fortschrittsdatei übernommen.');
}
function go(b,c,v){$('bbook').value=b;$('bchap').max=max[b-1];$('bchap').value=c;$('bverse').value=v;show()}
$('bchap').max=48;
$('bbook').onchange=()=>{go(+$('bbook').value,1,1)};
$('verseFind').onsubmit=e=>{e.preventDefault();show();$('placeResult').scrollIntoView({block:'center'})};
for(const id of ['bchap','bverse'])$(id).oninput=()=>$('placeResult').replaceChildren();
function clear(){data=null;$('localNotes').value='';$('discardNotes').hidden=true;$('placeState').textContent='';check();show()}
$('discardNotes').onclick=clear;
$('localNotes').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;clear();e.target.disabled=true;$('placeState').textContent='Prüfe die Datei auf deinem Gerät …';
 try{data=await readNotePlaces(f);$('placeState').textContent='Geladen: '+f.name;$('discardNotes').hidden=false;check();show()}
 catch{clear();$('placeState').textContent='Datei nicht lesbar. Bitte eine gültige JW-Library-Sicherung wählen (max. 512 MB, Datenbank 96 MB).'}
 finally{e.target.disabled=false}
};
week.addEventListener('change',()=>{check();const m=current();if(m)go(26,m.chapter,m.verse);else show()});
panel.ontoggle=()=>{if(panel.open){check();show()}};
const prev=window.refreshWeek;window.refreshWeek=()=>{prev();show()};
check();if(current())go(26,current().chapter,current().verse);else show();
})();
