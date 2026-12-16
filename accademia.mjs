// Accademia Captain Volt: corso base gratuito, una lezione per pagina con quiz di autoverifica.
// Stesse regole delle guide: testo ricavato dai copioni dei video, niente istruzioni per aprire
// quadri, prese o apparecchi, niente norme o valori non presenti nei copioni.
// quiz: { d: domanda, o: [opzioni], g: indice della risposta giusta, s: spiegazione }

export const corso = {
  titolo: 'Corso base: l’impianto elettrico di casa',
  intro: 'Sei lezioni brevi per capire come funziona l’impianto di casa, leggere il quadro e la bolletta, riconoscere i segnali di pericolo e sapere quando chiamare un elettricista. Ogni lezione finisce con un quiz per verificare cosa hai capito.',
};

export const lezioni = [
  {
    id: 'parole-elettricita',
    titolo: 'Le parole dell’elettricità',
    breve: 'Volt, ampere, watt e kWh: le quattro unità che trovi su etichette e bollette.',
    minuti: 6,
    obiettivi: [
      'Distinguere tensione, corrente, potenza ed energia.',
      'Capire perché in bolletta paghi i kWh e non i watt.',
      'Fare un calcolo di consumo con watt e ore.',
    ],
    corpo: `
<h2>Tensione: i volt (V)</h2>
<p>La tensione è la “spinta” che fa muovere la corrente. Nelle case italiane le prese sono a circa <strong>230 volt</strong>. È un valore che non cambi tu: lo fornisce la rete.</p>

<h2>Corrente: gli ampere (A)</h2>
<p>La corrente è quanta elettricità scorre in un cavo. Si misura in ampere. La trovi sulle protezioni del quadro (la sigla <strong>C16</strong> indica 16 ampere) e sulle etichette di multiprese e prolunghe: una multipresa con spina piccola regge in genere <strong>10 A</strong>.</p>

<h2>Potenza: i watt (W)</h2>
<p>La potenza dice quanta energia usa un apparecchio <strong>in ogni momento</strong>. Un phon può assorbire 2000 W, una lampadina LED 10 W. Mille watt fanno un kilowatt (kW).</p>
<p>Potenza, tensione e corrente sono legate: con buona approssimazione, per gli apparecchi di casa, i watt sono volt per ampere. Per questo 10 A a 230 V corrispondono a circa <strong>2300 W</strong>: è il motivo per cui una stufetta da 2000 W e un bollitore da 2000 W insieme sono troppi per una multipresa da 10 A.</p>

<h2>Energia: i kilowattora (kWh)</h2>
<p>L’energia è la potenza usata per un certo tempo. Il calcolo è semplice:</p>
<div class="formula">watt × ore ÷ 1000 = kWh</div>
<ul>
  <li>Un phon da 2000 W acceso al massimo per mezz’ora: 2000 × 0,5 ÷ 1000 = <strong>1 kWh</strong>.</li>
  <li>Una lampadina LED da 10 W, per consumare lo stesso kWh, deve restare accesa <strong>100 ore</strong>.</li>
</ul>
<p>In bolletta paghi i kWh, cioè l’energia consumata, non i watt.</p>

<h2>E i 3 kW del contratto?</h2>
<p>Sono una potenza, non un’energia: indicano quanta potenza puoi usare <strong>tutta insieme</strong>. Nelle case italiane il contratto più diffuso è da 3 kW. Se la superi, il contatore può staccare: lo vediamo nella lezione 3.</p>`,
    approfondisci: ['contatore-stacca', 'multipresa-in-cascata'],
    quiz: [
      { d: 'In bolletta paghi…', o: ['i watt', 'i kilowattora (kWh)', 'gli ampere'], g: 1, s: 'Paghi l’energia consumata nel tempo, che si misura in kWh.' },
      { d: 'Un phon da 2000 W acceso al massimo per mezz’ora consuma…', o: ['0,5 kWh', '1 kWh', '2000 kWh'], g: 1, s: '2000 W × 0,5 ore ÷ 1000 = 1 kWh.' },
      { d: 'Una multipresa da 10 A, a 230 V, regge circa…', o: ['230 W', '2300 W', '23 000 W'], g: 1, s: '10 A × 230 V ≈ 2300 W. Due apparecchi da 2000 W insieme la superano.' },
      { d: 'I 3 kW del contratto indicano…', o: ['l’energia che puoi consumare in un mese', 'la potenza che puoi usare tutta insieme', 'la tensione delle prese'], g: 1, s: 'È una potenza: se accendi insieme troppi apparecchi potenti, il contatore può staccare.' },
    ],
  },
  {
    id: 'quadro-elettrico',
    titolo: 'Il quadro elettrico e le sue protezioni',
    breve: 'Generale, magnetotermico, differenziale e contatore: chi fa cosa.',
    minuti: 7,
    obiettivi: [
      'Riconoscere ogni protezione dalle scritte, senza aprire niente.',
      'Sapere cosa protegge il magnetotermico e cosa il differenziale.',
      'Capire che il contatore non fa parte del tuo impianto.',
    ],
    corpo: `
<h2>Il quadro e l’interruttore generale</h2>
<p>Il quadro elettrico è la scatola, di solito vicino alla porta d’ingresso, da cui partono le linee per le varie stanze. Dentro ci sono le protezioni, una accanto all’altra. Spesso in alto o a sinistra c’è l’<strong>interruttore generale</strong>, che toglie tensione a tutta la casa con un solo gesto. Sappi dove si trova e come raggiungerlo anche al buio.</p>
<p>Il quadro si legge dal fronte: <strong>non si apre togliendo il coperchio</strong>, perché dietro ci sono parti in tensione.</p>

<h2>Il magnetotermico: protegge i cavi</h2>
<p>Protegge i cavi di una linea da due problemi: il <strong>sovraccarico</strong> (troppa corrente per troppo tempo) e il <strong>cortocircuito</strong> (una corrente altissima e improvvisa). La parte termica scatta dopo un po’, quella magnetica in pochi millesimi di secondo.</p>
<p>Lo riconosci da una lettera e un numero, per esempio <strong>C16</strong>: il numero sono gli ampere, la lettera la curva di intervento. Il numero in un rettangolo, come 4500 o 6000, è la corrente di cortocircuito che il dispositivo è in grado di interrompere.</p>

<h2>Il differenziale (salvavita): protegge le persone</h2>
<p>Confronta la corrente che va verso gli apparecchi con quella che torna. Se ne manca una parte, sta finendo da un’altra parte, magari verso terra o attraverso una persona, e stacca.</p>
<p>Lo riconosci da una soglia con il simbolo Δ, per esempio <strong>30 mA</strong>, e da un tasto con la lettera <strong>T</strong> per la prova.</p>

<h2>Il magnetotermico differenziale</h2>
<p>Ha entrambe le cose: la sigla tipo C16, la soglia in mA e il tasto T. Fa tutti e due i lavori.</p>

<h2>Il contatore</h2>
<p>Non è tuo: appartiene al distributore. Misura l’energia che consumi e controlla che non superi la potenza del contratto.</p>

<h2>Una regola</h2>
<p>I valori delle protezioni non si cambiano a caso, per esempio mettendo un numero più alto perché “scatta spesso”: il valore giusto dipende dai cavi e dall’impianto, e lo sceglie chi lo ha progettato.</p>`,
    approfondisci: ['quadro-elettrico', 'differenziale-o-magnetotermico'],
    quiz: [
      { d: 'Una protezione con scritto C16 è…', o: ['un differenziale', 'un magnetotermico', 'il contatore'], g: 1, s: 'Lettera e numero (C16, C10) identificano il magnetotermico: 16 sono gli ampere.' },
      { d: 'Il differenziale (salvavita) protegge soprattutto…', o: ['le persone dalle dispersioni', 'i cavi dal sovraccarico', 'la bolletta dai consumi alti'], g: 0, s: 'Interviene quando una parte della corrente non torna indietro, per esempio attraverso una persona.' },
      { d: 'Come riconosci un differenziale dal fronte?', o: ['Da una sigla come C10', 'Dalla soglia in mA con il simbolo Δ e dal tasto T', 'Dal colore della levetta'], g: 1, s: 'Soglia in milliampere (per esempio 30 mA) e tasto di prova T.' },
      { d: 'Una protezione scatta spesso. Cosa NON va fatto?', o: ['Chiamare un elettricista', 'Sostituirla con una di valore più alto', 'Annotare quando succede'], g: 1, s: 'Il valore dipende dai cavi e dall’impianto: alzarlo toglie protezione invece di risolvere.' },
    ],
  },
  {
    id: 'quando-salta-la-corrente',
    titolo: 'Quando salta la corrente',
    breve: 'Capire chi è intervenuto e cosa puoi fare in sicurezza.',
    minuti: 7,
    obiettivi: [
      'Capire dal quadro se è intervenuto il contatore, il magnetotermico o il differenziale.',
      'Fare i controlli sicuri quando il salvavita scatta.',
      'Provare il salvavita con il tasto T.',
    ],
    corpo: `
<h2>Chi è scattato?</h2>
<ul>
  <li><strong>Casa tutta spenta, ma nel quadro le levette sono tutte su</strong>: probabilmente è intervenuto il contatore, perché hai chiesto più potenza di quella del contratto. Spegni qualche apparecchio e riattivalo come indicato dal distributore, di solito con un pulsante o una levetta sul contatore stesso.</li>
  <li><strong>Giù un magnetotermico</strong>: il problema riguarda quella linea, troppi carichi o un guasto.</li>
  <li><strong>Giù il differenziale</strong>: c’è una dispersione, spesso un apparecchio difettoso o un’infiltrazione d’acqua.</li>
</ul>

<h2>Riarmare: una volta sola</h2>
<p>Puoi provare a riarmare una volta. Se scatta di nuovo subito, non insistere e non tenere la levetta alzata con la forza: la protezione sta facendo il suo lavoro. Non escludere mai il salvavita e non bloccarlo in posizione.</p>

<h2>Se scatta il salvavita: quattro controlli</h2>
<ol class="passi">
  <li><strong>Guarda cosa stavi usando</strong> quando è mancata la corrente: ti indica da dove iniziare.</li>
  <li><strong>Spegni e scollega gli apparecchi</strong> usati poco prima. Non toccare spine o prese se sono calde, annerite o bagnate.</li>
  <li><strong>Abbassa gli interruttori delle singole linee</strong> e riarma il salvavita una sola volta. Se non resta su, fermati e chiama un elettricista.</li>
  <li><strong>Se resta su, rialza una linea alla volta.</strong> Quella che lo fa scattare è il circuito da far controllare: lasciala disattivata.</li>
</ol>

<h2>Il tasto T: provare il salvavita</h2>
<p>Avvisa chi è in casa, perché la prova toglie la corrente. Con il salvavita inserito premi il tasto T o TEST: deve scattare subito. Per ripristinarlo porta la leva completamente in basso e poi rialzala. Se non scatta, il test non è superato: fallo controllare da un elettricista. Ogni quanto ripetere la prova lo indica il produttore.</p>`,
    approfondisci: ['salvavita-scatta', 'contatore-stacca', 'tasto-test-salvavita'],
    quiz: [
      { d: 'Casa al buio, ma nel quadro le levette sono tutte alzate. Cosa è intervenuto, molto probabilmente?', o: ['Il differenziale', 'Il contatore', 'Un magnetotermico'], g: 1, s: 'Se nessuna levetta è abbassata, di solito ha staccato il contatore per superamento della potenza.' },
      { d: 'Riarmi il salvavita e scatta di nuovo subito. Cosa fai?', o: ['Lo tengo alzato finché resta su', 'Riprovo più volte', 'Mi fermo e chiamo un elettricista'], g: 2, s: 'Si riarma una volta sola: se scatta di nuovo, la protezione sta segnalando un problema.' },
      { d: 'Premi il tasto T e il salvavita non scatta. Significa che…', o: ['va tutto bene', 'il test non è superato e va fatto controllare', 'devi premerlo più forte per un minuto'], g: 1, s: 'Il dispositivo deve scattare subito: se non lo fa, serve un controllo professionale.' },
      { d: 'Rialzando una linea alla volta, il salvavita scatta su una. Cosa fai?', o: ['La lasci disattivata e la fai controllare', 'La rialzi finché tiene', 'Escludi il salvavita'], g: 0, s: 'Hai individuato il circuito con il possibile problema: resta spento fino alla verifica.' },
    ],
  },
  {
    id: 'prese-spine-multiprese',
    titolo: 'Prese, spine, multiprese e prolunghe',
    breve: 'Dove nascono i problemi di tutti i giorni e come evitarli.',
    minuti: 8,
    obiettivi: [
      'Riconoscere i segnali di una presa o spina che scalda.',
      'Capire perché le multiprese non vanno in cascata.',
      'Usare correttamente prolunghe e adattatori.',
    ],
    corpo: `
<h2>Presa o spina calda</h2>
<p>Un leggero tepore può dipendere dall’apparecchio e dal tempo di utilizzo. Ma una presa difficile da toccare, odore di plastica, annerimenti, deformazioni o crepitii sono segnali da non ignorare. Spegni l’apparecchio e, se puoi farlo senza toccare parti danneggiate, scollega la spina afferrandone il corpo, senza tirare il cavo. Se vedi fumo, scintille o plastica fusa non avvicinare le mani: togli alimentazione dal quadro solo se puoi farlo in sicurezza e chiedi assistenza.</p>

<h2>Il cattivo contatto</h2>
<p>Se la spina è inserita solo in parte o i contatti sono usurati, il calore si concentra in un punto piccolo. Attenzione: <strong>le protezioni possono non scattare</strong>, perché la corrente complessiva resta normale mentre quel punto continua a scaldarsi.</p>

<h2>Multipresa su multipresa</h2>
<p>Tutto quello che colleghi alla seconda multipresa passa anche dalla prima, dalla sua spina e dalla presa a muro: le correnti si sommano, ma il limite resta quello del punto più debole. E ogni spina o adattatore in più è un contatto in più che può scaldare. Il numero di fori non dice quanta potenza puoi collegare: leggi il limite sull’etichetta.</p>
<p>Gli apparecchi potenti, come stufette, forni, asciugacapelli e condizionatori portatili, vanno collegati direttamente alla presa a muro.</p>

<h2>La prolunga sul rullo</h2>
<p>Sul rullo i giri sono stretti uno sull’altro e il calore resta intrappolato, soprattutto nei giri interni. Molti rulli riportano due potenze: con il cavo avvolto, molto più bassa, e con il cavo svolto. Con un carico potente svolgi tutto il cavo, anche se ti serve un metro, e non coprire il rullo.</p>

<h2>Spina tedesca e adattatori</h2>
<p>La spina Schuko ha due spinotti tondi e la terra sui lati. In una presa italiana a tre fori allineati non entra bene: forzata o infilata a metà, il contatto è precario e la terra non è collegata. Un adattatore va bene solo se è di qualità, collega anche la terra e rispetti la corrente massima scritta sopra. Mai adattatori uno sull’altro.</p>

<h2>Il caricabatterie</h2>
<p>Un caricatore tiepido durante la ricarica è normale. Non lo è se è troppo caldo da tenere in mano, se senti odore di bruciato, se la plastica è deformata o annerita, o se si scalda anche senza niente collegato: in quei casi va sostituito, non aperto. Il nastro adesivo non ripara un cavo rovinato.</p>`,
    approfondisci: ['presa-calda', 'multipresa-in-cascata', 'prolunga-avvolta'],
    quiz: [
      { d: 'Il numero di fori di una multipresa indica quanta potenza puoi collegare?', o: ['Sì, più fori più potenza', 'No, conta il limite scritto sull’etichetta', 'Sì, ma solo per le multiprese nuove'], g: 1, s: 'I fori dicono quante spine entrano, non quanta corrente regge la multipresa.' },
      { d: 'Un cattivo contatto in una presa fa sempre scattare il magnetotermico?', o: ['Sì, sempre', 'No, può scaldare senza far scattare nessuna protezione', 'Solo di notte'], g: 1, s: 'La corrente complessiva può restare normale mentre il punto difettoso si scalda.' },
      { d: 'Devi collegare una stufetta alla prolunga sul rullo. Come fai?', o: ['Svolgi tutto il cavo', 'Svolgi solo il metro che serve', 'Copri il rullo per proteggerlo'], g: 0, s: 'Avvolto, il cavo non disperde il calore: con carichi potenti va svolto tutto. Meglio ancora la presa a muro.' },
      { d: 'Una spina tedesca (Schuko) non entra bene nella presa italiana. Cosa fai?', o: ['La spingo con forza', 'La lascio inserita a metà', 'Uso un adattatore di qualità che colleghi la terra, oppure una presa adatta'], g: 2, s: 'Forzata o a metà, il contatto è precario e la terra non è collegata.' },
    ],
  },
  {
    id: 'sicurezza',
    titolo: 'Sicurezza: cosa puoi fare tu e cosa no',
    breve: 'I limiti del fai da te, il cercafase e quando chiamare un professionista.',
    minuti: 6,
    obiettivi: [
      'Sapere cosa puoi fare in sicurezza e cosa va lasciato a un professionista.',
      'Capire perché il cercafase non è una verifica.',
      'Dare all’elettricista le informazioni giuste.',
    ],
    corpo: `
<h2>Cosa puoi fare tu</h2>
<ul>
  <li>Spegnere e scollegare un apparecchio, se puoi farlo senza toccare parti danneggiate.</li>
  <li>Abbassare l’interruttore generale: se un apparecchio fa fumo, è la prima cosa che puoi fare senza toccarlo.</li>
  <li>Riarmare una protezione una volta, e provare il salvavita con il tasto T.</li>
  <li>Controllare a vista spine, cavi e multiprese, con l’apparecchio spento e scollegato.</li>
  <li>Etichettare il quadro: abbassa una levetta alla volta e scrivi cosa si spegne.</li>
</ul>

<h2>Cosa non fare</h2>
<ul>
  <li>Aprire prese, quadro o apparecchi, o stringere morsetti se non sei qualificato.</li>
  <li>Spruzzare detergenti o lubrificanti nei contatti.</li>
  <li>Mettere nastro su un cavo danneggiato per continuare a usarlo.</li>
  <li>Escludere il salvavita o cambiare i valori delle protezioni.</li>
  <li>Coprire con mobili o tessuti una presa calda o una multipresa.</li>
</ul>

<h2>Il cercafase non è una verifica</h2>
<p>Se la lampadina si accende, quel punto è probabilmente collegato alla fase, ma è un’indicazione, non una misura, e può anche accendersi quando non dovrebbe. Se non si accende può dipendere dalla luce dell’ambiente, dal contatto, dalle scarpe o da un attrezzo difettoso: <strong>spento non significa senza tensione</strong>. Un elettricista usa un rilevatore di tensione bipolare, provato su una sorgente nota prima e dopo, e lavora con la linea disalimentata.</p>

<h2>Quando chiamare un elettricista</h2>
<p>Quando una protezione scatta di nuovo dopo il riarmo, quando una presa si scalda più volte o è annerita, deformata o crepita, quando senti odore di bruciato, quando più prese dello stesso ambiente danno problemi o l’impianto è vecchio e alimenta carichi elevati.</p>

<h2>Cosa dirgli</h2>
<p>Informazioni precise lo aiutano: quale dispositivo è scattato, se succede sempre alla stessa ora o con lo stesso apparecchio acceso, se piove o se è appena stata fatta una pulizia con acqua.</p>`,
    approfondisci: ['cercafase', 'presa-calda', 'quadro-elettrico'],
    quiz: [
      { d: 'Il cercafase non si accende su un contatto. Significa che non c’è tensione?', o: ['Sì, è sicuro', 'No, spento non significa senza tensione', 'Sì, se lo provi due volte'], g: 1, s: 'Luce ambiente, contatto, scarpe isolanti o un attrezzo difettoso possono nasconderla.' },
      { d: 'Un apparecchio fa fumo. Qual è la prima cosa che puoi fare in sicurezza?', o: ['Toccarlo per staccare la spina', 'Abbassare l’interruttore generale, se puoi farlo in sicurezza', 'Versarci sopra dell’acqua'], g: 1, s: 'Il generale toglie tensione a tutta la casa senza toccare l’apparecchio.' },
      { d: 'Il cavo di un apparecchio è spellato. Cosa fai?', o: ['Lo ripari con il nastro adesivo', 'Non lo usi più e lo fai sostituire', 'Lo usi solo per poco tempo'], g: 1, s: 'Il nastro non ripara un cavo danneggiato.' },
      { d: 'Quale informazione è utile dare all’elettricista?', o: ['Quale dispositivo è scattato e quando succede', 'Il colore del quadro', 'Nessuna, capirà da solo'], g: 0, s: 'Dispositivo, orario, apparecchi accesi, pioggia o pulizie con acqua aiutano a trovare il guasto.' },
    ],
  },
  {
    id: 'fotovoltaico',
    titolo: 'Fotovoltaico: le basi',
    breve: 'kW e kWh, autoconsumo, batteria e cosa chiedere prima di firmare.',
    minuti: 6,
    obiettivi: [
      'Distinguere la potenza dell’impianto dall’energia prodotta.',
      'Capire perché l’autoconsumo è la chiave del risparmio.',
      'Sapere quali dati chiedere in un preventivo.',
    ],
    corpo: `
<h2>kW e kWh, di nuovo</h2>
<p>Il <strong>kW</strong> indica la potenza dell’impianto: quanto può produrre nel momento di massimo sole. Il <strong>kWh</strong> è l’energia: quella che l’impianto produce in un anno e quella che trovi in bolletta. È la stessa distinzione della lezione 1.</p>

<h2>Autoconsumo: dove nasce il risparmio</h2>
<p>L’energia che usi mentre i pannelli producono non la compri dalla rete: è il risparmio più diretto. Quella che non usi in quel momento viene immessa in rete e valorizzata, ma di solito molto meno di quanto paghi l’energia che prelevi. Per questo conviene spostare i consumi nelle ore di sole: lavatrice, lavastoviglie, acqua calda.</p>

<h2>La batteria di accumulo</h2>
<p>Conserva l’energia prodotta di giorno per usarla la sera, aumentando l’autoconsumo. Ha senso se in casa si consuma molto la sera e se il costo aggiuntivo rientra in tempi ragionevoli. Prima di comprarla controlla capacità utile, garanzia e numero di cicli dichiarati.</p>

<h2>Detrazioni</h2>
<p>Le agevolazioni cambiano nel tempo e una detrazione si recupera solo se hai abbastanza imposte da cui detrarla (capienza fiscale). Verifica i requisiti con un CAF o un professionista fiscale.</p>

<h2>Cosa chiedere prima di firmare</h2>
<ul>
  <li>La produzione annua stimata in kWh, non solo la potenza in kW.</li>
  <li>Marca, modello e garanzie di pannelli, inverter ed eventuale batteria.</li>
  <li>Cosa è incluso: pratiche, connessione alla rete, smaltimento, manutenzione.</li>
  <li>Il calcolo del rientro con i tuoi consumi reali, non con valori medi.</li>
</ul>`,
    approfondisci: ['fotovoltaico'],
    quiz: [
      { d: 'Il risparmio più diretto del fotovoltaico viene da…', o: ['l’energia immessa in rete', 'l’autoconsumo, cioè l’energia usata mentre i pannelli producono', 'la potenza in kW dei pannelli'], g: 1, s: 'L’energia autoconsumata non la compri dalla rete; quella immessa è valorizzata di solito molto meno.' },
      { d: 'In un preventivo, il dato più utile per stimare il risparmio è…', o: ['la produzione annua stimata in kWh', 'il colore dei pannelli', 'solo la potenza in kW'], g: 0, s: 'I kWh prodotti in un anno, confrontati con i tuoi consumi, dicono quanto risparmi.' },
      { d: 'Quando ha più senso valutare una batteria di accumulo?', o: ['Quando in casa si consuma molto la sera', 'Sempre, in ogni caso', 'Solo se il tetto è in ombra'], g: 0, s: 'Sposta alla sera l’energia prodotta di giorno; va valutata su costo e consumi serali.' },
      { d: 'Una detrazione fiscale si recupera per intero…', o: ['sempre', 'solo se hai abbastanza imposte da cui detrarla', 'solo con la batteria'], g: 1, s: 'È la capienza fiscale: verificala con un CAF o un professionista.' },
    ],
  },
];
