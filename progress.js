(()=>{
const $=id=>document.getElementById(id);
$('trail').insertAdjacentHTML('beforeend','<section id="autoBox"><h3>Automatisch sichern</h3><p>Optional: Kommentare, Entwürfe und Fortschritt auf dem privaten App-Server für diesen Browser speichern. Keine JW-Library-Dateien oder eingelesenen Versnotizen. Für einen Gerätewechsel weiterhin die Datei sichern.</p><button id="autoOn" disabled>Automatisch sichern einschalten</button><button id="autoOff" hidden>Abschalten und Serverkopie löschen</button><p role="status" id="autoInfo"></p></section>');
let version='',on=false,timer,busy=false,queued=false;
function status(msg){$('autoInfo').textContent=msg;if(on)$('unsaved').textContent=msg}
async function request(data){
 if(!studioApi)throw Error();
 const res=await fetch(studioApi+'/progress',data===undefined?{cache:'no-store'}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version,data}),keepalive:data===null||JSON.stringify(data).length<55000});
 if(!res.ok)throw Error(String(res.status));const result=await res.json();version=result.version;return result.data
}
function toggle(v){on=v;$('autoOn').hidden=v;$('autoOff').hidden=!v}
async function save(){
 clearTimeout(timer);if(!on)return;if(busy){queued=true;return}
 busy=true;$('autoOff').disabled=true;
 try{await request(progressData());status('Automatisch gesichert · dieser Browser')}
 catch(e){toggle(false);$('autoOn').disabled=true;status(e.message==='409'?'Andere Fassung vorhanden. Bitte Datei sichern und die App neu öffnen.':'Automatisches Speichern fehlgeschlagen. Bitte als Datei sichern.');$('unsaved').textContent=$('autoInfo').textContent}
 finally{busy=false;$('autoOff').disabled=false;if(queued){queued=false;save()}}
}
window.scheduleStudioSave=()=>{if(!on)return;status('Speicherung ausstehend …');clearTimeout(timer);timer=setTimeout(save,650)};
$('autoOn').onclick=()=>{toggle(true);save()};
$('autoOff').insertAdjacentHTML('afterend','<div hidden id="removePrompt"><p>Die Serverkopie dieses Browsers löschen? Deine Eingaben bleiben bis zum Schließen auf dem Bildschirm.</p><button id="cancelRemove">Abbrechen</button><button id="reallyRemove">Ja, Serverkopie löschen</button></div>');
$('autoOff').onclick=()=>{$('removePrompt').hidden=false;$('cancelRemove').focus()};
$('cancelRemove').onclick=()=>{$('removePrompt').hidden=true};
$('reallyRemove').onclick=async()=>{if(busy||!on)return;$('removePrompt').hidden=true;
 clearTimeout(timer);$('autoOff').disabled=true;
 try{await request(null);toggle(false);status('Serverkopie gelöscht.');$('unsaved').textContent='Nur in dieser Sitzung. Vor dem Schließen Datei sichern.'}
 catch{status('Löschen nicht bestätigt. Bitte später erneut versuchen.')}finally{$('autoOff').disabled=false}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&on&&!busy&&$('autoInfo').textContent.includes('ausstehend'))save()});
request().then(data=>{
 if(data){if(!restoreProgress(data,true)){status('Es liegen bereits Änderungen vor. Automatisches Laden übersprungen.');return}toggle(true);status('Automatisch geladen · dieser Browser')}
 $('autoOn').disabled=false;
}).catch(()=>status('Keine private Speicherverbindung verfügbar. Bitte Fortschrittsdatei verwenden.'));
})();
