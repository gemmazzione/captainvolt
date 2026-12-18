// Schede rapide: una per ogni short. Testo ricavato dal copione dello short.
// Stesse regole delle guide: niente istruzioni per aprire quadri, prese o apparecchi; niente valori non presenti nei copioni.

export const schede = [
  {
    id: 'salvavita-scatta',
    video: 'K9XHdjrAbsk',
    tema: 'salvavita-quadro',
    titolo: 'Il salvavita scatta: 4 controlli che puoi fare senza smontare nulla',
    meta: 'Il salvavita (differenziale) scatta e non sai perché? Quattro controlli sicuri per capire su quale linea cercare il problema, e quando fermarsi e chiamare un elettricista.',
    intro: 'Se il salvavita scatta, non continuare a riarmarlo senza capire la causa. Ecco quattro controlli che puoi fare dal quadro, senza aprire niente.',
    inBreve: [
      'Riarma il salvavita una sola volta: se non resta su, fermati.',
      'Rialzando una linea alla volta trovi il circuito da far controllare.',
      'Non escludere mai il salvavita e non bloccarlo in posizione.',
    ],
    corpo: `
<h2>I quattro controlli</h2>
<ol class="passi">
  <li><strong>Guarda cosa stavi usando.</strong> Un forno, una lavatrice o un utensile appena acceso quando è mancata la corrente possono indicarti da dove iniziare.</li>
  <li><strong>Spegni e scollega gli apparecchi</strong> usati poco prima del distacco. Non toccare spine o prese se sono calde, annerite o bagnate.</li>
  <li><strong>Dal quadro, abbassa gli interruttori delle singole linee</strong>, poi riarma il salvavita una sola volta. Se non rimane inserito, fermati e chiama un elettricista.</li>
  <li><strong>Se il salvavita resta inserito, rialza una linea alla volta.</strong> Quando scatta di nuovo hai individuato il circuito su cui potrebbe esserci il problema: lascialo disattivato e fallo controllare.</li>
</ol>

<h2>Cosa non fare</h2>
<ul>
  <li>Non aprire prese, elettrodomestici o il quadro elettrico.</li>
  <li>Non escludere mai il salvavita e non bloccarlo in posizione.</li>
</ul>

<h2>Se vedi segni di surriscaldamento</h2>
<p>Se senti odore di bruciato, vedi fumo, scintille o parti annerite, togli alimentazione solo se puoi farlo in sicurezza e chiedi assistenza.</p>`,
  },
  {
    id: 'tasto-test-salvavita',
    video: 'cRAajPQ8bOE',
    tema: 'salvavita-quadro',
    titolo: 'Il tasto TEST del salvavita: come provarlo',
    meta: 'A cosa serve il tasto T (TEST) sul salvavita, come fare la prova in sicurezza e cosa fare se l’interruttore non scatta.',
    intro: 'Sul salvavita c’è un pulsante con la lettera T o la scritta TEST. Serve a verificare che il dispositivo intervenga davvero: se non funziona, è meglio scoprirlo con una prova che durante un guasto.',
    inBreve: [
      'Premendo T il salvavita deve scattare subito.',
      'Avvisa chi è in casa: la prova toglie la corrente.',
      'Se non scatta, il test non è superato: chiama un elettricista.',
    ],
    corpo: `
<h2>Come fare la prova</h2>
<ol class="passi">
  <li><strong>Avvisa chi è in casa</strong>: durante la prova la corrente verrà interrotta. Spegni o salva il lavoro su computer e dispositivi sensibili.</li>
  <li><strong>Con il salvavita inserito e l’impianto alimentato</strong>, premi il pulsante indicato con T oppure TEST.</li>
  <li><strong>L’interruttore deve scattare immediatamente</strong> e togliere corrente.</li>
  <li><strong>Per ripristinarlo</strong>, porta la leva completamente verso il basso e poi rialzala.</li>
</ol>
<p>Ogni quanto ripetere la prova lo indica il produttore del dispositivo.</p>

<h2>Se non scatta</h2>
<p>Il test non è superato. Non provare a smontarlo e non ignorare il problema: fai controllare il differenziale da un elettricista.</p>`,
  },
  {
    id: 'contatore-stacca',
    video: 'AfFUcSvUvuE',
    tema: 'salvavita-quadro',
    titolo: 'Salta la corrente ma il quadro è tutto su? È il contatore',
    meta: 'Casa al buio ma nel quadro elettrico nessuna levetta è abbassata: probabilmente è intervenuto il contatore per superamento della potenza. Cosa fare.',
    intro: 'Salta la corrente in tutta la casa, vai al quadro e le levette sono tutte su. Molto probabilmente non è scattato il salvavita: è intervenuto il contatore.',
    inBreve: [
      'Il contatore stacca se chiedi più potenza di quella del contratto.',
      'Spegni qualche apparecchio, poi riattivalo come indica il distributore.',
      'Se trovi una levetta giù nel quadro, è una protezione di casa.',
    ],
    corpo: `
<h2>Perché succede</h2>
<p>Il contatore misura l’energia, ma controlla anche la potenza. Nelle case italiane il contratto più diffuso è da 3 kW: forno, lavatrice e phon accesi insieme possono superarlo. Il contatore tollera un piccolo superamento per un certo tempo, poi stacca tutto. Per questo in casa è tutto spento, ma il quadro sembra in ordine.</p>

<h2>Cosa fare</h2>
<ul>
  <li>Spegni qualche apparecchio.</li>
  <li>Riattiva il contatore come indicato dal distributore, di solito con un pulsante o una levetta sul contatore stesso.</li>
  <li>Se succede spesso, valuta il contratto o le abitudini: troppe cose potenti accese insieme.</li>
</ul>

<h2>Se invece una levetta è abbassata</h2>
<p>È intervenuta una protezione dell’impianto di casa. Puoi riarmarla una volta. Se scatta di nuovo, non insistere e chiama un elettricista.</p>`,
  },
  {
    id: 'differenziale-o-magnetotermico',
    video: '2BQDErbTcpg',
    tema: 'salvavita-quadro',
    titolo: 'Differenziale o magnetotermico? Riconoscili dalla scritta',
    meta: 'Come distinguere differenziale, magnetotermico e magnetotermico differenziale leggendo le scritte sul fronte: C16, 4500, 30 mA e tasto T.',
    intro: 'Davanti al quadro elettrico non serve aprire niente per capire che protezioni hai: basta leggere cosa c’è scritto sopra.',
    inBreve: [
      'Lettera e numero (C16, C10): magnetotermico.',
      'Soglia in mA con il simbolo Δ e tasto T: differenziale.',
      'Tutte e due le cose: magnetotermico differenziale.',
    ],
    corpo: `
<h2>Il magnetotermico</h2>
<p>Ha una lettera e un numero, per esempio <strong>C16</strong> o <strong>C10</strong>. Il numero sono gli ampere che la linea può portare con continuità, la lettera è la curva di intervento. Spesso trovi anche un numero dentro un rettangolo, come 4500 o 6000: è la corrente di cortocircuito che il dispositivo è in grado di interrompere. Protegge i cavi da sovraccarichi e cortocircuiti.</p>

<h2>Il differenziale</h2>
<p>Ha una soglia con il simbolo Δ, per esempio <strong>30 mA</strong>, e un tasto con la lettera <strong>T</strong>: è il tasto di prova, da premere periodicamente come indica il produttore. Protegge le persone dalle dispersioni.</p>

<h2>Il magnetotermico differenziale</h2>
<p>Se un dispositivo ha entrambe le cose, sigla con lettera e numero, soglia in milliampere e tasto T, è un magnetotermico differenziale: fa tutti e due i lavori.</p>

<h2>Una regola</h2>
<p>I valori non si cambiano a caso: li sceglie chi ha progettato l’impianto.</p>`,
  },
  {
    id: 'multipresa-in-cascata',
    video: 'jo4CGMJnCNE',
    tema: 'prese-spine-multiprese',
    titolo: 'Multipresa attaccata a un’altra multipresa: perché evitarla',
    meta: 'Perché non collegare una multipresa a un’altra: le correnti si sommano, il limite è quello del punto più debole. Come leggere l’etichetta e cosa collegare al muro.',
    intro: 'Multipresa attaccata a un’altra multipresa: è un’abitudine molto diffusa, ma è meglio evitarla. Ecco perché.',
    inBreve: [
      'Tutto quello che colleghi alla seconda passa anche dalla prima.',
      'Una multipresa con spina piccola regge in genere 10 A, circa 2300 W.',
      'Gli apparecchi potenti vanno direttamente alla presa a muro.',
    ],
    corpo: `
<h2>Le correnti si sommano</h2>
<p>Tutto quello che colleghi alla seconda multipresa passa anche dalla prima: dalla sua spina, dal suo cavo e dalla presa a muro. Le correnti si sommano, ma il limite resta quello del punto più debole.</p>

<h2>Leggi l’etichetta</h2>
<p>Una multipresa con spina piccola regge in genere 10 ampere, cioè circa 2300 watt. Una stufetta da 2000 W e un bollitore da 2000 W, insieme, fanno 4000 W: quasi il doppio.</p>

<h2>Ogni contatto in più conta</h2>
<p>Ogni spina e ogni adattatore aggiungono un contatto. Un contatto allentato o usurato si scalda anche quando il carico sembra normale.</p>

<h2>Come fare invece</h2>
<ul>
  <li>Una sola multipresa per ogni presa a muro, con abbastanza posti per tutto.</li>
  <li>Stufette, forni, asciugacapelli e condizionatori portatili vanno collegati direttamente alla presa a muro.</li>
  <li>Se una spina o una multipresa è calda, annerita o deformata: spegni gli apparecchi, non toccare le parti danneggiate e fai controllare da un elettricista. Se le prese non bastano, può aggiungerne di nuove.</li>
</ul>`,
  },
  {
    id: 'cercafase',
    video: '9qeERVbfEW0',
    tema: 'prese-spine-multiprese',
    titolo: 'Il cercafase: cosa può dirti e cosa no',
    meta: 'Il cercafase dà solo un’indicazione: spento non significa senza tensione. Perché non va mai usato come unica verifica.',
    intro: 'Il cercafase è uno degli attrezzi più diffusi in casa. Ma cosa ti dice davvero? Meno di quanto si pensi.',
    inBreve: [
      'Lampadina accesa: indicazione rapida, non una misura.',
      'Spento non significa senza tensione.',
      'Non va mai usato come unica verifica prima di toccare un conduttore.',
    ],
    corpo: `
<h2>Quando si accende</h2>
<p>Se la lampadina si accende, quel punto è probabilmente collegato alla fase. È un’indicazione rapida, non una misura. E può anche accendersi quando non dovrebbe: un cavo vicino a un altro sotto tensione può dare una lettura falsa.</p>

<h2>Quando non si accende</h2>
<p>La luce può non vedersi in un ambiente molto illuminato, se non tocchi bene il contatto in cima, se indossi scarpe molto isolanti o se il cercafase è difettoso. <strong>Spento non significa senza tensione.</strong></p>

<h2>Come lavora un elettricista</h2>
<p>Usa un rilevatore di tensione bipolare, lo prova su una sorgente nota prima e dopo la misura, e lavora con la linea disalimentata.</p>

<h2>Cura dell’attrezzo</h2>
<p>Non usarlo come un cacciavite qualunque: punta e isolamento sono delicati. Se è crepato o rovinato, va sostituito.</p>`,
  },
  {
    id: 'prolunga-avvolta',
    video: 'CEbz5LnHGR0',
    tema: 'prese-spine-multiprese',
    titolo: 'Prolunga avvolta sul rullo: perché scalda',
    meta: 'Perché una prolunga lasciata avvolta sul rullo si scalda con carichi potenti, cosa significano le due potenze sull’etichetta e come usarla.',
    intro: 'Usi la prolunga sul rullo lasciando il cavo tutto avvolto? Con un carico potente può scaldare parecchio, e da fuori non si vede.',
    inBreve: [
      'Sul rullo il calore dei giri resta intrappolato.',
      'Molti rulli riportano due potenze: avvolto e svolto.',
      'Con carichi potenti svolgi tutto il cavo, anche se ti serve un metro.',
    ],
    corpo: `
<h2>Perché si scalda</h2>
<p>Ogni cavo, quando passa corrente, si scalda un po’. Se è steso, quel calore si disperde nell’aria. Sul rullo invece i giri sono stretti uno sull’altro: il calore di ogni giro passa a quello vicino e resta intrappolato. Più corrente passa, più la temperatura sale, e i giri più interni sono i più caldi.</p>

<h2>Le due potenze sull’etichetta</h2>
<p>Sull’etichetta di molti rulli trovi due potenze: una con il cavo avvolto, molto più bassa, e una con il cavo tutto svolto.</p>

<h2>Come usarla</h2>
<ul>
  <li>Con una stufetta o un apparecchio che consuma tanto, svolgi tutto il cavo, anche se ti serve solo un metro.</li>
  <li>Non coprire il rullo.</li>
  <li>Meglio ancora: gli apparecchi potenti vanno collegati direttamente a una presa a muro.</li>
  <li>Se il cavo è deformato, appiccicoso o senti odore di bruciato, scollega l’apparecchio e non usare più quella prolunga.</li>
</ul>`,
  },
  {
    id: 'watt-e-kwh',
    video: '-B0jJWmD-Lw',
    tema: 'consumi-bolletta',
    titolo: 'Watt e kWh: la differenza in un minuto',
    meta: 'Watt o chilowattora? I watt sono la potenza, i kWh l’energia consumata nel tempo. L’esempio del phon da 2000 W e della lampadina LED da 10 W.',
    intro: 'Il phon dice 2000 watt, la bolletta parla di chilowattora. Sono due cose diverse: ecco come distinguerle.',
    inBreve: [
      'I watt (W) sono la potenza: quanta energia usa un apparecchio in ogni momento.',
      'I chilowattora (kWh) sono l’energia consumata nel tempo: watt × ore ÷ 1000.',
      'In bolletta paghi i kWh, non i watt.',
    ],
    corpo: `
<h2>Watt: la potenza</h2>
<p>I watt dicono quanta energia usa un apparecchio in ogni momento. Un phon può assorbire 2000 W alla potenza massima, una lampadina LED 10 W.</p>

<h2>Chilowattora: l’energia nel tempo</h2>
<p>Per passare ai chilowattora si moltiplicano i watt per le ore di funzionamento e si divide per mille.</p>
<ul>
  <li>Phon da 2000 W acceso mezz’ora al massimo: 2000 × 0,5 ÷ 1000 = <strong>1 kWh</strong>.</li>
  <li>Lampadina da 10 W: per arrivare allo stesso kWh deve restare accesa <strong>100 ore</strong>.</li>
</ul>

<h2>In bolletta</h2>
<p>La bolletta conta i kWh consumati, non i watt. La potenza la trovi sull’etichetta dell’apparecchio: con le ore di utilizzo puoi stimare quanta energia consuma.</p>`,
  },
  {
    id: 'caricabatterie-caldo',
    video: 'woZiwKBwBl0',
    tema: 'prese-spine-multiprese',
    titolo: 'Caricabatterie che scalda: quando è normale e quando no',
    meta: 'Il caricabatterie del telefono si scalda? Tiepido è normale. I segnali per cui va sostituito: troppo caldo, odore di bruciato, plastica deformata, caldo a vuoto, cavo rovinato.',
    intro: 'Durante la ricarica una parte dell’energia diventa calore: un caricatore tiepido, soprattutto con la ricarica rapida, è normale. Ma ci sono segnali che dicono che va sostituito.',
    inBreve: [
      'Tiepido è normale, anche di più con la ricarica rapida.',
      'Troppo caldo da tenere in mano, odore di bruciato, plastica deformata o caldo a vuoto: va sostituito.',
      'Un cavo schiacciato o spellato non si ripara con il nastro adesivo.',
    ],
    corpo: `
<h2>Quando non è normale</h2>
<ul>
  <li>È così caldo da non riuscire a tenerlo in mano.</li>
  <li>Senti odore di plastica bruciata.</li>
  <li>La plastica è deformata o annerita.</li>
  <li>Si scalda anche senza niente collegato.</li>
</ul>

<h2>Guarda anche il cavo</h2>
<p>Controlla il cavo vicino alla spina e al connettore. Se è schiacciato, spellato o si vedono i fili, non usarlo: il nastro adesivo non lo ripara.</p>

<h2>Cosa fare</h2>
<p>Stacca il caricatore dalla presa, se puoi farlo senza toccare parti danneggiate, e sostituiscilo. Non aprirlo per ripararlo.</p>

<h2>Per prevenire</h2>
<ul>
  <li>Lascialo all’aria, non sotto il cuscino o le coperte.</li>
  <li>Usa caricatori adatti al tuo dispositivo, comprati da venditori affidabili: diffida di quelli senza marca a prezzi bassissimi.</li>
  <li>Se a scaldarsi è la presa a muro, il problema può essere lì: leggi la guida sulla <a href="presa-calda.html">presa calda</a>.</li>
</ul>`,
  },
  {
    id: 'schuko-adattatori',
    video: 'ZDd-L08waKA',
    tema: 'prese-spine-multiprese',
    titolo: 'Spina Schuko nella presa italiana: errori da non fare',
    meta: 'Spina tedesca (Schuko) nella presa italiana: perché non va forzata, quando un adattatore va bene e quale presa chiedere per lavatrice, forno o stufetta.',
    intro: 'Spina tedesca nella presa italiana: forzarla è uno degli errori da non fare. Ecco perché, e quando un adattatore va bene.',
    inBreve: [
      'Forzata o infilata a metà, la Schuko fa un contatto precario e la terra non è collegata.',
      'Un adattatore va bene solo se è di qualità, collega la terra e rispetti la corrente massima scritta sopra.',
      'Mai adattatori uno sull’altro.',
    ],
    corpo: `
<h2>Perché non entra</h2>
<p>La spina Schuko ha due spinotti tondi e la terra sui lati. Nella presa italiana a tre fori allineati non entra bene: forzata o infilata a metà, il contatto è precario e la terra non è collegata.</p>

<h2>L’adattatore, solo così</h2>
<ul>
  <li>Di qualità.</li>
  <li>Collega anche la terra.</li>
  <li>Rispetta la corrente massima scritta sull’adattatore.</li>
  <li>Mai adattatori uno sull’altro.</li>
</ul>

<h2>La soluzione</h2>
<p>Per lavatrice, forno o stufetta è meglio una presa che accetti la Schuko, installata da un elettricista.</p>`,
  },
];
