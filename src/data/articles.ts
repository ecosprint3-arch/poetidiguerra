export interface ArticleData {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  author: string;
  date: string;
  image: string;
  content: {
    title: string;
    text: string;
  }[];
}

export const articles: ArticleData[] = [
  {
    slug: "wilfred-owen",
    title: "La “Vecchia Menzogna” Smascherata: Come Wilfred Owen Ha Raccontato la Vera Faccia della Guerra",
    subtitle: "Lontano dagli ideali eroici e dalla propaganda di Stato, il poeta inglese ci ha lasciato una delle testimonianze più crude e pietose del primo conflitto mondiale.",
    category: "Letteratura",
    author: "Redazione Storia",
    date: "4 Novembre 1918",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFGNdKlCzAt1zy2I6RuYPOXEG0x-ii-viI2Q&s",
    content: [
      {
        title: "Il poeta come testimone del terrore",
        text: "Dimenticate gli eroi senza macchia e le gloriose cariche patriottiche. Per Wilfred Owen, la guerra è fatta di puro e semplice terrore. Come lui stesso ha dichiarato: “Il mio tema è la Guerra, e la pietà della Guerra”. La sua poesia non cerca di glorificare il sacrificio, ma di documentare l'agonia di una generazione mandata al macello."
      },
      {
        title: "Antieroismo e un realismo che fa male",
        text: "Leggere i versi di Owen significa assistere al crollo sistematico dei miti bellici. Attraverso opere come Dulce et Decorum Est, l'autore lancia una durissima denuncia contro la propaganda ufficiale. Non c'è dolcezza nel morire per la patria quando la morte arriva sotto forma di gas soffocante o fango putrido."
      },
      {
        title: "Il testo: Dulce et Decorum Est",
        text: "“Piegati in due, come vecchi mendicanti sotto sacchi, con le ginocchia che si toccavano, tossendo come streghe, imprecavamo nel fango... Qualcuno gridò: 'Gas! Gas! Presto, ragazzi!' – Un annaspare frenetico, calzando i goffi elmetti appena in tempo... Se in qualche soffocante sogno anche tu potessi metterti al passo dietro il furgone in cui lo gettammo... Amico mio, non racconteresti con tale alto fervore ai fanciulli ardenti di qualche disperata gloria, la Vecchia Menzogna: Dulce et decorum est pro patria mori.”"
      }
    ]
  },
  {
    slug: "siegfried-sassoon",
    title: "Siegfried Sassoon: Il mentore di Owen e la protesta contro la guerra",
    subtitle: "Il capitano che sfidò l'establishment militare con una dichiarazione di sfida che cambiò la percezione del conflitto.",
    category: "Storia",
    author: "Marco Rossi",
    date: "12 Ottobre 1918",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrkdlFUsM7GtEv9yri-QOMyHn0oydnH4kUvw&s",
    content: [
      {
        title: "La dichiarazione di un soldato",
        text: "Nel 1917, Siegfried Sassoon scrisse la sua celebre 'Dichiarazione di un soldato', un atto di sfida aperta contro il proseguimento della guerra. Già decorato con la Croce Militare per il valore, Sassoon non poteva essere accusato di codardia, il che rendeva la sua protesta ancora più potente e pericolosa per le autorità."
      },
      {
        title: "L'incontro a Craiglockhart",
        text: "Fu nell'ospedale militare di Craiglockhart che Sassoon incontrò il giovane Wilfred Owen. Riconoscendo immediatamente il talento del ragazzo, Sassoon lo incoraggiò a scrivere poesie che riflettessero la realtà brutale del fronte, influenzando profondamente lo stile e la missione poetica di Owen."
      }
    ]
  },
  {
    slug: "poesia-trincee",
    title: "La poesia delle trincee: un'antologia del dolore",
    subtitle: "Come una generazione di giovani intellettuali ha usato il verso per sopravvivere all'orrore quotidiano.",
    category: "Letteratura",
    author: "Elena Bianchi",
    date: "20 Novembre 1918",
    image: "https://media4.manhattan-institute.org/sites/cj/files/20160926-ms.jpg",
    content: [
      {
        title: "Scrivere sotto il fuoco",
        text: "La poesia di guerra non era solo un esercizio letterario, ma una necessità psicologica. Tra il fango e i ratti, i soldati-poeti cercavano parole per dare un senso all'insensato. Autori come Isaac Rosenberg e Robert Graves hanno creato un nuovo linguaggio poetico, lontano dalle rime eleganti dell'Ottocento."
      },
      {
        title: "L'eredità dei War Poets",
        text: "Questi versi hanno cambiato per sempre il modo in cui l'umanità percepisce il conflitto armato. Prima di loro, la guerra era spesso vista come un'avventura nobile; dopo di loro, è diventata sinonimo di tragedia collettiva e spreco di vite umane."
      }
    ]
  },
  {
    slug: "trauma-ritorno",
    title: "Il trauma del ritorno: la sindrome da shock da combattimento",
    subtitle: "Le ferite invisibili che hanno segnato migliaia di veterani molto tempo dopo il cessate il fuoco.",
    category: "Scienza",
    author: "Dott. Alessandro Neri",
    date: "15 Dicembre 1918",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjLuoiCS9ImUKG2UGGAjTp8sIHP0hKUzqPmw&s",
    content: [
      {
        title: "Shell Shock: la mente spezzata",
        text: "Inizialmente scambiato per codardia o simulazione, lo 'shell shock' (shock da granata) è stato il primo riconoscimento medico del trauma psicologico da guerra. I soldati tornavano con tremori incontrollabili, mutismo e incubi ricorrenti, incapaci di reintegrarsi nella vita civile."
      },
      {
        title: "Le cure del tempo",
        text: "Dalla terapia del riposo alle prime forme di psicanalisi, i medici militari hanno lottato per comprendere una patologia che sfidava le conoscenze dell'epoca. Il trattamento di Owen e Sassoon a Craiglockhart è diventato un caso di studio fondamentale per la psichiatria moderna."
      }
    ]
  },
  {
    slug: "orazio-mito-patria",
    title: "Orazio e il mito della patria: analisi del verso originale",
    subtitle: "Rivisitare il classico 'Dulce et decorum est pro patria mori' alla luce della modernità.",
    category: "Classici",
    author: "Prof.ssa Giulia Verdi",
    date: "10 Gennaio 1919",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt8esCk7sXyshUEuJaYkf8nPrXJnZH3rgm8g&s",
    content: [
      {
        title: "Il contesto Augusteo",
        text: "Il celebre verso di Orazio faceva parte di un progetto culturale volto a restaurare i valori della Roma antica. In quel contesto, il sacrificio per lo Stato era visto come il culmine della virtù civica, un ideale che ha dominato l'educazione europea per secoli."
      },
      {
        title: "La sovversione di Owen",
        text: "Wilfred Owen definisce questo verso 'The Old Lie' (La Vecchia Menzogna). Non sta criticando Orazio in sé, ma l'uso cinico che la propaganda moderna ha fatto di quegli ideali classici per giustificare un massacro tecnologico senza precedenti."
      }
    ]
  }
];
