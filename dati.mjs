// Dati del sito Captain Volt. Per aggiungere un video: aggiungilo a `video` e rilancia `node build.mjs`.
// `data` = giorno di uscita su YouTube (AAAA-MM-GG). Prima di quella data la scheda mostra "In uscita".

export const social = {
  youtube: 'https://www.youtube.com/@CaptainVoltItalia',
  tiktok: 'https://www.tiktok.com/@captainvoltitalia',
};

export const avviso = 'Contenuto informativo. Gli interventi sugli impianti devono essere eseguiti da personale qualificato.';

export const temi = [
  {
    id: 'salvavita-quadro',
    titolo: 'Salvavita e quadro elettrico',
    breve: 'Differenziale, magnetotermico e contatore: cosa fanno e cosa fare quando scattano.',
    intro: 'Il quadro elettrico di casa spiegato senza aprire niente: come riconoscere le protezioni dalle scritte, cosa significa quando una scatta e quando è il momento di chiamare un elettricista.',
    icona: 'quadro',
  },
  {
    id: 'prese-spine-multiprese',
    titolo: 'Prese, spine e multiprese',
    breve: 'Prese calde, ciabatte, prolunghe e adattatori: gli errori più comuni in casa.',
    intro: 'Gli oggetti che usiamo tutti i giorni sono anche quelli dove nascono più problemi: contatti che scaldano, multiprese in cascata, prolunghe avvolte. Ecco come riconoscere i segnali e cosa evitare.',
    icona: 'presa',
  },
  {
    id: 'consumi-bolletta',
    titolo: 'Consumi e bolletta',
    breve: 'Watt, kWh e potenza del contatore spiegati con esempi semplici.',
    intro: 'Watt, kilowattora, potenza impegnata: le parole della bolletta spiegate con esempi pratici e numeri facili da verificare sulle etichette di casa.',
    icona: 'contatore',
  },
  {
    id: 'fotovoltaico',
    titolo: 'Fotovoltaico spiegato semplice',
    breve: 'Produzione, autoconsumo, accumulo e cosa chiedere prima di un preventivo.',
    intro: 'Il fotovoltaico senza paroloni: come si legge un preventivo, cosa vuol dire autoconsumo, quando serve una batteria e quali dati chiedere prima di firmare.',
    icona: 'sole',
  },
];

// tipo: 'lungo' | 'short'. cop: file in img/ oppure null (usa la miniatura di YouTube).
export const video = [
  { id: 'nTO5Z3GvHXY', tipo: 'lungo', tema: 'salvavita-quadro', data: '2026-12-14', cop: 'L003.webp', titolo: 'Il quadro elettrico di casa: differenziale, magnetotermico e contatore', descr: 'Cosa fanno le tre protezioni, come leggere le sigle e cosa fare quando qualcosa stacca.', guida: 'quadro-elettrico' },
  { id: 'K9XHdjrAbsk', tipo: 'short', tema: 'salvavita-quadro', data: '2026-12-08', cop: 'S001.webp', titolo: 'Il salvavita scatta? 4 controlli sicuri' },
  { id: 'cRAajPQ8bOE', tipo: 'short', tema: 'salvavita-quadro', data: '2026-12-12', cop: 'S004.webp', titolo: 'Il tasto TEST del salvavita' },
  { id: 'AfFUcSvUvuE', tipo: 'short', tema: 'salvavita-quadro', data: '2026-12-15', cop: 'S007.webp', titolo: 'Salta la corrente ma il quadro è tutto su? È il contatore' },
  { id: '2BQDErbTcpg', tipo: 'short', tema: 'salvavita-quadro', data: '2026-12-16', cop: 'S006.webp', titolo: 'Differenziale o magnetotermico? Riconoscili dalla scritta' },

  { id: '6bCCxIbVGOQ', tipo: 'lungo', tema: 'prese-spine-multiprese', data: '2026-12-10', cop: 'L001.webp', titolo: 'Presa calda: cause, controlli sicuri e quando chiamare un elettricista', descr: 'Sovraccarico, cattivo contatto, spine non compatibili: i segnali da non ignorare.', guida: 'presa-calda' },
  { id: 'jo4CGMJnCNE', tipo: 'short', tema: 'prese-spine-multiprese', data: '2026-12-17', cop: 'S008.webp', titolo: 'Multipresa su multipresa: perché evitarla' },
  { id: '9qeERVbfEW0', tipo: 'short', tema: 'prese-spine-multiprese', data: '2026-12-18', cop: 'S009.webp', titolo: 'Cercafase: cosa può dirti e cosa no' },
  { id: 'CEbz5LnHGR0', tipo: 'short', tema: 'prese-spine-multiprese', data: '2026-12-19', cop: 'S010.webp', titolo: 'Prolunga avvolta sul rullo: perché scalda' },
  { id: 'woZiwKBwBl0', tipo: 'short', tema: 'prese-spine-multiprese', data: '2026-12-25', cop: 'S014.webp', titolo: 'Caricabatterie che scalda: quando è normale e quando no' },
  { id: 'ZDd-L08waKA', tipo: 'short', tema: 'prese-spine-multiprese', data: '2026-12-26', cop: 'S015.webp', titolo: 'Spina Schuko nella presa italiana: errori da non fare' },

  { id: '-B0jJWmD-Lw', tipo: 'short', tema: 'consumi-bolletta', data: '2026-12-24', cop: 'S013.webp', titolo: 'Watt e kWh: la differenza in un minuto' },

  { id: 'Xf05-NUPl-U', tipo: 'lungo', tema: 'fotovoltaico', data: '2026-12-12', cop: 'L002.webp', titolo: 'Fotovoltaico nel 2026: quanto si risparmia e in quanti anni rientra la spesa', descr: 'Un esempio completo su un impianto domestico, dall’autoconsumo alla batteria.', guida: 'fotovoltaico' },
  { id: 'VQho0Rcf6Xs', tipo: 'lungo', tema: 'fotovoltaico', data: '2026-12-19', cop: 'L005.webp', titolo: 'Come funziona il CCI di un impianto fotovoltaico da 1 MW', descr: 'Un lavoro reale: misura, comando agli inverter, ponte radio e prove di messa in servizio.', guida: 'cci-impianto-fotovoltaico' },
];
