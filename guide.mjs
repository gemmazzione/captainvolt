// Guide scritte, una per ogni video lungo. Testo ricavato dal copione del video.
// Regole: niente istruzioni per aprire quadri, prese o apparecchi; niente norme o valori non verificati.

export const guide = [
  {
    id: 'quadro-elettrico',
    video: 'nTO5Z3GvHXY',
    tema: 'salvavita-quadro',
    titolo: 'Il quadro elettrico di casa: differenziale, magnetotermico e contatore',
    meta: 'Quando salta la corrente: come capire se è intervenuto il contatore, il magnetotermico o il differenziale (salvavita), come leggere C16 e 30 mA e cosa fare.',
    intro: 'Salta la corrente e davanti al quadro trovi una fila di levette e simboli. Ecco cosa fa ognuno, come riconoscerli e cosa ti stanno dicendo quando intervengono. Niente attrezzi e niente coperchi da aprire: basta guardare.',
    inBreve: [
      'Il contatore controlla la potenza del contratto.',
      'Il magnetotermico protegge i cavi da sovraccarico e cortocircuito.',
      'Il differenziale (salvavita) interviene quando c’è una dispersione di corrente.',
      'Se una protezione scatta di nuovo subito dopo il riarmo, non insistere: chiama un elettricista.',
    ],
    capitoli: [
      ['0:00', 'Introduzione'], ['0:22', 'Il contatore'], ['0:40', 'Quando stacca il contatore'], ['0:56', 'Cosa fare se è il contatore'],
      ['1:15', 'Il quadro elettrico'], ['1:34', 'L’interruttore generale'], ['1:52', 'Il magnetotermico'], ['2:12', 'Parte termica e parte magnetica'],
      ['2:27', 'Leggere la sigla (C16, 4500)'], ['2:53', 'Il differenziale'], ['3:14', 'Soglia 30 mA e tasto T'], ['3:43', 'Magnetotermico differenziale'],
      ['4:03', 'Chi è scattato?'], ['4:24', 'Se scatta di nuovo'], ['4:41', 'Etichetta il tuo quadro'], ['5:05', 'Cosa dire all’elettricista'],
      ['5:22', 'Due regole'], ['5:41', 'Riepilogo'],
    ],
    corpo: `
<h2>Il contatore: la potenza del contratto</h2>
<p>Il contatore non è tuo: appartiene al distributore e misura l’energia che consumi. Ma controlla anche che tu non usi più potenza di quella prevista dal contratto. Nelle case italiane il valore più diffuso è 3 kW.</p>
<p>Se accendi insieme forno, lavatrice e phon, la potenza richiesta supera quella del contratto. Il contatore tollera un piccolo superamento per un certo tempo, poi stacca tutto. In casa si spegne ogni cosa, ma nel quadro <strong>nessuna levetta è abbassata</strong>.</p>
<p>Cosa fare: spegni qualche apparecchio e riattiva il contatore come indicato dal distributore, di solito con un pulsante o una levetta sul contatore stesso. Se succede spesso, il punto non è l’impianto: è il contratto, oppure l’abitudine di accendere troppe cose insieme.</p>

<h2>Il quadro e l’interruttore generale</h2>
<p>Il quadro elettrico è la scatola, di solito vicino alla porta d’ingresso, da cui partono le linee per le varie stanze. Dentro ci sono le protezioni, una accanto all’altra. Spesso in alto o a sinistra trovi l’interruttore generale, che toglie tensione a tutta la casa con un solo gesto.</p>
<p>Vale la pena sapere dove si trova e saperlo raggiungere anche al buio. Se un apparecchio fa fumo, abbassare il generale è la prima cosa che puoi fare in sicurezza, senza toccare l’apparecchio.</p>

<h2>Il magnetotermico: protegge i cavi</h2>
<p>Protegge i cavi di una linea da due problemi: il <strong>sovraccarico</strong> (troppa corrente per troppo tempo, per esempio troppi apparecchi sulla stessa linea) e il <strong>cortocircuito</strong> (una corrente altissima e improvvisa). Per questo ha due parti: una termica, che scatta dopo un po’, e una magnetica, che reagisce in pochi millesimi di secondo.</p>
<p>Come riconoscerlo: sulla parte frontale trovi una lettera e un numero, per esempio <strong>C16</strong> o <strong>C10</strong>. Il numero è la corrente nominale in ampere, la lettera la curva di intervento. Spesso c’è anche un numero in un rettangolo, come 4500 o 6000: è la corrente di cortocircuito che il dispositivo è in grado di interrompere.</p>

<h2>Il differenziale (salvavita): protegge le persone</h2>
<p>Confronta la corrente che va verso gli apparecchi con quella che torna indietro. Se manca qualcosa, una parte della corrente sta finendo da un’altra parte, magari verso terra o attraverso una persona: e in quel caso stacca.</p>
<p>Sopra trovi un valore con il simbolo Δ, per esempio <strong>30 mA</strong>: è la soglia di dispersione a cui interviene. E un tasto con la lettera <strong>T</strong>: il tasto di prova, da usare periodicamente come indica il produttore. Un piccolo simbolo con una o più onde indica il tipo di differenziale.</p>
<p>Esistono anche i <strong>magnetotermici differenziali</strong>, che fanno entrambe le cose: hanno sia la sigla tipo C16 sia la soglia in mA e il tasto T.</p>

<h2>Chi è scattato? Come leggerlo</h2>
<ul>
  <li><strong>Quadro tutto su, casa tutta spenta</strong>: probabilmente è intervenuto il contatore.</li>
  <li><strong>Giù un magnetotermico</strong>: il problema riguarda quella linea, troppi carichi o un guasto.</li>
  <li><strong>Giù il differenziale</strong>: c’è una dispersione, spesso un apparecchio difettoso o un’infiltrazione d’acqua.</li>
</ul>
<p>Puoi provare a riarmare una volta. Se il dispositivo scatta di nuovo subito, non insistere e non tenere la levetta alzata con la forza: le protezioni stanno facendo il loro lavoro. Stacca gli apparecchi sospetti e chiama un elettricista.</p>

<h2>Un consiglio pratico: etichetta il quadro</h2>
<p>Se le protezioni non hanno un’etichetta, scrivi sotto ognuna a cosa corrisponde: cucina, bagno, prese del soggiorno, luci. Basta abbassare una levetta alla volta e vedere cosa si spegne in casa, senza aprire nulla.</p>
<p>E quando chiami l’elettricista, dagli informazioni precise: quale dispositivo è scattato, se succede sempre alla stessa ora o con lo stesso apparecchio acceso, se piove o se è appena stata fatta una pulizia con acqua.</p>

<h2>Due regole da ricordare</h2>
<ul>
  <li>Il quadro non si apre togliendo il coperchio: dietro ci sono parti in tensione.</li>
  <li>Le protezioni non si sostituiscono a caso con modelli diversi, per esempio con un numero più alto perché “scatta spesso”. Il valore giusto dipende dai cavi e dall’impianto.</li>
</ul>`,
  },
  {
    id: 'presa-calda',
    video: '6bCCxIbVGOQ',
    tema: 'prese-spine-multiprese',
    titolo: 'Presa calda: cause, controlli sicuri e quando chiamare un elettricista',
    meta: 'Presa o spina che si scalda: le cause più comuni (cattivo contatto, sovraccarico, spina non compatibile), cosa fare subito e quando chiamare un elettricista.',
    intro: 'Una presa o una spina che si scalda non è mai un dettaglio. Può dipendere da un sovraccarico, da un cattivo contatto, da una spina non adatta o da componenti usurati. Ecco come riconoscere i segnali e cosa fare, senza aprire niente.',
    inBreve: [
      'Calore, odore di bruciato, annerimenti o crepitii sono segnali da non ignorare.',
      'Prima cosa: spegni l’apparecchio e, se puoi farlo senza toccare parti danneggiate, scollega la spina.',
      'Gli apparecchi potenti vanno collegati direttamente alla presa a muro.',
      'Presa annerita o deformata: non usarla e chiama un elettricista.',
    ],
    capitoli: [
      ['00:00', 'Segnali da non ignorare'], ['00:23', 'Cosa fare subito'], ['00:59', 'Cattivo contatto'], ['01:29', 'Sovraccarico della multipresa'],
      ['02:03', 'Compatibilità tra spina e presa'], ['02:31', 'Controllo visivo'], ['03:02', 'Confronto controllato'], ['03:35', 'Errori da evitare'],
      ['04:13', 'Quando chiamare un elettricista'], ['04:47', 'Verifica professionale'], ['05:18', 'Prevenzione'],
    ],
    corpo: `
<h2>I segnali da non ignorare</h2>
<p>Una presa o una spina tiepida dopo un uso intenso può capitare; una presa <strong>calda al tatto</strong>, con odore di plastica bruciata, segni scuri, crepitii o una spina che si deforma, no. Sono segnali che qualcosa sta dissipando calore dove non dovrebbe.</p>

<h2>Cosa fare subito</h2>
<ul>
  <li>Spegni l’apparecchio collegato.</li>
  <li>Se la spina e la presa non sono danneggiate, scollega la spina tenendola dal corpo, non dal cavo.</li>
  <li>Se vedi parti annerite, fuse o fumo, non toccarle: abbassa l’interruttore generale o quello della linea dal quadro.</li>
  <li>Non usare più quella presa finché non è stata controllata.</li>
</ul>

<h2>Le cause più comuni</h2>
<p><strong>Cattivo contatto.</strong> Una spina che entra “lenta”, contatti allentati o usurati: il passaggio di corrente è più difficile e quel punto si scalda anche con carichi normali.</p>
<p><strong>Sovraccarico.</strong> Troppi apparecchi sulla stessa presa o sulla stessa multipresa: le correnti si sommano. Stufette, forni, phon e bollitori assorbono molto e vanno collegati direttamente al muro.</p>
<p><strong>Spina e presa non compatibili.</strong> Adattatori forzati o spine inserite a metà riducono la superficie di contatto e aumentano il riscaldamento.</p>

<h2>Il controllo che puoi fare da solo: guardare</h2>
<p>Senza smontare niente, guarda la presa e la spina: colore, crepe, deformazioni, segni di bruciatura, cavo schiacciato o rovinato vicino alla spina. Se trovi uno di questi segni, quell’oggetto non va più usato.</p>

<h2>Errori da evitare</h2>
<ul>
  <li>Continuare a usare la presa “tanto funziona”.</li>
  <li>Aprire la presa o la placca per “stringere i fili”.</li>
  <li>Risolvere con un’altra multipresa o con un adattatore.</li>
</ul>

<h2>Quando chiamare un elettricista</h2>
<p>Se la presa è annerita, deformata, se il calore si ripete o se scatta una protezione del quadro, serve una verifica professionale: l’elettricista controlla i collegamenti e la linea con gli strumenti adatti e sostituisce le parti danneggiate. Se le prese in casa non bastano, può anche aggiungerne di nuove dove servono.</p>`,
  },
  {
    id: 'fotovoltaico',
    video: 'Xf05-NUPl-U',
    tema: 'fotovoltaico',
    titolo: 'Fotovoltaico: quanto si risparmia e in quanti anni rientra la spesa',
    meta: 'Fotovoltaico domestico spiegato semplice: kW e kWh, autoconsumo, energia immessa, batteria di accumulo, detrazioni e i dati da chiedere prima di firmare un preventivo.',
    intro: 'Il fotovoltaico conviene davvero? Dipende da pochi numeri: quanto produce l’impianto, quanta energia consumi mentre c’è il sole, quanto costa e quali agevolazioni puoi usare. Nel video c’è un esempio completo su un impianto domestico; qui trovi i concetti per leggerlo.',
    inBreve: [
      'kW è la potenza dell’impianto, kWh è l’energia prodotta o consumata.',
      'Il risparmio vero viene dall’autoconsumo: l’energia usata mentre il sole produce.',
      'La batteria aumenta l’autoconsumo, ma va valutata sul costo e sui consumi serali.',
      'I valori del video sono indicativi: il risultato dipende da tetto, zona, consumi e preventivo.',
    ],
    capitoli: [
      ['0:00', 'Il fotovoltaico conviene davvero?'], ['0:22', 'Kilowatt e kilowattora'], ['0:49', 'Autoconsumo'], ['1:13', 'Energia immessa e Ritiro Dedicato'],
      ['1:35', 'Esempio: impianto da 4,5 kW'], ['2:43', 'Detrazione 50% e 36%'], ['3:25', 'Capienza fiscale'], ['3:41', 'Aumentare l’autoconsumo'],
      ['4:22', 'Con la batteria'], ['5:03', 'Cosa controllare prima di comprare un accumulo'], ['5:16', 'Altri incentivi'], ['5:46', 'Quando conviene'],
      ['6:09', 'Quando conviene poco'], ['6:27', 'Riepilogo'], ['6:52', 'Cosa serve prima di firmare'],
    ],
    corpo: `
<h2>Kilowatt e kilowattora</h2>
<p>Il <strong>kW</strong> (kilowatt) indica la potenza dell’impianto: quanto può produrre nel momento di massimo sole. Il <strong>kWh</strong> (kilowattora) è l’energia: quella che l’impianto produce in un anno e quella che trovi in bolletta.</p>

<h2>Autoconsumo: dove nasce il risparmio</h2>
<p>L’energia che usi mentre i pannelli producono non la compri dalla rete: è il risparmio più diretto. L’energia che non usi in quel momento viene immessa in rete e valorizzata, ma di solito molto meno di quanto paghi l’energia che prelevi. Per questo conta spostare i consumi nelle ore di sole: lavatrice, lavastoviglie, acqua calda, ricarica dell’auto se c’è.</p>

<h2>La batteria di accumulo</h2>
<p>La batteria conserva l’energia prodotta di giorno per usarla la sera, aumentando l’autoconsumo. Ha senso se in casa si consuma molto la sera e se il costo aggiuntivo rientra in tempi ragionevoli. Prima di comprarla, controlla capacità utile, garanzia e numero di cicli dichiarati.</p>

<h2>Detrazioni e capienza fiscale</h2>
<p>Le agevolazioni cambiano nel tempo e dipendono dalla tua situazione: nel video trovi i valori verificati a dicembre 2026. Ricorda che una detrazione si recupera solo se hai abbastanza imposte da cui detrarla (la cosiddetta capienza fiscale): verifica i requisiti con un CAF o un professionista fiscale.</p>

<h2>Quando conviene, quando conviene poco</h2>
<p>Conviene di più con un tetto ben esposto, consumi alti durante il giorno e un preventivo chiaro. Conviene poco con tetti ombreggiati, consumi quasi tutti serali senza batteria o prezzi fuori mercato.</p>

<h2>Cosa chiedere prima di firmare</h2>
<ul>
  <li>Produzione annua stimata in kWh, non solo la potenza in kW.</li>
  <li>Marca, modello e garanzie di pannelli, inverter ed eventuale batteria.</li>
  <li>Cosa è incluso: pratiche, connessione alla rete, smaltimento, manutenzione.</li>
  <li>Il calcolo del rientro con i tuoi consumi reali, non con valori medi.</li>
</ul>`,
  },
];
