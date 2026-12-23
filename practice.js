(()=>{
const $=id=>document.getElementById(id),week=document.querySelector('#weekly header select');
const section=document.createElement('details');section.id='practice';$('places').before(section);
section.innerHTML='<summary>Vorleseprobe · Punkt 3</summary><div id="practiceInfo"></div><div id="practiceRun"><div class="clock"><output id="clock">0:00</output><span id="remaining">4:00 verbleibend</span></div><div class="wbar"><button id="watch">Start</button><button id="resetTime">Zurücksetzen</button></div><label>Lesetext oder eigene Lesehinweise<textarea id="readingText" placeholder="Füge hier den Bibeltext ein oder notiere deine Lesehinweise."></textarea></label><div class="wbar"><button id="breakHere">Pause einfügen</button><button id="emphasis">Wort betonen</button></div><small>Setze den Cursor an die Pause oder wähle ein Wort aus. Beim Vorlesen erscheint die Betonung fett.</small><p id="readOut"></p></div>';
let start=0,elapsed=0,interval,active;
const text=$('readingText'),fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
function tick(){const sec=Math.floor((elapsed+(start?performance.now()-start:0))/1000);$('clock').textContent=fmt(sec);$('remaining').textContent=sec>240?fmt(sec-240)+' über 4 Minuten':fmt(240-sec)+' verbleibend';$('remaining').style.color=sec>240?'#943723':'#285a4a'}
function stop(){if(start)elapsed+=performance.now()-start;start=0;clearInterval(interval);$('watch').textContent=elapsed?'Weiter':'Start';tick()}
$('watch').onclick=()=>{if(start)return stop();start=performance.now();$('watch').textContent='Pause';interval=setInterval(tick,220)};
$('resetTime').onclick=()=>{stop();elapsed=0;$('watch').textContent='Start';tick()};
function draw(){const out=$('readOut');out.replaceChildren();for(const part of text.value.split(/(\*\*[^*]+\*\*|‖)/g)){if(part.startsWith('**')&&part.endsWith('**')&&part.length>4){const b=document.createElement('strong');b.textContent=part.slice(2,-2);out.append(b)}else out.append(part)}}
text.oninput=()=>{handNotes()['practice:'+active]=text.value;handChanged();draw()};
$('breakHere').onclick=()=>{text.setRangeText(' ‖ ',text.selectionEnd,text.selectionEnd,'end');text.oninput();text.focus()};
$('emphasis').onclick=()=>{let a=text.selectionStart,b=text.selectionEnd;if(a===b){text.focus();return}text.setRangeText('**'+text.value.slice(a,b)+'**',a,b,'end');text.oninput();text.focus()};
function update(){
 if(active!==week.value)$('resetTime').click();active=week.value;
 const m=window.mwbMeta?.[active],info=$('practiceInfo');info.replaceChildren();
 const add=(tag,str)=>{const n=document.createElement(tag);n.textContent=str;info.append(n);return n};
 if(m){add('h3',m.reading);add('strong',m.lesson);add('p',m.tip);const link=add('a','Im Arbeitsheft nachlesen ↗');link.target='_blank';link.rel='noopener';link.href='https://wol.jw.org/de/wol/d/r10/lp-x/'+m.doc}
 else add('p','Für diese Woche ist noch kein Lesetext hinterlegt. Bitte prüfe Abschnitt und Zeit im Arbeitsheft.');
 text.value=handNotes()['practice:'+active]||'';draw()
}
week.addEventListener('change',update);const previous=window.refreshWeek;window.refreshWeek=()=>{previous();update()};update();
const skip=new Set('auch sehr mehr schon doch sind sich meine meiner wenn oder seinen weil aber diese dieser dieses einer einen einem sein eine mich haben immer dann über dass ganz noch viel kann damit möchte meine ihnen alles mich wird denn dort geht nicht sich habe haben bitte werden etwas durch einem hatte gerade manchmal besonders einmal finde macht würde vielleicht schon wurde könnte selbst jemanden unser ihre einer seiner seinem seinem jetzt'.split(' '));
function words(str){const list=[...new Set(str.match(/[\p{L}]{4,}/gu)||[])].filter(word=>!skip.has(word.toLowerCase()));return [...list.filter(w=>/^[A-ZÄÖÜ]/.test(w)),...list.filter(w=>!/^[A-ZÄÖÜ]/.test(w))].slice(0,3).join(' · ')}
window.addCue=(box,x,p,meeting)=>{
 const key='cue:'+p+':'+x.id,details=document.createElement('details');details.className='thought cues';
 const top=document.createElement('summary');top.textContent='Frei sprechen · drei Stichwörter';details.append(top);box.append(details);
 const line=document.createElement('p');details.append(line);
 const auto=()=>{const answer=meeting?x.answer:box.querySelector('textarea').value;return x.id==='2-2'&&p===0&&answer===x.base?'Hinfallen · Hand reichen · Hilfe annehmen':words(answer)};
 const render=()=>{line.textContent=handNotes()[key]||auto()||'Noch kein Kommentar vorhanden.'};render();
 if(meeting){details.ontoggle=()=>{box.querySelectorAll('.spoken').forEach(el=>el.hidden=details.open)};return}
 const field=document.createElement('input');field.placeholder='Eigene Stichwörter, durch Kommas getrennt';field.setAttribute('aria-label','Eigene Stichwörter');field.value=handNotes()[key]||'';details.append(field);
 field.oninput=()=>{handNotes()[key]=field.value;handChanged();render()};box.querySelector('textarea').addEventListener('input',render);
 const reset=document.createElement('button');reset.textContent='Aus Kommentar ableiten';reset.onclick=()=>{field.value='';field.oninput()};details.append(reset);
};
window.refreshWeek();
})();
