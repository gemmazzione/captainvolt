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
      'Il cattivo contatto può scaldare senza far scattare nessuna protezione.',
      'Presa annerita, deformata o calda più volte: fuori servizio e verifica di un elettricista.',
    ],
    capitoli: [
      ['00:00', 'Segnali da non ignorare'], ['00:23', 'Cosa fare subito'], ['00:59', 'Cattivo contatto'], ['01:29', 'Sovraccarico della multipresa'],
      ['02:03', 'Compatibilità tra spina e presa'], ['02:31', 'Controllo visivo'], ['03:02', 'Confronto controllato'], ['03:35', 'Errori da evitare'],
      ['04:13', 'Quando chiamare un elettricista'], ['04:47', 'Verifica professionale'], ['05:18', 'Prevenzione'],
    ],
    corpo: `
<h2>Calda o troppo calda?</h2>
<p>Un leggero aumento di temperatura può dipendere dall’apparecchio e dal tempo di utilizzo. Ma una presa difficile da toccare, con odore di plastica, annerimenti o deformazioni, richiede di interrompere subito l’uso.</p>

<h2>Cosa fare subito</h2>
<ul>
  <li>Spegni l’apparecchio dal suo comando.</li>
  <li>Se la spina non è deformata, non fa scintille e puoi raggiungerla senza toccare parti molto calde, scollegala afferrando il corpo della spina. Non tirare il cavo.</li>
  <li>Se vedi fumo, scintille o plastica fusa, non avvicinare le mani: togli alimentazione dal quadro solo se puoi farlo in sicurezza e chiedi assistenza.</li>
</ul>

<h2>Causa 1: il cattivo contatto</h2>
<p>La corrente deve passare attraverso superfici metalliche ben accoppiate. Se la spina è inserita solo in parte, se i contatti sono usurati o se una connessione interna è allentata, la resistenza aumenta in un punto molto piccolo e il calore si concentra proprio lì.</p>
<p>Attenzione: l’interruttore automatico può anche non scattare, perché la corrente complessiva può restare sotto il suo valore nominale mentre il punto difettoso continua a scaldarsi.</p>

<h2>Causa 2: il sovraccarico della multipresa</h2>
<p>Il numero di fori non indica quanta potenza puoi collegare. Leggi il limite riportato sulla multipresa e confrontalo con la somma delle potenze degli apparecchi: una stufetta da 2000 W e un piccolo forno elettrico insieme possono superarlo rapidamente. Adattatori e multiprese collegati uno dentro l’altro aumentano i punti di contatto: per questo non vanno usati in cascata.</p>

<h2>Causa 3: spina e presa non compatibili</h2>
<p>Una spina non va forzata in una presa diversa né lasciata inclinata dal peso di un alimentatore. L’inserimento deve essere completo e stabile. Se la spina entra troppo facilmente, si muove o resta parzialmente fuori, non continuare a usarla e non piegare i contatti per farla stringere meglio: il componente va controllato e, se serve, sostituito.</p>

<h2>Il controllo visivo, senza aprire niente</h2>
<p>Con l’apparecchio spento e scollegato, osserva la placca, la spina e il primo tratto di cavo. Cerca zone annerite, plastica deformata, crepe, contatti ossidati, cavo schiacciato o guaina rotta. Controlla anche il punto in cui il cavo entra nella spina e nell’apparecchio: le piegature ripetute possono danneggiarlo.</p>

<h2>Un confronto utile</h2>
<p>Dopo che tutto si è raffreddato, e solo se spina e cavo non mostrano danni, collega lo stesso apparecchio a un’altra presa in buone condizioni. Se il calore ricompare, il problema potrebbe essere nel cavo o nella spina dell’apparecchio. Se compare solo sulla prima presa, quella presa resta fuori servizio fino alla verifica.</p>
<p>Questo confronto non sostituisce le misure di un elettricista e non va fatto se ci sono bruciature, deformazioni, odore forte o scintille.</p>

<h2>Errori da evitare</h2>
<ul>
  <li>Aprire la presa per stringere i morsetti se non sei qualificato.</li>
  <li>Spruzzare detergenti o lubrificanti nei contatti.</li>
  <li>Coprire una presa calda con mobili o tessuti.</li>
  <li>Mettere nastro su un cavo danneggiato per continuare a usarlo.</li>
  <li>Sostituire la multipresa con una “più potente” senza sapere se presa a muro e circuito sono adeguati.</li>
  <li>Considerare il salvavita una garanzia contro ogni surriscaldamento: un cattivo contatto localizzato può scaldare senza far intervenire nessuna protezione.</li>
</ul>

<h2>Quando chiamare un elettricista</h2>
<p>Se la presa si scalda più volte, se la spina non resta stabile, se senti crepitii, se compaiono annerimenti, odore di bruciato, plastica fusa o scintille, o se la placca è molto calda. Serve una verifica anche quando più prese dello stesso ambiente danno problemi, quando gli interruttori scattano senza una causa evidente o quando l’impianto è vecchio e alimenta carichi elevati.</p>
<p>Il professionista può disalimentare il circuito, controllare serraggio e stato dei contatti, misurare il carico, verificare la protezione e sostituire i componenti danneggiati.</p>

<h2>Prevenzione</h2>
<ul>
  <li>Usa gli apparecchi potenti su prese adatte e in buone condizioni.</li>
  <li>Niente adattatori in cascata; leggi la potenza massima delle multiprese.</li>
  <li>Inserisci sempre completamente le spine e non lasciare alimentatori pesanti sospesi sulla presa.</li>
  <li>Tieni cavi e multiprese lontani da acqua, schiacciamenti e fonti di calore.</li>
  <li>Ogni tanto controlla spine e cavi degli apparecchi che usi di più: stufette, forni portatili, ferri da stiro, asciugacapelli.</li>
</ul>
`,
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
  {
    id: 'cci-impianto-fotovoltaico',
    video: 'VQho0Rcf6Xs',
    tema: 'fotovoltaico',
    titolo: 'Come funziona il CCI di un impianto fotovoltaico da 1 MW',
    meta: 'Il Controllore Centrale di Impianto (CCI) spiegato da un lavoro reale: misura al punto di consegna, comando agli inverter, potenza attiva e reattiva, ponte radio tra due cabine e prove di messa in servizio.',
    intro: 'In questo video racconto un lavoro che ho eseguito su un impianto fotovoltaico esistente da 1 MW con connessione in media tensione: montaggio, cablaggio, configurazione e messa in servizio del Controllore Centrale di Impianto, chiamato CCI. Non ho progettato l’impianto: ho realizzato e verificato sul campo la parte necessaria per metterlo in funzione.',
    inBreve: [
      'Il CCI misura, confronta il valore reale con il comando richiesto, invia i riferimenti agli inverter e controlla il risultato.',
      'Il riferimento giusto è la misura al punto di consegna, non la somma teorica degli inverter.',
      'Energia e dati seguono percorsi diversi: qui i dati viaggiano su un ponte radio di circa 300 metri.',
      'Un indicatore di comunicazione verde non basta: va verificata l’intera catena misura, comando, riscontro.',
    ],
    capitoli: [
      ['0:00', 'Il lavoro eseguito'], ['0:37', 'Che cosa fa il CCI'], ['1:03', 'Percorso dell’energia'], ['1:32', 'Collegamento point-to-point su 300 metri'],
      ['2:07', 'Schema completo'], ['2:41', 'Misura al punto di consegna'], ['3:14', 'Esempio di regolazione'], ['3:45', 'Potenza attiva'],
      ['4:14', 'Potenza reattiva e cosφ'], ['4:46', 'Comunicazione con gli inverter'], ['5:50', 'Le antenne utilizzate'], ['6:22', 'Cabina del CCI e cabina con connessione'],
      ['6:56', 'Perdita di comunicazione'], ['7:24', 'Montaggio e cablaggio'], ['7:55', 'Configurazione'], ['8:25', 'Prove di messa in servizio'], ['8:55', 'Riepilogo'],
    ],
    corpo: `
<p class="nota">Questa pagina racconta un lavoro, non è una guida per intervenire: queste attività vengono svolte da personale qualificato, con la documentazione e le procedure dell’impianto. Le foto del video sono reali e sono state oscurate.</p>

<h2>Che cosa fa il CCI</h2>
<p>Il CCI è il punto che raccoglie le informazioni principali dell’impianto e coordina i dispositivi che devono reagire. Non produce energia e non sostituisce gli inverter. Lavora ad anello chiuso: <strong>misura, decisione, comando e nuova misura</strong>.</p>

<h2>Energia e dati, due percorsi diversi</h2>
<p>Il campo fotovoltaico produce in corrente continua, gli inverter la convertono in alternata; dal lato in bassa tensione l’energia passa al trasformatore della cabina e poi alla rete in media tensione.</p>
<p>I dati fanno un’altra strada. Solo una delle due cabine aveva la connessione di rete, e il CCI si trovava nell’altra, a circa 300 metri. Per portarla fino al CCI ho installato due antenne point-to-point: un ponte radio che trasporta i pacchetti della rete, senza comandare l’impianto.</p>

<h2>Perché serve la misura reale</h2>
<p>Il controllore deve sapere cosa passa davvero tra impianto e rete. La somma teorica delle potenze degli inverter non basta: ci possono essere autoconsumi, perdite e differenze tra un dispositivo e l’altro. Se la misura è errata, ritardata o associata al verso sbagliato, anche un comando corretto produce un risultato sbagliato.</p>

<h2>Un esempio con numeri dimostrativi</h2>
<p>Al punto di consegna si misurano 800 kW e il limite richiesto è 750 kW: il CCI rileva uno scostamento di 50 kW. Non toglie 50 kW a un singolo inverter: calcola un nuovo riferimento complessivo, lo distribuisce ai dispositivi disponibili secondo la logica configurata, poi rilegge la misura e corregge ancora se serve.</p>

<h2>Potenza attiva e reattiva</h2>
<p>La potenza attiva è l’energia utile prodotta nell’unità di tempo. Il riferimento può arrivare come limite, come valore impostato localmente o come comando dall’interfaccia prevista, e la risposta non è istantanea: contano i tempi di comunicazione, di reazione e la disponibilità reale del campo. Il controllore gestisce anche la potenza reattiva o il cos φ, secondo la modalità richiesta: sono grandezze diverse e non vanno confuse.</p>

<h2>Cosa ho verificato</h2>
<ul>
  <li>Prima di alimentare: continuità dei collegamenti previsti, identificazione dei cavi, alimentazioni ausiliarie e collegamenti di rete.</li>
  <li>Per ogni funzione: prima il dato in ingresso, poi il comando elaborato, infine il risultato reale. Così un problema di misura o di collegamento non viene attribuito al CCI.</li>
  <li>Nelle prove di messa in servizio, eseguite insieme a una società terza: riferimenti diversi applicati, risposte degli inverter confrontate con le misure al punto di consegna, stati, allarmi e comunicazioni.</li>
</ul>
<p>L’obiettivo non era vedere il sistema acceso, ma dimostrare che l’intera catena, dalla misura al comando e dal comando al riscontro, funzionasse in modo coerente. La messa in servizio si è conclusa positivamente.</p>`,
  },
];
