(() => {
  const meta = window.mwbMeta = window.mwbMeta || {};
  const rows = window.janMWB = {};
  let week;
  function start(n, doc, chapter, verse, reading, lesson, tip) {
    week = n;
    rows[n] = [];
    meta[n] = {doc, blocks:n === 1 ? [16,17] : [17,18], tag:n === 1 ? 'tt25' : 'tt23',
      chapter, verse, reading:'Hesekiel ' + reading, lesson, tip};
  }
  function card(pid,label,question,ref,adult,girl,child,second,mark) {
    const url = 'https://wol.jw.org/de/wol/d/r10/lp-x/' + meta[week].doc + '#p' + pid;
    rows[week].push({label,question,url,answers:[adult,girl,child],second,ref,...(mark ? {mark} : {})});
  }
  const gems = '2 · Nach geistigen Schätzen graben';
  function find(adult,girl,child,second,phrase,color) {
    const {chapter,verse} = meta[week];
    const ref = 'Hesekiel ' + chapter + ':' + verse;
    card(week === 1 ? 14 : 15,'2 · Beim Bibellesen','Was hast du beim Bibellesen entdeckt?',ref,
      adult,girl,child,second,[phrase,color,ref]);
  }
  start(1,202026409,9,4,'9:1-11','Lektion 5 · Korrekt vorlesen','Übe die längeren Sätze in Wortgruppen. Lass jemanden mitlesen und achte besonders auf die Wechsel der Sprecher.');
  card(12,gems,'Hes 9:9 – Warum schloss diese Gerichtsbotschaft das „Haus Israel“ ein?', 'Hesekiel 9:9 · it „Chronologie“ Abs. 104',
    'Das Nordreich gab es schon nicht mehr. Jehova hatte die Israeliten im Exil aber nicht vergessen. Jerusalem vertrat nach wie vor auch ihre Interessen. Deshalb betraf das Gericht über Jerusalem das ganze Volk, nicht nur Juda.',
    'Viele Israeliten lebten schon weit weg. Aber Jerusalem war auch für sie noch wichtig. Was mit der Stadt passierte, betraf das ganze Volk.',
    'Jehova hatte auch die Israeliten weit weg nicht vergessen.',
    'Wahrscheinlich waren auch einige aus dem Norden nach Juda geflohen. Entscheidend war aber, dass Jerusalem noch für ganz Israel stand.');
  find('Jehova sah in einer ganzen Stadt die Einzelnen, denen das Unrecht naheging. Sie konnten es nicht einfach abstellen. Mich tröstet, dass Jehova sogar einen Seufzer wahrnimmt, den sonst keiner hört.',
    'Manche in Jerusalem waren richtig traurig über das Böse. Jehova sah genau, wer so fühlte. Er merkt es auch, wenn mich etwas traurig macht.',
    'Jehova sieht, wenn ich traurig bin.',
    'Wenn jemand still wird, möchte ich nicht gleich denken, ihm sei alles egal. Vielleicht geht ihm das Ganze besonders nahe.','seufzen und stöhnen',4);
  card(31,'7 · Filme und Videos','Wie hat Jehovas Organisation Filme und Videos als Lehrmittel eingesetzt?', 'Video „Unsere Geschichte in Bewegung: Filme und Videos als Lehrmittel“',
    'Schon 1914 konnten Menschen im „Photo-Drama der Schöpfung“ biblische Szenen sehen und dazu den Ton hören. Später nahm man sogar tragbare Projektoren mit in die Wohnungen. Heute kann ich jemandem genau zu seiner Frage ein kurzes Video zeigen.',
    'Früher kamen ganz viele Leute in einen großen Saal, um die Bibelgeschichten zu sehen. Später konnte man Filme auch bei den Leuten zu Hause zeigen.',
    'Die Leute konnten Geschichten aus der Bibel sehen und hören.',
    'Der Ort hat sich verändert. Das Ziel ist geblieben: Ein Gedanke aus der Bibel soll das Herz erreichen.');
  card(33,'7 · Persönliche Antwort','Welche Videos haben dich besonders berührt oder deiner Familie geholfen?', 'Nur mit einer eigenen Erinnerung ergänzen',
    'Mich hat bei „…“ besonders die Stelle berührt, an der … Sie hat mir geholfen, …',
    'Ich würde das Video „…“ aussuchen. Die Szene mit … ist mir noch im Kopf, weil …',
    'Mir gefällt „…“, weil …',
    'Such ein Video aus, an das du dich wirklich erinnerst. Eine einzige Szene und warum sie dir etwas bedeutet, reichen aus.');
  card(35,'7 · Im Dienst','Wie können wir Videos in unserem Predigtdienst nutzen, und wie können wir uns darauf vorbereiten, sie zu zeigen?', '1. Timotheus 4:16 · Arbeitsheft, Punkt 7',
    'Erst möchte ich hören, was den anderen beschäftigt. Dann kann ich fragen, ob ich ihm dazu etwas Kurzes zeigen darf. Ich schaue das Video vorher selbst an, lade es herunter und überlege, worüber wir danach sprechen könnten.',
    'Ich kann das Video vorher anschauen und üben, wie ich es finde. Hinterher könnte ich fragen: „Was hat Ihnen daran gefallen?“',
    'Ich übe vorher, wie ich das Video finde.',
    'Wenn der andere es eilig hat, kann ich ihm anbieten, das Video ein anderes Mal zu zeigen.',
    ['immer auf uns selbst und auf unser Lehren achten',3,'Punkt 7 · Einleitung']);

  start(2,202027001,11,19,'12:17-28','Lektion 11 · Begeisterung','Lies die ernsten Worte mit Überzeugung. Betone in Vers 28 die Gewissheit, mit der Jehova spricht, ohne lauter zu werden als nötig.');
  card(10,'1 · Zum Nachdenken','Wie kann uns das Bewusstsein, dass wir im Dienst beobachtet werden, helfen, unabhängig von der Reaktion der Menschen positiv eingestellt zu bleiben?', 'Hesekiel 12:3-7 · Bild zu Punkt 1',
    'Auf dem Bild schaut eine Passantin zu dem Ehepaar hinüber. Vielleicht hört sie kein einziges Wort. Aber sie kann sehen, wie freundlich die beiden bleiben, auch wenn jemand abwinkt. Das macht mir Mut, den Wert eines Vormittags nicht an der Zahl der Gespräche zu messen.',
    'Vielleicht möchte jemand an der Tür nicht reden. Aber jemand auf der anderen Straßenseite sieht, dass wir trotzdem freundlich bleiben.',
    'Auch wenn jemand Nein sagt, kann ich freundlich bleiben.',
    'Hesekiel konnte nicht bestimmen, wer auf ihn hören würde. Er konnte aber dafür sorgen, dass die Menschen seine Botschaft mitbekamen.');
  card(13,gems,'Hes 12:24 – Wie hat sich diese Voraussage in unserer Zeit erfüllt?', 'Hesekiel 12:24 · rr S. 100 Abs. 15 und S. 105 Abs. 27',
    'Jehova hatte versprochen, die Anbetung wieder rein zu machen. Ende des 19. und Anfang des 20. Jahrhunderts prüften Christen überlieferte Lehren an der Bibel. So gaben sie zum Beispiel die Vorstellung von einer Feuerhölle und die Anbetung mit Bildern auf.',
    'Die Bibelforscher haben in der Bibel nachgesehen, ob das stimmt, was viele glaubten. So haben sie zum Beispiel gemerkt, dass Jehova Menschen nicht in einer Feuerhölle quält.',
    'Sie haben in der Bibel nachgeschaut, was stimmt.',
    'Manches erkannten sie erst nach und nach, zum Beispiel welche Rolle das Kreuz in ihrer Anbetung gespielt hatte.');
  find('Jehova sagte den Verschleppten nicht nur, was sie ändern sollten. Er bot ihnen an, ihnen dabei zu helfen. Wenn mir ein Rat erst einmal schwerfällt, kann ich ihn um ein Herz bitten, das sich noch bewegen lässt.',
    'Ein Stein ist ganz hart. Wenn ich bei einem Rat gleich denke: „Will ich nicht!“, kann ich Jehova bitten, mir beim Zuhören zu helfen.',
    'Jehova kann mir helfen, gut zuzuhören.',
    'Ich möchte auch einen anderen nicht einfach als stur abstempeln. Jehova sieht, was sich in seinem Herzen noch ändern kann.','Das Herz aus Stein',2);
  card(26,'6 · Bild im Wartezimmer','Wie könnte man hier ein Gespräch beginnen?', 'Bild zu Punkt 6 · lmd Lektion 1 Punkt 5',
    'Der Mann liest einen Bericht über Krieg. Ich würde ihn erst in Ruhe lesen lassen. Ergibt sich Blickkontakt, könnte ich sagen: „So eine Nachricht nimmt einen ganz schön mit, finden Sie nicht auch?“ Dann würde ich abwarten, ob er reden möchte.',
    'Wenn er die Zeitung weglegt und mich anschaut, könnte ich sagen: „Ich wünschte, es gäbe mal gute Nachrichten. Sie auch?“',
    'Ich könnte erst mal freundlich Guten Tag sagen.',
    'Gerade im Wartezimmer kann jemand eigene Sorgen haben. Liest er weiter, lasse ich ihm seine Ruhe.');
  card(28,'6 · Hoffnung auf Frieden','Über welche biblische Wahrheit könntest du sprechen?', 'Psalm 46:9 · Bild zu Punkt 6',
    'Wenn ihn die Kriege beschäftigen, würde ich gern Psalm 46:9 zeigen. Was mich an dem Vers berührt: Gott will Kriege auf der ganzen Erde beenden. Auch Familien, die jetzt mitten im Krieg leben, sind dabei mit eingeschlossen.',
    'Ich könnte ihm zeigen, dass Gott alle Kriege beenden wird. Dann müssen Kinder nirgendwo mehr vor einem Krieg weglaufen.',
    'Jehova macht allen Kriegen ein Ende.',
    'Ich könnte fragen: „Darf ich Ihnen einen kurzen Satz zeigen, der mir bei solchen Nachrichten Hoffnung macht?“');

  start(3,202027002,14,6,'14:12-23','Lektion 2 · Natürlichkeit','Übe die Namen Noah, Daniel und Hiob zusammen. Lies die wiederkehrenden Gedanken so, als würdest du sie einem Freund erklären.');
  card(10,'1 · Frag dich','Wie empfindet Jehova, wenn ich versuche, das Richtige zu tun?', 'Sprüche 21:3 · Hesekiel 14:14, 20',
    'Jehova ließ Daniel mit Namen erwähnen. Er sah also ganz genau, wie sich dieser eine Mensch bemühte. Das macht mir Mut, wenn eine ehrliche Entscheidung mich viel kostet und sonst niemand etwas davon merkt.',
    'Wenn ich zugebe, dass ich etwas falsch gemacht habe, kostet mich das vielleicht viel Mut. Jehova merkt das und freut sich, dass ich ehrlich bin.',
    'Jehova freut sich, wenn ich die Wahrheit sage.',
    'Daniel war schon als Jugendlicher entschlossen, Jehova zu gefallen. Man muss nicht erst erwachsen sein, damit ihm die eigenen Entscheidungen etwas bedeuten.');
  card(13,gems,'Hes 13:10, Fn. – Warum war die Botschaft der falschen Propheten zur Zeit Hesekiels wie eine wacklige, übertünchte Wand?', 'Hesekiel 13:10-12 · it „Vision“ Abs. 12',
    'Mit einem Anstrich kann man Risse verdecken, aber keine Wand abstützen. Die Propheten versprachen Frieden, obwohl keiner in Aussicht war. Die Menschen fühlten sich sicher und sahen keinen Grund, etwas zu ändern.',
    'Wenn ich eine kaputte Wand weiß anmale, sieht man die Risse nicht mehr. Sie kann aber trotzdem umfallen. Genauso wenig konnten die Propheten mit ihren schönen Worten die Menschen schützen.',
    'Farbe macht eine wacklige Wand nicht fest.',
    'Echter Trost muss wahr sein. Manchmal hilft ein ehrliches „Ich bleibe bei dir“ mehr als ein vorschnelles „Das wird schon wieder“.');
  find('Mich berührt, dass Jehova den Menschen, die sich Götzen zugewandt hatten, zuerst zurief: „Kommt zurück“. Er sprach das Verkehrte klar an und ließ ihnen gleichzeitig die Tür offen. So möchte ich auch mit jemandem reden, der sich schämt.',
    'Jehova hat nicht gesagt: „Jetzt will ich euch nicht mehr.“ Sie konnten die Götzen verlassen und wieder zu ihm kommen.',
    'Jehova wollte, dass sie zurückkommen.',
    'Wer umkehren möchte, braucht vielleicht gerade jetzt jemanden, der ihm freundlich entgegenkommt.','Kommt zurück',4);
  card(32,'7 · Eigene Überzeugung','Warum ist es eine gute Vorbereitung auf spätere Herausforderungen, wenn du dich jetzt mit deinen Stärken, Schwächen und Glaubensansichten auseinandersetzt?', 'Galater 6:4',
    'Wenn ich mich nicht dauernd mit anderen vergleiche, merke ich eher, wo ich selbst noch unsicher bin. Eine Frage, die mir heute peinlich ist, kann ich in Ruhe klären, bevor mich morgen jemand damit überrascht.',
    'Vielleicht kann ich gut erklären, was ich glaube, aber vor der ganzen Klasse werde ich nervös. Dann könnte ich vorher mit jemandem einen kurzen Satz üben.',
    'Was mir schwerfällt, kann ich schon jetzt üben.',
    'Mir hilft die Frage: Was würde ich auch dann tun, wenn kein Freund neben mir steht?');
  card(35,'7 · Video: Meine Identität','Was haben Alex und Tainara unternommen, um zu ihrer Überzeugung stehen zu können?', 'Video „Mein Leben als Teenager: Was ist meine Identität?“',
    'Die beiden wollten selbst wissen, warum sie Jehova dienen. Im Video wird zum Beispiel erzählt, wie die Broschüre „Der Ursprung des Lebens“ beim Nachforschen half. Auch das Bibelstudium am Morgen und konkrete Ziele im Dienst gaben Halt.',
    'Sie haben ihre Fragen ernst genommen und selbst nachgeforscht. Sie haben sich auch kleine Ziele gesetzt, die sie bald erreichen konnten.',
    'Sie haben in der Bibel gelesen und Fragen geklärt.',
    'Vor einer Entscheidung kann man sich wie im Video fragen: Bringt mich das meinem Ziel näher?');
  card(37,'7 · Video: Belastungen','Vor welchen Herausforderungen standen Alex und Tainara?', 'Video „Mein Leben als Teenager: Was ist meine Identität?“',
    'In einer Familie bekam die Mutter Krebs. Mit 17 plötzlich kochen zu lernen, den Haushalt zu führen und der Mutter Mut zu machen, war viel auf einmal. In der anderen Familie trennten sich die Eltern und die Mutter hörte auf, Jehova zu dienen. Gerade ihr Beistand fehlte sehr.',
    'Bei einem der beiden wurde die Mama schwer krank. Beim anderen ließen sich die Eltern scheiden. Auf einmal war zu Hause ganz viel anders.',
    'Eine Mama war sehr krank. In der anderen Familie trennten sich die Eltern.',
    'Mich berührt besonders, wie sehr die gemeinsame Zeit beim Bibelstudium mit der Mutter vermisst wurde.');
  card(39,'7 · Video: Was mir hilft','Was kannst du von den beiden lernen?', 'Römer 8:37-39 · Video „Mein Leben als Teenager: Was ist meine Identität?“',
    'Ich möchte mir jetzt schon einen Bibeltext aussuchen, der mir an einem schweren Tag Halt geben kann. Römer 8 erinnert mich daran, dass selbst eine schmerzliche Veränderung in der Familie mich nicht von Gottes Liebe trennen kann.',
    'Wenn ich eine Frage habe, darf ich sie stellen. Wenn ich selbst herausfinde, warum ich etwas glaube, hilft mir das auch, wenn zu Hause etwas schwer ist.',
    'Auch wenn ich traurig bin, hat Jehova mich lieb.',
    'Ein kleines Ziel für diese Woche könnte sein, mit jemandem über einen Vers zu sprechen, der mir Mut macht.');

  start(4,202027003,16,49,'16:53-63','Lektion 5 · Korrekt vorlesen','Übe die Ortsnamen und lies die Aufzählungen in kleinen Gruppen. Vergleiche beim zweiten Lesen jedes Wort mit dem Text.');
  card(10,'1 · Frag dich','Wie kann ich darauf hinarbeiten, jemandem zu vergeben, der mich verletzt hat?', 'Hesekiel 16:42 · w25.02 S. 16-17 Abs. 10-12',
    'Ich darf Jehova ehrlich sagen, wie weh mir etwas getan hat. Wenn ich merke, dass ich das Gespräch im Kopf zum zehnten Mal durchspiele, kann ich ihn bitten, mir beim Loslassen zu helfen. Das braucht manchmal Zeit. Ich muss das Unrecht dafür nicht kleinreden.',
    'Ich kann Jehova genau sagen, was mich traurig gemacht hat. Wenn ich noch wütend bin, kann ich erst mal warten, bevor ich etwas zurücksage.',
    'Ich kann Jehova sagen, was mir wehgetan hat.',
    'Vergeben und wieder vertrauen sind zwei verschiedene Dinge. Ich darf mir Hilfe holen und mich schützen.');
  card(13,gems,'Hes 16:8 – Was bot Jehova den Israeliten an?', 'Hesekiel 16:8 · 2. Mose 19:5, 6 · w12 15.10. S. 25 Abs. 10',
    'Jehova bot ihnen einen Bund an und bekräftigte ihn mit einem Eid. Wenn sie ihm gehorchten, sollten sie sein besonderes Eigentum und eine heilige Nation sein. Einzelne von ihnen hätten als Königreich von Priestern anderen Menschen Gutes tun können.',
    'Jehova wollte, dass Israel sein besonderes Volk ist. Wenn sie auf ihn hörten, konnten einige von ihnen Priester werden und anderen Menschen helfen.',
    'Sie durften Jehovas besonderes Volk sein.',
    'Das Schöne an dem Angebot war, dass durch sie auch Menschen aus anderen Völkern gesegnet werden sollten.');
  find('Über Sodom steht hier, dass sie genug zu essen hatten und trotzdem den Armen nicht halfen. Das bringt mich zum Nachdenken: Wenn es mir gerade gut geht, wem könnte ich heute eine Sorge abnehmen, vielleicht mit einem Einkauf?',
    'Sie hatten mehr als genug zu essen, aber sie haben nicht geteilt. Ich könnte in der Pause darauf achten, ob jemand gar nichts dabeihat.',
    'Wenn ich genug habe, kann ich teilen.',
    'Manches sehe ich erst, wenn ich in Ruhe frage: „Was würde dir diese Woche guttun?“','die Hilflosen und Armen nicht unterstützt',3);
  card(32,'7 · Wieder hingehen','Wie trug Apollos dazu bei, dass der Samen der Wahrheit im Herzen von Menschen aufgehen konnte?', '1. Korinther 3:6 · Apostelgeschichte 18:27, 28',
    'Paulus hatte gepflanzt, Apollos begoss. Er half denen weiter, die schon glaubten, und zeigte anhand der Schriften, dass Jesus der Christus ist. Es tut gut zu wissen, dass ich auf der Arbeit eines anderen aufbauen darf. Das Wachstum bewirkt Gott.',
    'Apollos hat den Menschen mit den Schriften weitergeholfen. Das war wie bei einer Pflanze, die schon jemand gesät hat und die jetzt Wasser braucht.',
    'Apollos hat weitergeholfen. Das war wie Blumengießen.',
    'Wenn jemand schon einmal etwas aus der Bibel gehört hat, kann ich fragen, was ihm davon besonders gefallen hat.');
  card(35,'7 · Video: Interesse zeigen','Wie können wir zeigen, dass uns Menschen, die ein gewisses Interesse haben, wichtig sind?', 'Kasten „Wie man zielführende Rückbesuche macht“',
    'Ich möchte mir vor allem seine Frage merken. Wenn wir uns wiedersehen, kann ich ihn mit Namen begrüßen und genau dort anknüpfen. Und wenn ich einen Zeitpunkt verspreche, möchte ich auch verlässlich sein.',
    'Ich kann fragen, wann es gut passt. Beim nächsten Mal möchte ich über das sprechen, was ihn interessiert hat.',
    'Ich komme wieder, wenn ich es versprochen habe.',
    'Auch zwischen zwei Gesprächen kann ich für den Menschen beten.',
    ['Halte den Termin ein',3,'Kasten · erster Punkt']);
  card(37,'7 · Video: Beobachtungsfrage','Wie hat die Schwester aus dem Video ihre Vorgehensweise bei Rückbesuchen geändert?', 'Video „Geh Interesse nach“ · Beim Ansehen ergänzen',
    'Vorher hat die Schwester … Dann hat sie sich entschlossen, … Dadurch konnte sie …',
    'Zuerst hat sie … Beim nächsten Mal hat sie dann …',
    'Jetzt macht sie es so: …',
    'Achte im Video auf das Vorher und Nachher. Welche konkrete Änderung beschreibt die Schwester selbst?');
  card(39,'7 · Video: Dranbleiben','Warum sind Rückbesuche die Mühe wert?', 'Prediger 11:6',
    'Ich weiß nach einem kurzen Gespräch nicht, was im anderen weiterarbeitet. Vielleicht kommt ihm die wichtigste Frage erst, wenn ich schon weg bin. Wenn ich wie vereinbart wiederkomme, hat er Gelegenheit, sie zu stellen.',
    'Wenn ich etwas säe, sehe ich nicht gleich, ob es wächst. Vielleicht möchte jemand erst beim zweiten Gespräch mehr wissen.',
    'Vielleicht hat der andere später noch eine Frage.',
    'Der Vergleich mit dem Säen nimmt mir Druck. Ich kann mich liebevoll bemühen, ohne das Ergebnis vorher kennen zu müssen.');

  start(5,202027004,18,23,'18:1-13','Lektion 10 · Modulation','Lass die Frage in Vers 2 als Frage klingen. Wechsle bei den Beispielen ab Vers 5 bewusst das Tempo und mache vor dem Gegensatz in Vers 10 eine Pause.');
  card(10,'1 · Zum Nachdenken','Warum ist es beim Bibellesen eine Hilfe, daran zu denken, dass Jehova nie ungerecht ist?', 'Hesekiel 18:25 · w22.02 S. 2-4 Abs. 3-6',
    'Manchmal lese ich von einem Urteil und frage mich, warum Jehova so entschieden hat. Ich darf dieser Frage nachgehen. Bis ich mehr darüber weiß, hilft mir der Gedanke, dass ich nur einen Teil der Geschichte kenne, Jehova aber auch das Herz des Menschen.',
    'Vielleicht verstehe ich beim Lesen etwas nicht. Dann kann ich nachfragen und weiterlesen. Jehova kennt auch die Dinge, die ich noch nicht weiß.',
    'Jehova weiß alles, was passiert ist. Er ist gerecht.',
    'Im selben Kapitel erklärt Jehova geduldig, wie er urteilt. Das lädt mich ein, den Zusammenhang in Ruhe zu lesen.');
  card(13,gems,'Hes 18:22, Fn. – Was ist damit gemeint, dass sich Jehova Sünden, die er vergeben hat, nicht in Erinnerung ruft?', 'Hesekiel 18:22, Fußnote · w12 1.7. S. 18 Abs. 5-7',
    'Jehova verliert nicht sein Gedächtnis. Er entscheidet sich, eine vergebene Sünde nicht wieder gegen den Menschen zu verwenden. Wenn mir ein alter Fehler noch wehtut, bedeutet das also nicht, dass Jehova ihn mir immer noch vorhält.',
    'Wenn Jehova mir vergeben hat, holt er den Fehler nicht später wieder hervor, um mich doch noch dafür zu bestrafen.',
    'Was Jehova vergeben hat, hält er mir nicht wieder vor.',
    'Wenn ich jemandem vergeben habe, möchte ich beim nächsten Streit nicht wieder mit der alten Sache anfangen.');
  find('Jehova fragt, ob es ihm nicht lieber ist, wenn jemand umkehrt und am Leben bleibt. Das zeigt mir, worauf er hofft, wenn er einen Menschen korrigiert. Er möchte ihn zurückgewinnen. Spürt mein Gegenüber das auch, wenn ich etwas anspreche?',
    'Jehova freut sich, wenn jemand umkehrt. Wenn jemand sich bei mir entschuldigt und sich wirklich ändert, möchte ich ihm auch eine Chance geben.',
    'Jehova freut sich, wenn jemand wieder das Richtige tut.',
    'Ich möchte bei einem Menschen auch die kleinen Schritte sehen, die er schon in die richtige Richtung macht.','und am Leben bleibt',1);
  card(36,'8 · Fürsorge','Was ist ein Grund, warum sich Älteste dafür interessieren, wie es uns geht?', 'Apostelgeschichte 20:28',
    'Jehova hat den Ältesten Menschen anvertraut, die ihm so viel bedeuten, dass er seinen Sohn für sie gab. Wenn einer krank ist und nicht mehr kommen kann, gehört er immer noch genauso zur Herde. Gerade dann tut ein persönlicher Kontakt gut.',
    'Jehova hat die Ältesten gebeten, wie Hirten auf die Versammlung aufzupassen. Auch wer krank zu Hause ist, gehört dazu.',
    'Wie ein Hirte passen die Ältesten auf uns auf.',
    'Manchmal sagt schon ein kurzer Anruf: Du fehlst uns, und wir haben dich nicht vergessen.');
  card(38,'8 · Unterstützung','Wie können wir von der Unterstützung der Ältesten profitieren, wenn wir mit einem gesundheitlichen Problem kämpfen?', 'Punkt 8 · Krankenhaus-Verbindungskomitee (KVK) und Krankenbesuchsgruppe (KBG)',
    'Ich kann früh sagen, was mir Sorgen macht und welche Hilfe ich mir wünsche. Die Ältesten können mit mir beten und bei Bedarf den Kontakt zum KVK herstellen. Es kann bei der Suche nach einem kooperativen Arzt helfen oder dem Behandlungsteam Fachinformationen vermitteln.',
    'Wir können den Ältesten sagen, wenn wir uns vor einem Krankenhausaufenthalt fürchten. Sie können mit uns beten und meinen Eltern helfen, die richtigen Ansprechpartner zu finden.',
    'Ich darf sagen, wenn ich Angst habe. Sie können mit mir beten.',
    'Auch wer gerade nur Kraft für einen kurzen Besuch hat, darf das offen sagen.',
    ['einen kooperativen Arzt zu finden',3,'Punkt 8 · Absatz zum KVK']);
  card(41,'8 · Video: Krankenbesuche','Warum sind die Krankenbesuchsgruppen ein Beweis dafür, dass Jehova wirklich etwas an uns liegt?', 'Psalm 41:3 · Video „Jehova wird dir beistehen, wenn du krank daliegst“',
    'Auf dem Bild spricht ein Bruder mit dem gehörlosen Patienten in Gebärdensprache. So kann der Kranke selbst sagen, was ihm auf dem Herzen liegt. Gerade in einer fremden Klinik kann so ein Besuch die Zusicherung aus Psalm 41 für ihn ganz persönlich machen.',
    'Der Bruder auf dem Bild kann sich in Gebärdensprache mit dem Kranken unterhalten. So kann der Patient auch selbst erzählen, wie es ihm geht. Jehova ist wichtig, dass er sich nicht allein fühlt.',
    'Der kranke Bruder bekommt Besuch. Er ist nicht allein.',
    'Die Brüder nehmen sich Zeit zum Zuhören und können einen Gedanken aus der Bibel mitbringen, der im Moment guttut.',
    ['emotionalen Beistand und biblischen Trost',4,'Punkt 8 · Absatz zur KBG']);
})();
