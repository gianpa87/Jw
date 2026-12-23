(()=>{
window.mwbMeta=window.mwbMeta||{};
window.mwbMeta[0]={doc:202026408,blocks:[16,17],tag:'tt25',chapter:8,verse:12,reading:'Hesekiel 8:7–18',lesson:'Lektion 2 · Natürlichkeit',tip:'Lass nach den Fragen kurz Zeit zum Nachdenken. Achte auf den Wechsel zwischen dem, was Hesekiel sieht, und dem, was Jehova ihn fragt.'};
const url='https://wol.jw.org/de/wol/d/r10/lp-x/1102025922';
const extra=[
['1 · Philister','Wer waren die Philister?','1. Samuel 13:19–22','Die Philister waren ein Nachbarvolk Israels an der Küste. Sie hatten es sogar so weit gebracht, dass die Israeliten zum Schärfen ihrer Werkzeuge zu ihnen gehen mussten. Da versteht man besser, wie viel Vertrauen Jonathan brauchte.','Die Philister waren Feinde der Israeliten. Sie hatten viel bessere Waffen.','Die Philister kämpften gegen Israel.','Die Überlegenheit der Philister war für Jonathan kein Grund, an Jehovas Hilfe zu zweifeln.'],
['2 · Pim','Wie bestätigt das Wort „Pim“, dass dieser Bericht glaubwürdig ist?','1. Samuel 13:21','Ein Pim war ein Gewichtsmaß. Man hat Gewichtssteine mit genau dieser Aufschrift gefunden. Mir gefällt, dass selbst so eine kleine Einzelheit wie der Preis fürs Schärfen der Werkzeuge zu dem passt, was man gefunden hat.','Man hat Gewichtssteine gefunden, auf denen „Pim“ steht. Genau dieses Wort steht auch in der Bibel.','Auf den Steinen steht „Pim“, genau wie in der Bibel.','Früher war gar nicht klar, was ein Pim war. Wenn ich eine Einzelheit noch nicht verstehe, kann ich also ruhig geduldig sein.'],
['3 · Michmas','Was könnte es schwierig gemacht haben, die Passschlucht von Michmas zu durchqueren? Was könnte Jonathan eine Hilfe gewesen sein?','1. Samuel 14:4–7, 13','Die Felsen waren so steil, dass Jonathan auf Händen und Füßen klettern musste. Neben seinem Vertrauen zu Jehova hat es ihm bestimmt gutgetan, dass sein Waffenträger ohne Zögern mitging.','Die Felsen waren sehr steil. Jonathan vertraute Jehova, und sein Freund ging mit ihm.','Jonathan musste klettern. Er vertraute auf Jehova.','Manchmal kann ich jemandem die Schwierigkeit nicht abnehmen. Aber wie der Waffenträger kann ich ihm zeigen: Ich gehe mit dir.'],
['4 · Davids Versprechen','Was tat David alles, um sein Versprechen gegenüber Jonathan zu halten und für dessen Familie zu sorgen?','2. Samuel 9:1–13','David ließ nach Jonathans Familie suchen. Er gab Mephiboscheth den Landbesitz Sauls zurück und sorgte dafür, dass er bewirtschaftet wurde. Besonders schön finde ich, dass Mephiboscheth von da an wie ein Sohn mit am Tisch sitzen durfte.','David gab Jonathans Sohn das Land zurück. Er durfte immer bei David mitessen.','Jonathans Sohn durfte bei David mitessen.','David wartete nicht, bis sich jemand bei ihm meldete. Er fragte selbst nach, wem er noch etwas Gutes tun könnte.'],
['Treue zur Familie','Für Jonathan kam seine Loyalität zu Jehova vor seiner Loyalität zu Saul. In welchen Situationen könnten wir in einen ähnlichen Loyalitätskonflikt geraten?','1. Samuel 19:4–6','Vielleicht bittet mich jemand aus der Familie, für ihn etwas Unwahres zu sagen. Ich möchte ihn dann nicht einfach abweisen. Ich könnte ihm anbieten, mit ihm zusammen die Sache ehrlich zu klären.','Wenn mich jemand bittet zu lügen, möchte ich die Wahrheit sagen und ihm trotzdem helfen.','Ich möchte ehrlich sein, auch wenn es schwer ist.','Jonathan hat Saul widersprochen, ohne ihn vor anderen schlechtzumachen. Auch darin kann ich ihm nacheifern.'],
['Familiengespräch','Was machte Jonathan und David zu so guten Freunden, und wie können wir auch so gute Freundschaften aufbauen?','1. Samuel 18:1–4; 23:16–18','Beide liebten Jehova. Und als es für David gefährlich wurde, war Jonathan für ihn da. So eine Freundschaft wächst, wenn ich auch dann Zeit für den anderen habe, wenn er mir gerade nichts zurückgeben kann.','Beide liebten Jehova. Ich kann eine gute Freundin sein, wenn ich merke, dass jemand allein ist, und zu ihm hingehe.','Ich kann zu jemandem gehen, der allein ist.','Das Alter hat die beiden nicht daran gehindert, Freunde zu werden. Das macht mir Mut, auch selbst auf Jüngere zuzugehen.']
].map(([label,question,ref,a,b,c,second])=>({label,question,ref,url,answers:[a,b,c],second}));
const sources={},pending=new Set();
window.sourceRows=(w,k)=>w===0&&k===0?extra:(k===1?window.janMWB?.[w]:k===2?window.janWT?.[w]:null)||sources[w]?.[k]||[];
window.extraCards=(w,k,person)=>sourceRows(w,k).map((r,i)=>{
 const id='week:'+w+':'+k+':'+i+':'+r.question,saveKey='answer:'+person+':'+id,base=r.answers?.[person]||'';
 return {...r,id,dynamic:true,base,answer:handNotes()[saveKey]??base,hint:r.answers?'Im angegebenen Text nachlesen. Keine einzelne Markierstelle hinterlegt.':'Originalfrage geladen. Dein Kommentar ist noch offen.',set(v){handNotes()[saveKey]=v;handChanged()}};
});
window.loadProgram=async(w,paint)=>{
 let info=document.querySelector('#onlineWeek');if(!info){info=document.createElement('div');info.id='onlineWeek';document.querySelector('#subjects').after(info)}
 const visible=()=>Number(document.querySelector('#weekly header select').value)===w;
 info.replaceChildren();if(w===0||w>=2&&w<=5)return;
 const th=new Date(Date.UTC(2026,11,24)+w*604800000),y=th.getUTCFullYear(),n=1+Math.floor((th-Date.UTC(y,0,1))/604800000);
 const report=()=>{if(!visible())return;const q=sources[w];info.textContent=q?'Online übernommen: '+[0,1,2].map(k=>q[k].length).reduce((a,b)=>a+b,0)+' Fragen aus dem Wochenprogramm. Eigene Antworten bitte ergänzen.':'Wochenprogramm nicht erreichbar. Bereits vorbereitete Karten bleiben verfügbar.';
 const a=document.createElement('a');a.href='https://wol.jw.org/de/wol/meetings/r10/lp-x/'+y+'/'+n;a.target='_blank';a.rel='noopener';a.textContent=' Zum Original ↗';info.append(a);
 if(!q){const retry=document.createElement('button');retry.textContent='Erneut laden';retry.onclick=()=>loadProgram(w,paint);info.append(retry)}};
 if(sources[w])return report();
 info.textContent='Lade die veröffentlichten Fragen …';if(pending.has(w))return;pending.add(w);
 try{if(!studioApi)throw Error();const res=await fetch(studioApi+'/week/'+y+'/'+n,{signal:AbortSignal.timeout(24000)});if(!res.ok)throw Error();
 const q=await res.json();for(const k of [0,1,2]){
 if(!Array.isArray(q[k]))q[k]=[];
 q[k]=q[k].filter(r=>r&&typeof r.question==='string'&&r.question.trim()&&/^https:\/\/(wol|www)\.jw\.org\//.test(r.url)).map(({question,url,label,ref},i)=>({question,url,label:String(label||i+1),ref:String(ref||'')}));
 }
 if(![0,1,2].some(k=>q[k].length))throw Error();sources[w]=q;
 }catch{}finally{pending.delete(w);if(visible()){report();if(!document.querySelector('#assembly').open&&!document.querySelector('#cards textarea:focus'))paint()}}
};
})();
