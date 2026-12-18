// Domande frequenti: articoli scritti per rispondere a ricerche comuni.
// Regole: risposta diretta in apertura; niente istruzioni per aprire quadri, prese o apparecchi;
// niente valori normativi inventati: i numeri sono esempi indicativi da verificare sulle etichette.
// correlati = id di guide/schede (guide/<id>.html); collegate = id di altri articoli.

export const articoli = [
  {
    id: 'perche-salta-la-corrente',
    tema: 'salvavita-quadro',
    titolo: 'Perché salta la corrente in casa? Le tre cause più comuni',
    meta: 'Salta la corrente in casa? Contatore, magnetotermico o differenziale (salvavita): come capire chi è intervenuto, cosa significa e cosa fare senza aprire nulla.',
    risposta: 'Quando salta la corrente è intervenuto uno di tre dispositivi: il contatore (hai superato la potenza del contratto), un magnetotermico (sovraccarico o cortocircuito su una linea) oppure il differenziale, il salvavita (c’è una dispersione verso terra). Capire quale è scattato ti dice già dove cercare.',
    corpo: `
<h2>1. Il contatore: troppa potenza insieme</h2>
<p>Se in casa è tutto spento ma nel quadro le levette sono tutte su, quasi sempre ha staccato il contatore. Succede quando accendi insieme apparecchi che, sommati, superano la potenza del contratto: forno, lavatrice che scalda l’acqua, phon, bollitore, stufetta.</p>
<p><strong>Cosa fare:</strong> spegni uno o due apparecchi potenti e riarma dal contatore. Se succede spesso, conviene distribuire meglio gli utilizzi nella giornata o valutare con il fornitore un aumento di potenza.</p>

<h2>2. Il magnetotermico: una linea in sovraccarico</h2>
<p>Se manca la corrente solo in una parte della casa e nel quadro trovi una levetta abbassata con una sigla tipo C10 o C16, è intervenuto un magnetotermico. Protegge i cavi di quella linea: interviene se passa troppa corrente a lungo (sovraccarico) o se c’è un cortocircuito.</p>
<p><strong>Cosa fare:</strong> scollega gli apparecchi di quella zona e riarma una volta. Se riscatta subito anche senza niente collegato, non insistere.</p>

<h2>3. Il differenziale (salvavita): una dispersione</h2>
<p>Il differenziale si riconosce dalla soglia in mA (per esempio 30 mA) e dal tasto T. Interviene quando una parte della corrente non torna per la strada prevista: può essere un elettrodomestico guasto, umidità in una presa esterna o un cavo danneggiato. Protegge le persone.</p>
<p><strong>Cosa fare:</strong> abbassa le linee, riarma il salvavita una sola volta e rialza una linea alla volta per trovare quella che lo fa scattare. Quella linea va lasciata spenta e fatta controllare.</p>

<h2>Quando chiamare un elettricista</h2>
<ul>
  <li>Una protezione scatta di nuovo subito dopo il riarmo.</li>
  <li>Senti odore di bruciato, vedi prese annerite o parti calde.</li>
  <li>Il problema si ripete senza un motivo evidente.</li>
</ul>
<p>Non bloccare mai una levetta in posizione e non escludere il salvavita: sono lì per proteggere te e l’impianto.</p>`,
    faq: [
      ['Come capisco se ha staccato il contatore o il quadro?', 'Se nel quadro tutte le levette sono alzate ma la casa è al buio, ha staccato il contatore. Se trovi una levetta abbassata, è intervenuta una protezione del quadro.'],
      ['Posso riarmare il salvavita più volte?', 'Riarmalo una sola volta. Se riscatta subito, c’è un problema da far controllare: insistere non lo risolve e può essere pericoloso.'],
      ['Perché salta la corrente quando accendo forno e lavatrice insieme?', 'Perché le loro potenze si sommano e superano quella del contratto. Il contatore lo rileva e stacca tutta la casa.'],
    ],
    correlati: ['quadro-elettrico', 'salvavita-scatta', 'contatore-stacca'],
    collegate: ['contatore-3-kw-cosa-accendere', 'salvavita-scatta-con-la-pioggia'],
  },
  {
    id: 'salvavita-scatta-con-la-pioggia',
    tema: 'salvavita-quadro',
    titolo: 'Il salvavita scatta quando piove: cosa significa',
    meta: 'Il salvavita (differenziale) scatta quando piove o c’è umidità? Di solito l’acqua arriva in una presa o una luce esterna. Come trovare la linea e cosa non fare.',
    risposta: 'Se il salvavita scatta quando piove, l’acqua o l’umidità stanno probabilmente arrivando a una parte dell’impianto esposta all’esterno: una presa in giardino o sul balcone, una lampada esterna, una scatola di derivazione non protetta. L’umidità crea una piccola dispersione e il differenziale fa il suo lavoro.',
    corpo: `
<h2>Perché succede</h2>
<p>Il differenziale confronta la corrente che va verso gli apparecchi con quella che torna. Quando l’acqua bagna contatti o morsetti, una parte della corrente trova un’altra strada verso terra: il differenziale la vede e stacca. È un segnale da non ignorare, non un capriccio del salvavita.</p>

<h2>Dove guardare (senza aprire niente)</h2>
<ul>
  <li>Prese esterne su balconi, terrazzi e giardini, soprattutto se lo sportellino non chiude bene.</li>
  <li>Lampade da esterno, faretti, luci del giardino e decorazioni luminose.</li>
  <li>Prolunghe e multiprese lasciate fuori o appoggiate a terra.</li>
  <li>Pompe, cancelli automatici e altri apparecchi installati all’aperto.</li>
</ul>

<h2>Come individuare la linea</h2>
<p>Con il salvavita scattato, abbassa le linee del quadro, riarma il salvavita una sola volta e rialza una linea alla volta. Quando riscatta hai trovato la linea interessata: lasciala spenta finché non è stata controllata. Se nel frattempo hai luci o prolunghe esterne collegate, staccale solo se puoi farlo senza toccare parti bagnate.</p>

<h2>Cosa non fare</h2>
<ul>
  <li>Non toccare prese, spine o lampade bagnate.</li>
  <li>Non coprire una presa esterna con sacchetti o nastro per “ripararla”.</li>
  <li>Non escludere il salvavita per avere la luce: è proprio il caso in cui ti protegge.</li>
</ul>
<p>La soluzione definitiva è far verificare da un elettricista i punti esterni: prese e apparecchi devono avere un grado di protezione adatto all’uso all’aperto (la sigla IP sull’etichetta).</p>`,
    faq: [
      ['È pericoloso se il salvavita scatta quando piove?', 'Il salvavita sta funzionando, ma segnala una dispersione reale. La linea interessata va lasciata spenta e fatta controllare.'],
      ['Posso staccare la linea esterna e usare il resto della casa?', 'Sì: se trovi la linea che fa scattare il salvavita, puoi lasciarla abbassata e usare le altre, in attesa del controllo.'],
      ['Cosa vuol dire IP44 su una presa da esterno?', 'È il grado di protezione contro corpi solidi e acqua. Per l’esterno servono prodotti con un grado IP adatto al punto in cui sono installati.'],
    ],
    correlati: ['salvavita-scatta', 'quadro-elettrico'],
    collegate: ['salvavita-scatta-da-solo', 'perche-salta-la-corrente'],
  },
  {
    id: 'salvavita-scatta-da-solo',
    tema: 'salvavita-quadro',
    titolo: 'Il salvavita scatta da solo, anche di notte: le cause possibili',
    meta: 'Il salvavita scatta da solo, senza nessuno che usa elettrodomestici, magari di notte? Frigorifero, scaldabagno, timer e apparecchi in standby: come trovare il colpevole.',
    risposta: 'Se il salvavita scatta “da solo”, in realtà c’è quasi sempre un apparecchio che si accende senza che te ne accorga: il compressore del frigorifero o del congelatore, lo scaldabagno elettrico, una pompa, un timer, un elettrodomestico in standby. Il metodo per trovarlo è escludere una linea o un apparecchio alla volta.',
    corpo: `
<h2>Gli apparecchi che lavorano quando non ci sei</h2>
<ul>
  <li><strong>Frigorifero e congelatore</strong>: il compressore parte a cicli, anche di notte.</li>
  <li><strong>Scaldabagno elettrico</strong>: si accende quando l’acqua si raffredda.</li>
  <li><strong>Lavastoviglie o lavatrice con partenza ritardata.</strong></li>
  <li><strong>Pompe, caldaie, condizionatori, deumidificatori</strong> con termostato o timer.</li>
  <li><strong>Prese e luci esterne</strong>, se di notte aumenta l’umidità.</li>
</ul>

<h2>Il metodo: una cosa alla volta</h2>
<ol class="passi">
  <li>Quando scatta, annota l’ora e cosa poteva essere acceso.</li>
  <li>Abbassa le linee del quadro, riarma il salvavita una volta e rialza una linea alla volta: se riscatta subito, hai trovato la linea.</li>
  <li>Se invece scatta solo ogni tanto, prova a tenere staccato un apparecchio sospetto per qualche giorno (per esempio un vecchio congelatore in garage) e osserva se il problema sparisce.</li>
</ol>

<h2>Quando non è un apparecchio</h2>
<p>Se scolleghi tutto e il salvavita continua a scattare, il problema può essere nell’impianto: un cavo danneggiato, una scatola con infiltrazioni d’acqua, un collegamento deteriorato. In quel caso serve un elettricista con gli strumenti per misurare l’isolamento delle linee.</p>`,
    faq: [
      ['Perché il salvavita scatta di notte?', 'Di notte lavorano apparecchi automatici come frigorifero, congelatore e scaldabagno, e l’umidità aumenta. Uno di questi può causare una piccola dispersione.'],
      ['Il frigorifero può far scattare il salvavita?', 'Sì: un compressore o una resistenza di sbrinamento guasti possono causare dispersioni. Si verifica tenendolo staccato per qualche tempo.'],
      ['Il salvavita può essere difettoso?', 'Può succedere, ma è più raro di un apparecchio o di una linea con un problema. La verifica va fatta da un elettricista.'],
    ],
    correlati: ['salvavita-scatta', 'tasto-test-salvavita'],
    collegate: ['salvavita-scatta-con-la-pioggia', 'perche-salta-la-corrente'],
  },
  {
    id: 'contatore-3-kw-cosa-accendere',
    tema: 'consumi-bolletta',
    titolo: 'Contatore da 3 kW: quali elettrodomestici puoi accendere insieme',
    meta: 'Con un contatore da 3 kW cosa si può accendere insieme? Le potenze tipiche di forno, lavatrice, phon, bollitore e induzione e come evitare che stacchi.',
    risposta: 'Con un contratto da 3 kW puoi usare insieme apparecchi la cui potenza, sommata, resta intorno ai 3000 watt. Due apparecchi che scaldano (per esempio forno e phon, o lavatrice in riscaldamento e bollitore) spesso bastano a superarla. La potenza esatta di ogni apparecchio è scritta sulla sua etichetta.',
    corpo: `
<h2>Le potenze tipiche in casa</h2>
<p>Questi valori sono <strong>esempi indicativi</strong>: il dato giusto è quello sull’etichetta del tuo apparecchio.</p>
<table class="tabella">
  <thead><tr><th>Apparecchio</th><th>Potenza indicativa</th></tr></thead>
  <tbody>
    <tr><td>Forno elettrico</td><td>2000–2500 W</td></tr>
    <tr><td>Lavatrice mentre scalda l’acqua</td><td>circa 2000 W</td></tr>
    <tr><td>Lavastoviglie mentre scalda</td><td>circa 2000 W</td></tr>
    <tr><td>Phon alla massima potenza</td><td>1500–2200 W</td></tr>
    <tr><td>Bollitore elettrico</td><td>circa 2000 W</td></tr>
    <tr><td>Stufetta elettrica</td><td>1000–2000 W</td></tr>
    <tr><td>Microonde</td><td>circa 1000 W</td></tr>
    <tr><td>Frigorifero (in funzione)</td><td>100–200 W</td></tr>
    <tr><td>Lampadina LED</td><td>5–15 W</td></tr>
  </tbody>
</table>

<h2>Un esempio</h2>
<p>Forno a 2000 W + phon a 2000 W = 4000 W: con 3 kW di contratto il contatore, dopo un po’, stacca. Forno a 2000 W + microonde a 1000 W = 3000 W: sei al limite. Frigorifero, luci e TV pesano poco, ma si aggiungono.</p>

<h2>Il piano a induzione</h2>
<p>Un piano a induzione può assorbire molta potenza quando usi più zone al massimo. Molti modelli permettono di <strong>limitare la potenza massima</strong> dalle impostazioni: controlla il manuale del tuo piano.</p>

<h2>Come evitare che il contatore stacchi</h2>
<ul>
  <li>Non far lavorare insieme gli apparecchi che scaldano: forno, lavatrice, lavastoviglie, phon, bollitore, stufetta.</li>
  <li>Usa le partenze ritardate di lavatrice e lavastoviglie per spostarle in orari tranquilli.</li>
  <li>Se succede spesso nonostante l’attenzione, valuta con il fornitore un aumento della potenza del contratto.</li>
</ul>
<p>Il contatore tollera un piccolo superamento per un tempo limitato, poi stacca: per questo a volte la corrente salta dopo qualche minuto e non subito.</p>`,
    faq: [
      ['Quanti watt posso usare con 3 kW?', 'Circa 3000 watt in totale nello stesso momento. Il contatore tollera un piccolo superamento solo per un tempo limitato.'],
      ['Perché il contatore stacca dopo qualche minuto e non subito?', 'Perché tollera un leggero superamento per un certo tempo prima di intervenire. Se il carico resta alto, stacca.'],
      ['Con 3 kW posso avere il piano a induzione?', 'Spesso sì, usando la funzione di limitazione della potenza del piano e facendo attenzione agli altri apparecchi accesi. Verifica sul manuale.'],
    ],
    correlati: ['contatore-stacca', 'watt-e-kwh'],
    collegate: ['calcolare-consumo-elettrodomestico', 'perche-salta-la-corrente'],
  },
  {
    id: 'calcolare-consumo-elettrodomestico',
    tema: 'consumi-bolletta',
    titolo: 'Come calcolare quanto consuma un elettrodomestico',
    meta: 'Quanto consuma un elettrodomestico? La formula watt × ore ÷ 1000 per trovare i kWh, esempi con phon, stufetta, TV e frigorifero e come stimare la spesa in bolletta.',
    risposta: 'Per sapere quanto consuma un apparecchio moltiplica la sua potenza in watt per le ore di utilizzo e dividi per mille: ottieni i kilowattora (kWh), cioè l’unità che paghi in bolletta. Per la spesa, moltiplica i kWh per il prezzo dell’energia indicato nella tua bolletta.',
    corpo: `
<h2>La formula</h2>
<p class="formula"><strong>kWh = watt × ore ÷ 1000</strong></p>
<ul>
  <li>Phon da 2000 W usato 15 minuti (0,25 ore): 2000 × 0,25 ÷ 1000 = <strong>0,5 kWh</strong>.</li>
  <li>Stufetta da 1500 W accesa 3 ore: 1500 × 3 ÷ 1000 = <strong>4,5 kWh</strong>.</li>
  <li>TV da 100 W accesa 4 ore: 100 × 4 ÷ 1000 = <strong>0,4 kWh</strong>.</li>
  <li>Lampadina LED da 10 W accesa 100 ore: <strong>1 kWh</strong>.</li>
</ul>

<h2>Dalla energia alla spesa</h2>
<p>Moltiplica i kWh per il prezzo al kWh della tua bolletta. Il prezzo cambia da contratto a contratto e nel tempo, per questo è meglio usare il tuo: lo trovi nel dettaglio della bolletta.</p>

<h2>Gli apparecchi che non lavorano sempre al massimo</h2>
<p>Frigorifero, congelatore, condizionatore e lavatrice non assorbono sempre la potenza di targa: si accendono e spengono a cicli. Per questi è più affidabile:</p>
<ul>
  <li>guardare l’<strong>etichetta energetica</strong>, che indica il consumo annuo o per ciclo in kWh;</li>
  <li>usare una <strong>presa con misuratore di consumo</strong>, da inserire tra la presa e la spina, per qualche giorno.</li>
</ul>

<h2>Lo standby</h2>
<p>Molti apparecchi consumano anche da “spenti”: TV, decoder, console, caricatori. Ogni consumo è piccolo, ma è acceso 24 ore su 24. Una multipresa con interruttore aiuta a spegnere tutto davvero.</p>`,
    faq: [
      ['Come si passa da watt a kWh?', 'Moltiplichi i watt per le ore di utilizzo e dividi per mille.'],
      ['Quanto consuma un frigorifero?', 'Dipende dal modello: il dato più affidabile è il consumo annuo in kWh indicato sull’etichetta energetica.'],
      ['Come misuro il consumo reale di un apparecchio?', 'Con una presa misuratrice di consumo, da inserire tra presa e spina, lasciata per qualche giorno.'],
    ],
    correlati: ['watt-e-kwh'],
    collegate: ['contatore-3-kw-cosa-accendere', 'leggere-etichetta-elettrodomestico'],
  },
  {
    id: 'leggere-etichetta-elettrodomestico',
    tema: 'consumi-bolletta',
    titolo: 'Come leggere l’etichetta di un elettrodomestico: W, V, A e simboli',
    meta: 'Cosa significano W, V, A e Hz sull’etichetta di un elettrodomestico o di una multipresa, come ricavare la potenza e come capire se una multipresa regge un apparecchio.',
    risposta: 'Sull’etichetta trovi la tensione (V, in Italia 230 V), la frequenza (Hz) e la potenza (W) oppure la corrente (A). Se c’è solo la corrente, la potenza si stima moltiplicando volt per ampere: 230 V × 10 A ≈ 2300 W. Su multiprese e prolunghe il valore da guardare è la corrente o la potenza massima.',
    corpo: `
<h2>Le sigle principali</h2>
<dl class="sigle">
  <dt>V (volt)</dt><dd>La tensione di alimentazione. Le prese di casa in Italia sono a 230 V.</dd>
  <dt>Hz (hertz)</dt><dd>La frequenza della rete: in Europa 50 Hz.</dd>
  <dt>W (watt)</dt><dd>La potenza assorbita. È il dato che serve per sommare gli apparecchi e per calcolare il consumo.</dd>
  <dt>A (ampere)</dt><dd>La corrente. Su multiprese, prolunghe e adattatori indica il massimo che reggono.</dd>
</dl>

<h2>Dagli ampere ai watt</h2>
<p>Se l’etichetta riporta solo gli ampere, puoi stimare la potenza con <strong>watt ≈ volt × ampere</strong>:</p>
<ul>
  <li>10 A × 230 V ≈ 2300 W</li>
  <li>16 A × 230 V ≈ 3680 W</li>
</ul>

<h2>Multiprese e prolunghe</h2>
<p>Una multipresa riporta la corrente massima (per esempio 10 A) o la potenza massima. Somma le potenze di tutto quello che colleghi: il totale deve restare sotto quel limite. Ricorda che il limite vale per tutta la multipresa, non per ogni singolo posto.</p>

<h2>I simboli di sicurezza</h2>
<p>Sull’etichetta trovi anche simboli come la marcatura CE, il simbolo del doppio isolamento (due quadrati uno dentro l’altro) o il grado di protezione IP per gli apparecchi da esterno o da bagno. Un’etichetta mancante, illeggibile o un prodotto senza marca a prezzo bassissimo sono un buon motivo per scegliere altro.</p>`,
    faq: [
      ['Quanti watt regge una multipresa da 10 A?', 'Circa 2300 W, cioè 10 A × 230 V. Il limite vale per la somma di tutto ciò che è collegato.'],
      ['Cosa vuol dire 16 A su una prolunga?', 'Che la prolunga regge fino a 16 ampere, circa 3680 W a 230 V, se usata come indicato dal produttore.'],
      ['Dove trovo la potenza di un elettrodomestico?', 'Sulla targhetta dati, di solito sul retro o sotto l’apparecchio, oppure nel manuale.'],
    ],
    correlati: ['multipresa-in-cascata', 'watt-e-kwh', 'prolunga-avvolta'],
    collegate: ['calcolare-consumo-elettrodomestico', 'scegliere-multipresa'],
  },
  {
    id: 'presa-annerita',
    tema: 'prese-spine-multiprese',
    titolo: 'Presa annerita o bruciacchiata: cosa significa e cosa fare',
    meta: 'Presa elettrica annerita, ingiallita o con segni di bruciato? Indica surriscaldamento da cattivo contatto o sovraccarico. Cosa fare subito in sicurezza e cosa non fare.',
    risposta: 'Una presa annerita o ingiallita è il segno che lì si è prodotto calore: di solito per un cattivo contatto tra spina e presa o per un carico troppo alto per troppo tempo. Va smessa di usare subito e fatta controllare: il calore può continuare a danneggiare la presa anche se “funziona ancora”.',
    corpo: `
<h2>Perché una presa si annerisce</h2>
<ul>
  <li><strong>Cattivo contatto</strong>: contatti della presa allentati o usurati, oppure una spina che non entra bene. La resistenza aumenta in un punto piccolo e lì si concentra il calore.</li>
  <li><strong>Carico elevato per molto tempo</strong>: stufette, forni, condizionatori portatili collegati alla stessa presa per ore.</li>
  <li><strong>Adattatori e multiprese</strong> che aggiungono contatti e peso sulla presa.</li>
</ul>

<h2>Cosa fare subito</h2>
<ol class="passi">
  <li>Spegni l’apparecchio collegato dal suo interruttore, se puoi farlo senza toccare la presa.</li>
  <li>Abbassa dal quadro la linea di quella presa, poi stacca la spina.</li>
  <li>Non usare più quella presa e falla controllare da un elettricista.</li>
</ol>

<h2>Cosa non fare</h2>
<ul>
  <li>Non toccare la presa o la spina se sono calde o deformate.</li>
  <li>Non aprire la presa per “stringere” qualcosa: con la placca smontata si lavora vicino a parti in tensione.</li>
  <li>Non coprire il danno con nastro o colla e non continuare a usarla “con attenzione”.</li>
</ul>

<h2>Anche la spina conta</h2>
<p>Se è annerita anche la spina, va sostituito l’apparecchio o il suo cavo da personale qualificato. Una spina danneggiata rovina anche una presa nuova.</p>`,
    faq: [
      ['Una presa annerita è pericolosa?', 'Sì: indica surriscaldamento. Va smessa di usare e fatta controllare.'],
      ['Posso continuare a usarla se funziona?', 'No. Il danno da calore peggiora i contatti e può aumentare ancora il riscaldamento.'],
      ['La presa annerita si può pulire?', 'No: l’annerimento è un danno dei materiali, non sporco. La presa va sostituita da un elettricista.'],
    ],
    correlati: ['presa-calda', 'multipresa-in-cascata'],
    collegate: ['odore-di-bruciato', 'scegliere-multipresa'],
  },
  {
    id: 'odore-di-bruciato',
    tema: 'prese-spine-multiprese',
    titolo: 'Odore di bruciato da una presa, una spina o dal quadro: cosa fare subito',
    meta: 'Senti odore di plastica bruciata in casa, da una presa, una multipresa o dal quadro elettrico? Cosa fare subito in sicurezza e quando chiamare elettricista o soccorsi.',
    risposta: 'L’odore di plastica bruciata vicino a prese, spine, multiprese o al quadro indica che qualcosa si sta surriscaldando. Spegni gli apparecchi coinvolti, togli tensione dal quadro se puoi farlo in sicurezza e fai controllare l’impianto. Se vedi fumo o fiamme, allontanati e chiama i soccorsi.',
    corpo: `
<h2>Prima la sicurezza</h2>
<ul>
  <li><strong>Fumo o fiamme</strong>: allontanati, porta fuori le persone e chiama i soccorsi (112). Non usare acqua su apparecchi elettrici.</li>
  <li><strong>Solo odore</strong>: cerca da dove arriva senza toccare parti calde, deformate o annerite.</li>
</ul>

<h2>Cosa fare se arriva da una presa o una multipresa</h2>
<ol class="passi">
  <li>Spegni gli apparecchi collegati dal loro interruttore.</li>
  <li>Abbassa dal quadro la linea interessata o, se non sai quale, l’interruttore generale.</li>
  <li>Quando è tutto senza tensione e freddo, stacca le spine.</li>
  <li>Non riattivare quella presa o quella multipresa finché non è stata controllata.</li>
</ol>

<h2>Se l’odore arriva dal quadro elettrico</h2>
<p>Non aprire il quadro e non toccare i dispositivi se sono caldi. Se puoi farlo in sicurezza, abbassa l’interruttore generale e chiama un elettricista. Nel frattempo non riarmare protezioni che scattano.</p>

<h2>Le cause più frequenti</h2>
<ul>
  <li>Cattivo contatto in una presa, una spina o un morsetto.</li>
  <li>Multiprese collegate in cascata o sovraccaricate.</li>
  <li>Prolunghe usate avvolte sul rullo con carichi alti.</li>
  <li>Caricabatterie o alimentatori guasti.</li>
</ul>`,
    faq: [
      ['Odore di bruciato ma niente fumo: è grave?', 'Va preso sul serio: indica surriscaldamento. Togli tensione alla zona interessata e fai controllare.'],
      ['Posso aprire il quadro per vedere?', 'No. Abbassa l’interruttore generale se puoi farlo in sicurezza e chiama un elettricista.'],
      ['Si può spegnere con l’acqua un principio di incendio elettrico?', 'No, l’acqua su parti in tensione è pericolosa. Allontanati e chiama i soccorsi.'],
    ],
    correlati: ['presa-calda', 'prolunga-avvolta', 'caricabatterie-caldo'],
    collegate: ['presa-annerita', 'impianto-elettrico-vecchio'],
  },
  {
    id: 'scegliere-multipresa',
    tema: 'prese-spine-multiprese',
    titolo: 'Come scegliere e usare una multipresa in sicurezza',
    meta: 'Come scegliere una multipresa sicura: corrente massima 10 A o 16 A, tipo di spina, interruttore ed etichetta. E gli errori da evitare nell’uso quotidiano.',
    risposta: 'Una multipresa sicura riporta chiaramente la corrente o la potenza massima, ha una spina adatta alle tue prese e agli apparecchi da collegare e viene da un produttore affidabile. Nell’uso, conta soprattutto non superare il carico massimo e non collegarla ad altre multiprese.',
    corpo: `
<h2>Cosa guardare quando la compri</h2>
<ul>
  <li><strong>Corrente massima</strong>: 10 A (circa 2300 W) o 16 A (circa 3680 W). La spina e la presa a muro devono essere adatte.</li>
  <li><strong>Tipo di spina e di posti</strong>: devono accogliere le spine dei tuoi apparecchi senza adattatori.</li>
  <li><strong>Interruttore</strong>: utile per spegnere davvero gli apparecchi in standby.</li>
  <li><strong>Etichetta completa e marca riconoscibile</strong>: diffida dei prodotti senza dati a prezzi bassissimi.</li>
</ul>

<h2>Gli errori da evitare</h2>
<ul>
  <li>Collegare una multipresa a un’altra multipresa: le correnti si sommano e il limite resta quello del punto più debole.</li>
  <li>Collegare insieme più apparecchi che scaldano (stufetta, bollitore, phon, forno).</li>
  <li>Usarla nascosta sotto tappeti, divani o tende, dove il calore non si disperde.</li>
  <li>Usarla all’esterno o in ambienti umidi se non è adatta.</li>
</ul>

<h2>Gli apparecchi da collegare al muro</h2>
<p>Stufette, forni, asciugacapelli, condizionatori portatili e in genere gli apparecchi che scaldano vanno collegati direttamente alla presa a muro. Se le prese non bastano, la soluzione è farne aggiungere di nuove da un elettricista.</p>`,
    faq: [
      ['Meglio una multipresa da 10 A o da 16 A?', 'Dipende da cosa colleghi e dalla presa a muro. Il carico totale deve restare sotto il valore indicato.'],
      ['Si può collegare una stufetta alla multipresa?', 'È meglio di no: gli apparecchi che scaldano vanno collegati direttamente alla presa a muro.'],
      ['Posso collegare due multiprese tra loro?', 'No, è da evitare: tutto passa dalla prima e il limite resta quello del punto più debole.'],
    ],
    correlati: ['multipresa-in-cascata', 'prolunga-avvolta', 'schuko-adattatori'],
    collegate: ['leggere-etichetta-elettrodomestico', 'presa-annerita'],
  },
  {
    id: 'luci-che-sfarfallano',
    tema: 'prese-spine-multiprese',
    titolo: 'Luci che sfarfallano o tremolano: le cause più comuni',
    meta: 'Lampadine LED che sfarfallano, tremolano o restano debolmente accese da spente? Le cause più comuni (dimmer, lampadine, contatti) e quando chiamare un elettricista.',
    risposta: 'Una luce che sfarfalla ha spesso una causa semplice: una lampadina LED di scarsa qualità o non compatibile con il dimmer, oppure una lampadina non ben avvitata. Se però sfarfallano più luci insieme, o lo sfarfallio arriva quando si accende un elettrodomestico, può esserci un contatto non buono nell’impianto e va fatto controllare.',
    corpo: `
<h2>Le cause semplici</h2>
<ul>
  <li><strong>Lampadina LED economica o difettosa</strong>: prova a sostituirla con una di qualità (con la luce spenta).</li>
  <li><strong>Dimmer non compatibile</strong>: non tutti i LED sono dimmerabili. Sulla confezione deve essere indicato.</li>
  <li><strong>Lampadina non ben avvitata</strong> nel portalampada.</li>
</ul>

<h2>LED debolmente accesi da spenti</h2>
<p>Un LED che resta acceso debolmente con l’interruttore spento è un caso noto: piccole correnti residue nella linea bastano ad accenderlo. Spesso dipende da interruttori con spia luminosa o dal tipo di collegamento. Non è di per sé pericoloso, ma è bene segnalarlo all’elettricista.</p>

<h2>Quando va fatto controllare</h2>
<ul>
  <li>Sfarfallano più luci in stanze diverse.</li>
  <li>Le luci si abbassano o tremolano quando parte un elettrodomestico.</li>
  <li>Senti ronzii o crepitii da interruttori, prese o dal quadro.</li>
  <li>Noti odore di bruciato o parti calde.</li>
</ul>
<p>In questi casi può esserci un contatto allentato da qualche parte nell’impianto: non è una cosa da cercare aprendo scatole e frutti, ma da far verificare.</p>`,
    faq: [
      ['Perché la lampadina LED sfarfalla?', 'Le cause più comuni sono una lampadina di scarsa qualità o non compatibile con il dimmer.'],
      ['Il LED resta acceso debolmente da spento: è normale?', 'Succede per piccole correnti residue nella linea. Non è di solito pericoloso, ma va segnalato all’elettricista.'],
      ['Quando lo sfarfallio è un problema dell’impianto?', 'Quando riguarda più luci o compare all’accensione di altri apparecchi: può indicare un contatto non buono.'],
    ],
    correlati: ['presa-calda', 'quadro-elettrico'],
    collegate: ['impianto-elettrico-vecchio', 'odore-di-bruciato'],
  },
  {
    id: 'impianto-elettrico-vecchio',
    tema: 'salvavita-quadro',
    titolo: 'Impianto elettrico vecchio: 8 segnali che è ora di farlo controllare',
    meta: 'Come capire se l’impianto elettrico di casa è vecchio o da rifare: prese senza terra, niente salvavita, prese calde, protezioni che scattano spesso. Gli 8 segnali da non ignorare.',
    risposta: 'Un impianto elettrico va fatto controllare quando mostra segnali come l’assenza di un salvavita nel quadro, prese senza contatto di terra, prese o spine che scaldano, protezioni che scattano spesso o multiprese usate ovunque perché le prese non bastano. Sono indizi che l’impianto non è più adeguato a come si usa la casa oggi.',
    corpo: `
<h2>Gli 8 segnali</h2>
<ol class="passi">
  <li><strong>Nel quadro non c’è un differenziale</strong> (salvavita): nessun dispositivo con soglia in mA e tasto T.</li>
  <li><strong>Prese a due soli fori</strong>, senza il contatto di terra.</li>
  <li><strong>Prese o spine che scaldano</strong>, ingiallite o annerite.</li>
  <li><strong>Protezioni che scattano spesso</strong> senza una causa chiara.</li>
  <li><strong>Multiprese e prolunghe ovunque</strong> perché le prese non bastano.</li>
  <li><strong>Luci che si abbassano</strong> quando parte un elettrodomestico.</li>
  <li><strong>Placche e frutti molto vecchi</strong>, rovinati o che non trattengono bene le spine.</li>
  <li><strong>Nessuna documentazione</strong> dell’impianto e nessuno sa quando è stato fatto.</li>
</ol>

<h2>Cosa fare</h2>
<p>Il primo passo è una verifica da parte di un elettricista, che con gli strumenti può controllare protezioni, isolamento e collegamento a terra e dirti cosa adeguare. Non serve sempre rifare tutto: a volte bastano interventi mirati sul quadro o su alcune linee.</p>

<h2>La documentazione</h2>
<p>Quando un impianto viene realizzato o modificato da un’impresa abilitata, questa rilascia la dichiarazione di conformità. Conservala insieme allo schema del quadro: è utile per ogni intervento successivo, per le assicurazioni e in caso di vendita o affitto.</p>

<h2>Nel frattempo</h2>
<ul>
  <li>Non sovraccaricare prese e multiprese.</li>
  <li>Collega gli apparecchi che scaldano direttamente alla presa a muro.</li>
  <li>Etichetta il quadro: sapere quale levetta comanda cosa ti aiuta in ogni emergenza.</li>
</ul>`,
    faq: [
      ['Come capisco se il mio impianto ha il salvavita?', 'Nel quadro cerca un dispositivo con il tasto T e una soglia in mA, per esempio 30 mA.'],
      ['Le prese a due fori sono pericolose?', 'Non hanno il collegamento a terra, che è una protezione importante per molti apparecchi. È un motivo per far controllare l’impianto.'],
      ['Bisogna sempre rifare tutto l’impianto?', 'Non sempre: un elettricista può indicarti se bastano interventi mirati su quadro e linee.'],
    ],
    correlati: ['quadro-elettrico', 'presa-calda', 'tasto-test-salvavita'],
    collegate: ['perche-salta-la-corrente', 'presa-annerita'],
  },
  {
    id: 'cos-e-il-cci',
    tema: 'fotovoltaico',
    titolo: 'Che cos’è il CCI (Controllore Centrale di Impianto) nel fotovoltaico',
    meta: 'Cos’è il CCI, il Controllore Centrale di Impianto degli impianti fotovoltaici connessi in media tensione: cosa misura, come comanda gli inverter e perché serve la misura reale.',
    risposta: 'Il CCI, Controllore Centrale di Impianto, è il dispositivo che in un impianto fotovoltaico raccoglie le misure principali e coordina gli inverter. Lavora ad anello chiuso: misura cosa passa al punto di consegna, confronta il valore con il riferimento richiesto, invia i comandi agli inverter e verifica il risultato. Non produce energia e non sostituisce gli inverter.',
    corpo: `
<h2>Cosa fa, in quattro passi</h2>
<ol class="passi">
  <li><strong>Misura</strong> la potenza al punto di consegna, cioè quello che passa davvero tra impianto e rete.</li>
  <li><strong>Confronta</strong> il valore misurato con il riferimento richiesto: un limite, un valore impostato o un comando dall’interfaccia prevista.</li>
  <li><strong>Comanda</strong> gli inverter con nuovi riferimenti complessivi, distribuiti secondo la logica configurata.</li>
  <li><strong>Verifica</strong> il risultato con una nuova misura e corregge se serve.</li>
</ol>

<h2>Perché non basta sommare gli inverter</h2>
<p>La somma teorica delle potenze degli inverter non coincide con quello che passa al punto di consegna: ci sono autoconsumi, perdite e differenze tra un dispositivo e l’altro. Per questo il riferimento utile è la misura effettiva.</p>

<h2>Potenza attiva e reattiva</h2>
<p>Il CCI regola la potenza attiva (l’energia utile prodotta nell’unità di tempo) e gestisce anche la potenza reattiva o il cos φ, secondo la modalità richiesta. Sono grandezze diverse e non vanno confuse.</p>

<h2>Energia e dati viaggiano separati</h2>
<p>L’energia va dai pannelli agli inverter, al trasformatore e alla rete. I dati seguono un percorso diverso: cavi di rete, switch e, se le cabine sono lontane, anche un ponte radio. Una comunicazione “verde” non basta: va verificato che comando e misura siano coerenti.</p>
<p>Nella guida trovi il racconto di una messa in servizio reale su un impianto da 1 MW.</p>`,
    faq: [
      ['Cosa vuol dire CCI nel fotovoltaico?', 'Controllore Centrale di Impianto: il dispositivo che misura, confronta e comanda gli inverter per regolare l’impianto.'],
      ['Il CCI sostituisce gli inverter?', 'No. Non produce energia: coordina gli inverter inviando loro i riferimenti.'],
      ['Perché il CCI usa la misura al punto di consegna?', 'Perché è quello che passa davvero tra impianto e rete, al netto di autoconsumi e perdite.'],
    ],
    correlati: ['cci-impianto-fotovoltaico', 'fotovoltaico'],
    collegate: ['kw-e-kwh-fotovoltaico'],
  },
  {
    id: 'kw-e-kwh-fotovoltaico',
    tema: 'fotovoltaico',
    titolo: 'Fotovoltaico: differenza tra kW e kWh in un preventivo',
    meta: 'In un preventivo fotovoltaico, kW (o kWp) è la potenza dei pannelli, kWh è l’energia prodotta in un anno. Perché conta di più la produzione stimata e cosa chiedere.',
    risposta: 'In un preventivo fotovoltaico il kW (spesso scritto kWp, kilowatt di picco) è la potenza massima dei pannelli in condizioni standard; il kWh è l’energia che l’impianto produce in un periodo, di solito in un anno. Per valutare il risparmio conta soprattutto la produzione annua stimata in kWh e quanta ne riesci ad autoconsumare.',
    corpo: `
<h2>kW: la potenza dell’impianto</h2>
<p>È come la cilindrata: dice quanto l’impianto può produrre al massimo, con il sole migliore. Due impianti da 4,5 kW possono produrre quantità di energia molto diverse in base a orientamento, inclinazione, ombre e zona.</p>

<h2>kWh: l’energia prodotta</h2>
<p>È il dato che si confronta con la bolletta, dove i consumi sono in kWh. Chiedi sempre la <strong>produzione annua stimata in kWh</strong> e come è stata calcolata (orientamento, ombre, perdite).</p>

<h2>Perché conta l’autoconsumo</h2>
<p>L’energia che usi mentre i pannelli producono è quella che fa risparmiare di più. Quella che non usi viene immessa in rete e valorizzata, di solito meno di quanto paghi l’energia prelevata. Per questo il preventivo dovrebbe considerare i tuoi consumi reali e in che ore li fai.</p>

<h2>Le domande da fare</h2>
<ul>
  <li>Quanti kWh produrrà in un anno, con il mio tetto e la mia zona?</li>
  <li>Quanta di questa energia stimate che autoconsumerò?</li>
  <li>Marca, modello e garanzie di pannelli e inverter?</li>
  <li>Cosa è incluso: pratiche, connessione, manutenzione?</li>
</ul>`,
    faq: [
      ['Cosa vuol dire kWp?', 'Kilowatt di picco: la potenza massima dei pannelli in condizioni standard di prova.'],
      ['Conta di più la potenza o la produzione?', 'Per il risparmio conta la produzione annua in kWh e quanta ne autoconsumi.'],
      ['Come si confronta il fotovoltaico con la bolletta?', 'Confrontando i kWh prodotti e autoconsumati con i kWh che consumi, che trovi in bolletta.'],
    ],
    correlati: ['fotovoltaico', 'watt-e-kwh'],
    collegate: ['cos-e-il-cci', 'calcolare-consumo-elettrodomestico'],
  },
];
