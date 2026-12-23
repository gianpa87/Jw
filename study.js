(()=>{
const desk=document.createElement('section');desk.id='desk';
const master=document.querySelector('#master');
master.before(desk);
desk.innerHTML=`<div class="intro"><small>MEINE VORBEREITUNG</small><h2>Wo mache ich weiter?</h2><select aria-label="Studium auswählen" id="topic"><option>Jonathan · Kapitel 22</option><option>Arbeitsheft · Leben und Dienst</option><option>Wachtturm · Studium</option></select></div>
<div class="flow"><div id="tally"></div><progress max="31" value="0"></progress><span id="next" class="light"></span>
<div class="line"><button class="go" id="resume">Hier weitermachen</button><button id="reviewWeek">Wochenrückblick</button></div>
<details id="checkJW"><summary>JW-Library-Sicherung vergleichen</summary><div id="diff"></div></details>
<details id="trail"><summary>Fortschritt sichern oder laden</summary><p>Vor dem Schließen Kommentare, Familienauswahl, Wochencheck, Sterne und Master-Vorlagen sichern. Nach einer Aktualisierung diese Datei laden, um deine Fassung mit dem aktuellen Vorschlag zu vergleichen. Keine JW-Library-Sicherung.</p>
<div class="line"><button id="storeFlow">Fortschritt sichern</button><label class="load">Datei laden<input type="file" id="loadFlow" accept=".json,application/json"></label></div><p role="status" id="loadStatus"></p></details>
<p id="unsaved">Fortschritt als Datei sichern oder automatisches Speichern einschalten.</p></div>`;
const get=id=>document.getElementById(id),topic=get('topic'),select=master.querySelector('select');
if(window.mountCompare)window.mountCompare(get('diff'));
get('diff').insertAdjacentHTML('afterbegin','<p><b>21.–27. Dezember 2026 · Neue Kopie erstellen</b><br>Erst deine aktuelle Sicherung wählen, dann „Woche-21-27-Dezember-2026-Geprueft.jwlibrary“. Nur ausgewählte Einträge aus der zweiten Datei gelangen in die Kopie. Eigene App-Entwürfe werden nicht automatisch übernommen.</p>');
const steps=[...master.querySelectorAll('details')];
const original=steps.map(d=>d.querySelector('textarea'));
const source=['https://wol.jw.org/de/wol/d/r10/lp-x/1102025922','https://wol.jw.org/de/wol/d/r10/lp-x/202026408','https://wol.jw.org/de/wol/d/r10/lp-x/2026604'];
const prompts={1:['Was sagt der Text?','Was schließe ich daraus?'],2:['Konkrete Situation','Mein Ziel','Kleiner Schritt: Was, wann und wie?','Wie gebe ich den Gedanken weiter?'],3:['Prüffrage','Worin möchte ich selbst ein Vorbild sein?'],7:['Frage für die Familie','Gemeinsame Aktivität'],9:['Einfacher Kommentar'],17:['Bibelstelle','Zusammenhang'],26:['Frage zum Wiederholen','Antwort in eigenen Worten'],27:['Vertiefungsfrage','Mein Gedanke'],28:['Wochenziel','Gebetsgedanke'],29:['Was ist gelungen?','Was möchte ich ändern?','Nächster Schritt'],30:['Mein Merksatz']};
const blank=()=>Array.from({length:31},(_,i)=>({text:'',quote:'',ref:'',status:0,extra:(prompts[i]||[]).map(()=>''),verified:false}));
let work=[blank(),blank(),blank()],active=0,dirty=false;
work[0].forEach((v,i)=>{v.text=masterBodies[i];v.status=1});
work[0][2].extra[1]='Diese Woche einen entmutigten Freund anrufen.';
const stateNames=['Offen','Entwurf','Von mir geprüft','Erledigt'];
const ui=steps.map((d,i)=>{
 const div=document.createElement('div');div.className='stage';
 div.innerHTML=`<label>Bearbeitungsstand<select>${stateNames.map(x=>'<option>'+x+'</option>').join('')}</select></label><p class="helper">Eigene Gedanken und Vorschläge sind keine Originalzitate.</p><a target="_blank" rel="noopener">Original nachlesen ↗</a><label>Originalabsatz zum Abgleichen<textarea placeholder="Absatz unverändert einfügen"></textarea></label><label>Exakte Markierstelle<textarea placeholder="Zusammenhängende Wörter aus diesem Absatz"></textarea></label><p class="match" role="status"></p><blockquote></blockquote>`;
 const [ref,quote]=div.querySelectorAll('textarea'),status=div.querySelector('select'),preview=div.querySelector('blockquote');
 const extras=(prompts[i]||[]).map(title=>{const l=document.createElement('label');l.textContent=title;const t=document.createElement('textarea');l.append(t);div.append(l);return t});
 if(i===29){const target=document.createElement('div');target.className='target';target.id='recap';div.prepend(target)}
 const txt=original[i];txt.before(Object.assign(document.createElement('p'),{textContent:'Studiennotiz · eigener Entwurf'}));d.append(div);
 function match(){
  const q=quote.value.trim(),r=ref.value,k=r.indexOf(q);
  const ok=!!q&&k>=0&&!q.includes('…')&&!q.includes('...');
  div.querySelector('.match').textContent=!q?'Keine Markierstelle ausgewählt.':ok?'Wortlaut im eingefügten Absatz gefunden. Bitte inhaltlich selbst prüfen.':'Kein zusammenhängender Treffer. Bleibt Entwurf.';
  preview.replaceChildren();
  if(ok){const mark=document.createElement('mark');mark.textContent=q;preview.append(r.slice(0,k),mark,r.slice(k+q.length))}
  return ok;
 }
 function change(e){
  const row=work[active][i];Object.assign(row,{text:txt.value,ref:ref.value,quote:quote.value,verified:match(),extra:extras.map(x=>x.value)});
  if(e.target===status)row.status=status.selectedIndex;else row.status=1;
  status.selectedIndex=row.status;dirty=true;refresh();
 }
 txt.addEventListener('input',change);div.addEventListener('input',change);
 status.addEventListener('change',change);
 return ()=>{const row=work[active][i];txt.value=row.text;txt.oninput();ref.value=row.ref;quote.value=row.quote;status.selectedIndex=row.status;extras.forEach((t,j)=>t.value=row.extra[j]);div.querySelector('a').href=source[active];row.verified=match()};
});
function refresh(){
 const rows=work[active],done=rows.filter(x=>x.status===3).length,next=rows.findIndex(x=>x.status!==3);
 get('tally').textContent=done+' von 31 erledigt · '+rows.filter(x=>x.status===2).length+' geprüft';
 desk.querySelector('progress').value=done;get('next').textContent=next<0?'Alle Punkte erledigt':masterNames[next];
 get('resume').disabled=next<0;
 steps.forEach((d,i)=>{const h=d.querySelector('summary');h.dataset.done=rows[i].status===3?'yes':'no';h.textContent=(rows[i].status===3?'✓ ':'')+masterNames[i]});
 get('recap').textContent='Deine Ziele aus Punkt 3 und 29\n'+([rows[2].extra[1],rows[28].extra[0]].filter(x=>x.trim()).join('\n')||'Noch kein Ziel eingetragen.')+'\nDein nächster Schritt: '+(rows[2].extra[2]||'noch offen');
 if(dirty){get('unsaved').textContent='Änderungen noch nicht gesichert. Vor dem Schließen Fortschritt sichern.';window.scheduleStudioSave?.()}
}
const kids=[
[['Mut','Jonathan ging mit seinem Waffenträger zu den Philistern. Er vertraute darauf, dass Jehova ihnen helfen konnte.'],
['Freundschaft','Jonathan besuchte David, als David sich verstecken musste. Er machte ihm Mut.'],
['Demut','Jonathan war der Sohn des Königs. Trotzdem wollte er, dass David König wird.'],
['Loyalität','Jonathan warnte David, obwohl sein eigener Vater David töten wollte.'],
['Mut nachahmen','Wenn andere über meinen Freund lachen, kann ich sagen: „Hört bitte auf.“'],
['Das große Ganze · Jehova','Jehova kann mir durch einen guten Freund Mut machen.'],
['Das große Ganze · Jehovas Vorhaben','Jehova hatte David als König ausgesucht. Jonathan half David, statt selbst König werden zu wollen.'],
['Das große Ganze · Mein Wunsch','Ich würde Jonathan fragen: „Wie hast du dich gefühlt, als David den Riesen besiegt hat?“']],
[['Hesekiel 7:19 · Erfüllung','Wenn Jehovas Tag kommt, kann Geld niemanden retten.'],
['Hesekiel 7:19 · Für mich','Ich möchte mehr auf Jehova vertrauen als auf Geld.'],
['Bibellesen · Hesekiel 8:12','Die Männer dachten, Jehova sieht sie nicht. Ich möchte auch das Richtige tun, wenn ich allein bin.'],
['Treue','Wenn ich Jehova treu bleibe, freut er sich. Das macht mich auch glücklich.'],
['Folgen','Wenn ich etwas Falsches tue, kann ich ein schlechtes Gewissen bekommen.'],
['Neue Welt','Ich freue mich darauf, dass niemand mehr krank wird.']],
[['1','Manche wollen ganz viele Freunde haben. Andere denken, sie brauchen gar keine.'],
['2a','Jesus nannte die Apostel seine Freunde. Er sagte ihnen, wie viel es ihm bedeutete, dass sie bei ihm geblieben waren.'],
['2b','Wenn ich hinfalle, hilft mir eine Freundin wieder auf. Sie kann mir auch Mut machen, wenn ich traurig bin.'],
['3','Wir lernen von Daniel, wie gute Freunde uns helfen, Jehova treu zu bleiben. Auch Erwachsene können solche Freunde sein.'],
['4','Daniel musste weit weg von seiner Familie in Babylon leben. Dort wollte er weiter auf Jehova hören.'],
['5–6','Vielleicht haben ihm seine Eltern und das gute Beispiel von Jeremia geholfen.'],
['7–8','Eltern können mit uns üben, was wir in der Schule sagen können. Andere können uns mit in den Dienst nehmen.'],
['9','Daniel und seine Freunde sollten so denken und leben wie die Leute in Babylon. Dabei hätten sie Jehova vergessen können.'],
['10','Der König ließ ihnen Essen bringen. Einiges davon durften sie nach Gottes Gesetz nicht essen.'],
['11','Seine Freunde wollten auch auf Jehova hören. So musste Daniel nicht allein Nein sagen.'],
['12','Ich kann mir Freunde suchen, die mit mir Nein sagen, wenn jemand uns zu etwas Falschem überreden will.'],
['13','Der König wollte, dass die weisen Männer ihm seinen Traum erzählen und erklären. Sonst sollten sie alle sterben.'],
['14','Daniel erzählte seinen Freunden von der Gefahr. Sie baten Jehova zusammen um Hilfe.'],
['15','Ich kann einem Freund sagen, was mir Sorgen macht. Dann können wir zusammen beten.'],
['16','Daniel betete weiter zu Jehova, obwohl es verboten war. Deshalb wurde er zu den Löwen geworfen.'],
['17','Daniel vertraute Jehova. Jehova schickte einen Engel, und die Löwen taten Daniel nichts.'],
['18 · Warum','Auch wenn kein Freund bei mir sein kann, ist Jehova für mich da.'],
['18 · Wie','Ich kann Jehova jeden Tag erzählen, wie es mir geht. Und beim Bibellesen kann ich ihm zuhören.'],
['19','Wir wissen nicht, wann Jehovas Tag kommt. Darum wollen wir uns schon jetzt gegenseitig Mut machen.'],
['20 · Wer','Ich möchte Freunde haben, die Jehova lieben. Sie können auch älter sein als ich.'],
['20 · Warum','Sie helfen mir, Jehova treu zu bleiben.'],
['Wiederholung 1','Ein guter Freund hilft mir, Nein zu sagen, wenn etwas falsch ist.'],
['Wiederholung 2','Wenn mir etwas zu schwer ist, kann mein Freund mit mir beten.'],
['Wiederholung 3','Selbst wenn ich ganz allein bin, kann ich mit meinem besten Freund Jehova reden.']]
];
get('checkJW').insertAdjacentHTML('beforebegin','<details id="kids"><summary>Kinderantworten erstellen</summary><p id="kidinfo"></p><div id="kidlist"></div><button id="kidfile">Als Text speichern</button></details>');
const year=Number(new Intl.DateTimeFormat('de-DE',{year:'numeric',timeZone:'Europe/Berlin'}).format(new Date()));
const shortKids=[
['Jonathan hatte Mut, weil er Jehova vertraute.','Jonathan machte David Mut.','Jonathan wollte, dass David König wird.','Jonathan warnte David vor Saul.','Ich kann sagen: „Lacht ihn bitte nicht aus!“','Jehova kann mir durch Freunde helfen.','Jonathan half David, den Jehova als König ausgesucht hatte.','Ich würde fragen: „Hattest du auch mal Angst?“'],
['Geld kann uns dann nicht retten.','Ich vertraue lieber auf Jehova als auf Geld.','Jehova sieht mich auch, wenn ich allein bin.','Ich freue mich, wenn ich Jehova glücklich mache.','Dann kann ich ein schlechtes Gewissen bekommen.','Ich freue mich, dass dann keiner mehr krank wird.'],
['Manche denken, sie brauchen keine Freunde.','Jesus nannte seine Apostel Freunde.','Wenn ich hinfalle, hilft mir mein Freund auf.','Wir lernen, wie Freunde uns helfen, auf Jehova zu hören.','Daniel musste weit weg von seiner Familie leben.','Vielleicht haben seine Eltern ihm geholfen.','Mama und Papa können mit mir üben, was ich sage.','Sie sollten so werden wie die Leute in Babylon.','Manches vom Essen des Königs durften sie nicht essen.','Seine Freunde wollten auch auf Jehova hören.','Mit guten Freunden kann ich leichter Nein sagen.','Daniel sollte wissen, was der König geträumt hatte, und es erklären.','Sie haben zusammen gebetet.','Ich kann für meinen Freund beten.','Daniel kam zu den Löwen, weil er weiter betete.','Jehova schickte einen Engel, der Daniel beschützte.','Jehova ist auch da, wenn ich allein bin.','Ich kann jeden Tag mit Jehova reden.','Wir wissen nicht, wann Jehovas Tag kommt.','Ich suche Freunde, die Jehova lieben.','Sie helfen mir, auf Jehova zu hören.','Ein Freund hilft mir, Nein zu sagen.','Ein Freund kann mit mir beten.','Mit Jehova kann ich immer reden.']
];
const profiles=['Mädchen · 2016','Kind 2 · 2020'];
get('kidinfo').insertAdjacentHTML('beforebegin','<div class="line" id="profiles">'+profiles.map((name,i)=>'<button aria-pressed="'+(i===0)+'">'+name+'<br>ca. '+(year-[2016,2020][i])+' Jahre</button>').join('')+'</div>');
let profile=0;
const buttons=[...get('profiles').children];
buttons.forEach((b,i)=>b.onclick=()=>{profile=i;renderKids()});
const grown=[
[
'Jonathan sagte nicht, dass Jehova ihnen auf jeden Fall den Sieg geben würde. Aber er wusste, dass Jehova auch durch zwei Männer helfen konnte. Das ist für mich echter Mut: Ich weiß noch nicht, wie es ausgeht, aber ich weiß, auf wen ich mich verlassen kann.',
'Jonathan konnte Saul nicht davon abhalten, David zu verfolgen. Aber er konnte zu David gehen. Das hilft mir, wenn ich bei einem Bruder denke: Ich kann an seiner Situation doch gar nichts ändern. Vielleicht braucht er gerade heute jemanden, der einfach da ist und zuhört.',
'Wer hätte besser verstehen können als Jonathan, was es bedeutete, König zu werden? Und ausgerechnet er hat David darin bestärkt. Ich möchte mich so ehrlich mit einem Bruder über eine Aufgabe freuen, dass er das auch spürt.',
'Jonathan hat seinen Vater weiter respektiert. Aber als David Unrecht geschah, hat er ihn verteidigt. Mir gefällt, wie er Saul ganz konkret an das Gute erinnert hat, das David für ihn getan hatte.',
'Wenn in einer Runde über einen Bruder gesprochen wird, der gar nicht dabei ist, möchte ich an Jonathan denken. Manchmal genügt schon die ruhige Frage: „Wissen wir denn, wie es ihm im Moment geht?“',
'Jehova wusste, was David im Wald durchmachte. Wie liebevoll, dass ausgerechnet Jonathan ihn darin bestärkte, weiter auf Jehova zu vertrauen. Vielleicht kann auch ich heute für jemanden eine solche Hilfe sein.',
'Jehova hatte David als König ausgewählt. Jonathan hat ihm den Weg nicht schwer gemacht, sondern ihm Mut zugesprochen. Gerade weil er selbst Sauls Sohn war, beeindruckt mich das besonders.',
'Als du David im Wald besucht hast, sollte er ja wieder Mut fassen. Mich würde interessieren: Was hat dir selbst dieses Gespräch mit deinem Freund gegeben?'
],[
'Nach Hesekiel 7:19 konnte das Geld, für das man so viel gearbeitet hatte, auf einmal niemanden mehr retten. Das bringt mich ins Nachdenken: Worauf verlasse ich mich eigentlich, wenn es eng wird?',
'Gegen vernünftige Vorsorge ist ja nichts einzuwenden. Aber wenn mir die Sorge ums Geld kaum noch Zeit für Jehova oder für andere lässt, möchte ich noch einmal überlegen, was ich wirklich brauche.',
'In Hesekiel 8:12 redeten sich die Ältesten ein, Jehova würde sie nicht sehen. Ich möchte mich auch dann fragen, wie Jehova über meine Entscheidung denkt, wenn außer mir nie jemand davon erfahren würde.',
'In Sprüche 27:11 bittet Jehova mich, sein Herz zu erfreuen. Das berührt mich. Vielleicht sieht kein Mensch, wie schwer es mich gerade kostet, treu zu bleiben. Aber Jehova sieht es, und ich kann ihm damit Freude machen.',
'David beschreibt in Psalm 38, wie sehr ihn sein Gewissen belastete. Wenn mir jemand in so einer Lage sein Herz ausschüttet, möchte ich ihm den Schritt, Hilfe zu suchen, leichter machen. Er hat wahrscheinlich schon lange genug allein damit gerungen.',
'Ich freue mich darauf, mit lieben Menschen zusammenzusitzen, ohne dass eine Krankheit uns die gemeinsame Zeit so kostbar und gleichzeitig so knapp macht. Schon der Gedanke an einen ganz gewöhnlichen Tag ohne diese Sorge tut mir gut.'
],[
'Manche zählen vor allem, wie viele Freunde sie haben. Andere meinen, sie kämen am besten allein zurecht, oder holen sich Rat nur bei Gleichaltrigen. Mir ist wichtiger: Wem kann ich mich anvertrauen, auch wenn ich gerade nicht so gut dastehe?',
'Jesus hat seine Apostel Freunde genannt. Und er hat ihnen ausdrücklich gesagt, wie viel es ihm bedeutete, dass sie in seinen Prüfungen bei ihm geblieben waren. Das möchte ich meinen Freunden auch sagen, solange ich die Gelegenheit dazu habe.',
'Prediger 4 spricht davon, dass einer dem anderen wieder aufhilft. Mir gefällt, dass da nicht festgelegt wird, wer von beiden fällt. Heute kann ich einem Freund helfen, und morgen bin ich vielleicht froh, wenn er mir die Hand reicht.',
'An Daniel sehen wir, wie Freunde einem jungen Menschen helfen können, Jehova treu zu bleiben. Dazu können auch die Eltern und andere in der Versammlung beitragen. Für mich ist die Frage: Wie werde ich so ein Freund?',
'Daniel kam schon als junger Mensch weit weg von seiner Familie nach Babylon. Vieles, was ihm bis dahin Halt gegeben hatte, fehlte plötzlich. Jetzt musste er selbst entscheiden, ob er weiter auf Jehova hören würde.',
'Vielleicht hatten seine Eltern ihm schon früh geholfen, Jehova zu lieben. Auch Jeremias Beispiel könnte ihn geprägt haben. Was wir sicher wissen: Daniel hatte sich im Herzen schon entschieden, bevor es darauf ankam.',
'Ich würde einen jungen Menschen gern fragen, was ihm in der Schule gerade schwerfällt, und ihn erst einmal erzählen lassen. Dann können wir zusammen überlegen, was er beim nächsten Mal sagen könnte. Das geht manchmal bei einem Spaziergang leichter als bei einem förmlichen Gespräch.',
'In Babylon sollten die jungen Männer nach und nach so denken wie ihre Umgebung. Dazu kam die Aussicht auf eine gute Stellung am Hof. Gerade wenn einem so viel geboten wird, merkt man vielleicht gar nicht gleich, wie sehr man sich anpasst.',
'Es ging um das Essen vom Tisch des Königs. Einiges davon durften sie nach Gottes Gesetz nicht essen. Sie hätten leicht sagen können: Wir sind doch Gefangene, was sollen wir denn machen? Aber Daniel suchte nach einer Möglichkeit, Jehova treu zu bleiben.',
'Als Daniel vor der Entscheidung stand, was er essen würde, wollten seine drei Freunde ebenfalls auf Jehova hören. Wie gut muss es ihm getan haben, dass er sich ausgerechnet vor seinen Freunden nicht für seine Entscheidung rechtfertigen musste.',
'Es hilft, schon vorher Freunde zu haben, mit denen man über solche Situationen reden kann. Wenn ich weiß, dass neben mir jemand steht, der genauso denkt, fällt es mir leichter, freundlich und klar Nein zu sagen.',
'Der König verlangte von den weisen Männern, dass sie ihm erst den Traum erzählten und ihn dann erklärten. Das konnte kein Mensch aus eigener Kraft. Und an der Antwort hing auch das Leben von Daniel und seinen Freunden.',
'Daniel hat seinen Freunden ganz offen gesagt, in welcher Gefahr sie waren. Dann bat er sie, mit ihm Jehova um Hilfe anzuflehen. Das ist für mich ein schöner Ausdruck von Vertrauen: Er ließ sie wissen, wofür sie ganz konkret beten konnten.',
'Bei Galater 6:2 denke ich schnell daran, wem ich eine Last abnehmen könnte. Aber manchmal bin ich selbst derjenige, der Hilfe braucht. Dann darf ich einem Freund auch ehrlich sagen: „Ich schaffe das im Moment nicht allein. Würdest du für mich beten?“',
'Als Daniel schon alt war, wurde ihm ausgerechnet das Beten verboten. Er betete trotzdem weiter wie bisher und kam deshalb in die Löwengrube. Da konnte ihm kein menschlicher Freund mehr beistehen.',
'Daniel hatte schon lange die Gewohnheit, mit Jehova zu sprechen. Auch in der Löwengrube vertraute er ihm. Jehova schickte einen Engel, der den Löwen das Maul verschloss.',
'Selbst der beste Freund kann nicht immer bei uns sein. Wenn ich zum Beispiel nachts wach liege und niemanden anrufen möchte, kann ich Jehova gleich sagen, was mich bedrückt.',
'Ich möchte Jehova auch die kleinen Dinge erzählen, die mich tagsüber beschäftigen. Und wenn ich in der Bibel lese, will ich mir Zeit lassen, um zu verstehen, wie er darüber denkt.',
'Wir wissen nicht, wann Jehovas Tag kommt. Eine Freundschaft, in der man sich auch mit seinen Sorgen gut aufgehoben fühlt, braucht Zeit. Deshalb möchte ich heute schon für andere da sein.',
'Ich möchte mich auch mit Brüdern und Schwestern anfreunden, die ganz anders aufgewachsen sind als ich. Wenn ich sehe, wie jemand unter schwierigen Umständen an Jehova festhält, möchte ich ihn gern näher kennenlernen.',
'Solche Freunde helfen mir, selbst bei Jehova zu bleiben. Und ich wünsche mir, dass auch sie nach einem Gespräch mit mir wieder ein bisschen mehr Mut haben.',
'Wenn mein Freund weiß, was mir schwerfällt, kann er mir gerade dann zur Seite stehen, wenn ich Gefahr laufe nachzugeben. Daniel hatte solche Freunde.',
'Wie Daniel kann ich einem Freund ganz konkret sagen, wofür er beten könnte. Er muss gar keine fertige Lösung für mich haben.',
'Wenn mich kein Mensch erreichen kann, kann ich immer noch mit Jehova sprechen. Deshalb möchte ich diese Freundschaft schon jetzt jeden Tag pflegen.'
]];
get('kids').insertAdjacentHTML('beforebegin','<details id="mine"><summary>Meine Kommentare</summary><p id="mineTitle"></p><div id="myWords"></div><button id="myFile">Kommentare als Text sichern</button></details>');
function renderMine(){
 const idx=active,r=work[idx][9],box=get('myWords');
 get('mineTitle').textContent=topic.options[idx].textContent+' · 21.–27. Dezember 2026 · Eigene Worte, keine Originalzitate';
 box.replaceChildren();
 if(!Array.isArray(r.mine)||r.mine.length!==grown[idx].length||!r.mine.every(v=>typeof v==='string'))r.mine=[...grown[idx]];
 const entries=[];
 kids[idx].forEach(([title],i)=>{
 const label=document.createElement('label'),t=document.createElement('textarea');
 label.textContent=(idx===2&&!title.startsWith('W')?'Absatz ':'')+title;
 entries.push(label.textContent);t.value=r.mine[i];t.oninput=()=>{r.mine[i]=t.value;dirty=true;refresh()};label.append(t);box.append(label);
 });
 get('myFile').onclick=()=>{const a=document.createElement('a');a.download='Kommentare-'+['Jonathan','Arbeitsheft','Wachtturm'][idx]+'.txt';a.href=URL.createObjectURL(new Blob([get('mineTitle').textContent+'\n'+source[idx]+'\n\n'+entries.map((v,i)=>v+'\n'+r.mine[i]).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
}
function renderKids(){
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===profile));
 const row=work[active][9],list=get('kidlist');
 list.replaceChildren();
 get('kidinfo').textContent=['Jonathan · Ausgewählte Fragen','Arbeitsheft · 21.–27. Dezember','Wachtturm · 27. Dezember'][active]+' · Kurze Vorschläge in eigenen Worten. Du kannst jeden Satz anpassen.';
 const key=profile?'kids2020':'kids';
 get('kidinfo').textContent=profiles[profile]+' · '+get('kidinfo').textContent.split(' · Kurze')[0]+(profile?' · Ein kurzer Satz zum Mitsprechen.':' · Ein bis zwei Sätze in eigenen Worten.');
 if(!Array.isArray(row[key])||row[key].length!==kids[active].length||!row[key].every(v=>typeof v==='string'))row[key]=profile?[...shortKids[active]]:kids[active].map(x=>x[1]);
 const answers=row[key];
 kids[active].forEach(([title],i)=>{
 const label=document.createElement('label'),t=document.createElement('textarea');
 label.textContent=(active===2&&!title.startsWith('W')?'Absatz ':'')+title;
 t.value=answers[i];t.oninput=()=>{answers[i]=t.value;dirty=true;refresh()};label.append(t);list.append(label);
 });
 get('kidfile').onclick=()=>{const a=document.createElement('a');a.download='Kinderantworten-'+[2016,2020][profile]+'-'+['Jonathan','Arbeitsheft','Wachtturm'][active]+'.txt';a.href=URL.createObjectURL(new Blob([get('kidinfo').textContent+'\n'+source[active]+'\n\n'+kids[active].map(([title],i)=>title+'\n'+answers[i]).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
}
function show(){ui.forEach(f=>f());refresh();renderKids();renderMine()}
select.addEventListener('change',()=>{topic.selectedIndex=active=select.selectedIndex;show()});
topic.onchange=()=>{select.selectedIndex=topic.selectedIndex;select.dispatchEvent(new Event('change'))};
function enter(i){if(i<0)return;master.open=true;steps.forEach((d,j)=>d.open=j===i);requestAnimationFrame(()=>steps[i].scrollIntoView({block:'start',behavior:'instant'}))}
get('resume').onclick=()=>enter(work[active].findIndex(x=>x.status!==3));
get('reviewWeek').onclick=()=>enter(29);
window.handNotes=()=>work[0][0].handbook??={};
window.handChanged=()=>{dirty=true;refresh()};
window.studyCards=(idx,profile)=>kids[idx].map(([label,older],i)=>{
 const row=work[idx][9],key=['mine','kids','kids2020'][profile],base=[grown[idx][i],older,shortKids[idx][i]][profile];
 const arr=row[key],valid=Array.isArray(arr)&&arr.length===kids[idx].length&&arr.every(v=>typeof v==='string');
 return {label,base,answer:valid?arr[i]:base,url:source[idx],set(value){
 if(!Array.isArray(row[key])||row[key].length!==kids[idx].length||!row[key].every(v=>typeof v==='string'))row[key]=kids[idx].map((v,j)=>[grown[idx][j],v[1],shortKids[idx][j]][profile]);
 row[key][i]=value;if(active===idx){renderMine();renderKids()}window.handChanged();
 }};
});
get('storeFlow').onclick=()=>{const a=document.createElement('a');a.download='Studio-Fortschritt.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'Studio-31-v1',active,work})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);get('loadStatus').textContent='Download angefordert. Bitte die Datei auf deinem Gerät prüfen.'};
window.progressData=()=>({format:'Studio-31-v1',active,work});
window.hasChanges=()=>dirty;
window.restoreProgress=(v,automatic=false)=>{
 if(v.format!=='Studio-31-v1'||![0,1,2].includes(v.active)||!Array.isArray(v.work)||v.work.length!==3||!v.work.every(rows=>Array.isArray(rows)&&rows.length===31&&rows.every((r,i)=>[0,1,2,3].includes(r.status)&&Array.isArray(r.extra)&&r.extra.length===(prompts[i]||[]).length&&[r.text,r.ref,r.quote,...r.extra].every(x=>typeof x==='string'))))throw Error();
 if(dirty&&(automatic||!confirm('Aktuelle Eingaben durch diese Fortschrittsdatei ersetzen?')))return false;
 const book=v.work[0][0].handbook;if(book!==undefined&&(!book||typeof book!=='object'||Array.isArray(book)||Object.values(book).some(x=>typeof x!=='string')))throw Error();
 work=v.work;dirty=false;topic.selectedIndex=v.active;topic.onchange();window.refreshHandbook?.();window.refreshWeek?.();get('loadStatus').textContent='Fortschritt geladen.';get('unsaved').textContent='Geladen. Neue Änderungen vor dem Schließen sichern.';
 return true;
};
get('loadFlow').onchange=async e=>{
 try{const f=e.target.files[0];if(!f||f.size>12000000)throw Error();
 if(window.restoreProgress(JSON.parse(await f.text())))window.scheduleStudioSave?.();
 }catch{get('loadStatus').textContent='Keine passende Fortschrittsdatei. Deine Eingaben bleiben erhalten.'}finally{e.target.value=''}
};
show();
})();
