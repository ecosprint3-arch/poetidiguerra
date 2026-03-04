/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Menu, Search, Share2, Bookmark, MessageSquare, ArrowRight } from "lucide-react";

export default function App() {
  const currentDate = "lunedì 4 novembre 1918";

  return (
    <div className="min-h-screen font-serif">
      {/* Top Bar */}
      <div className="bg-[#1a1a1a] text-[#fdfcf8] py-1 px-4 text-[10px] uppercase tracking-[0.2em] flex justify-between items-center">
        <span>Edizione Digitale</span>
        <div className="flex gap-4">
          <button className="hover:opacity-70 transition-opacity cursor-pointer">Abbonati</button>
          <button className="hover:opacity-70 transition-opacity cursor-pointer">Accedi</button>
        </div>
      </div>

      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="flex justify-between items-end mb-6">
          <div className="hidden md:flex flex-col text-xs uppercase tracking-widest opacity-60">
            <span>Volume XLII</span>
            <span>N. 154</span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-black text-center tracking-tighter uppercase"
          >
            La Voce della Storia
          </motion.h1>
          <div className="hidden md:flex flex-col text-xs uppercase tracking-widest opacity-60 text-right">
            <span>{currentDate}</span>
            <span>Londra / Milano</span>
          </div>
        </div>
        
        <div className="newspaper-border-double py-2 flex justify-between items-center text-xs uppercase tracking-widest font-sans font-medium">
          <nav className="flex gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
            <a href="#" className="hover:italic transition-all">Politica</a>
            <a href="#" className="hover:italic transition-all">Cultura</a>
            <a href="#" className="hover:italic transition-all font-bold">Letteratura</a>
            <a href="#" className="hover:italic transition-all">Storia</a>
            <a href="#" className="hover:italic transition-all">Archivio</a>
          </nav>
          <div className="flex gap-4 items-center">
            <Search size={16} className="cursor-pointer hover:opacity-60" />
            <Menu size={16} className="cursor-pointer hover:opacity-60" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Article Column */}
        <article className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8b0000] font-bold mb-4">
              <span className="w-8 h-[1px] bg-[#8b0000]"></span>
              Approfondimento Letterario
            </div>

            <h2 className="text-4xl md:text-6xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
              La “Vecchia Menzogna” Smascherata: Come Wilfred Owen Ha Raccontato la Vera Faccia della Guerra
            </h2>

            <p className="text-xl md:text-2xl italic text-gray-600 mb-8 leading-relaxed font-light">
              Lontano dagli ideali eroici e dalla propaganda di Stato, il poeta inglese ci ha lasciato una delle testimonianze più crude e pietose del primo conflitto mondiale. Un viaggio attraverso le trincee e gli incubi di "Dulce et Decorum Est".
            </p>

            <div className="newspaper-border py-4 mb-10 flex justify-between items-center text-sm font-sans">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShwmkf5xk_cbPhkbXbgFkFvX31R0eSyuAMGQ&s" 
                    alt="Author" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="block font-bold">Pensatori Liberi</span>
                  <span className="text-gray-500 text-xs uppercase tracking-tighter">4 Novembre 1918 • 8 min lettura</span>
                </div>
              </div>
              <div className="flex gap-4 text-gray-400">
                <Share2 size={18} className="cursor-pointer hover:text-black transition-colors" />
                <Bookmark size={18} className="cursor-pointer hover:text-black transition-colors" />
                <MessageSquare size={18} className="cursor-pointer hover:text-black transition-colors" />
              </div>
            </div>

            <figure className="mb-12">
              <img 
                src="https://www.fattiperlastoria.it/wp-content/uploads/2021/09/Trincea-949x570.jpg" 
                alt="Trincee della Prima Guerra Mondiale" 
                className="w-full h-auto grayscale contrast-125 brightness-90"
                referrerPolicy="no-referrer"
              />
              <figcaption className="text-xs uppercase tracking-widest mt-3 opacity-60 italic text-center">
                Soldati britannici nelle trincee durante la battaglia della Somme, 1916. (Archivio Storico)
              </figcaption>
            </figure>

            <div className="prose prose-lg max-w-none text-lg leading-relaxed text-justify space-y-8">
              <section>
                <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                  Il poeta come testimone del terrore
                </h3>
                <p className="drop-cap">
                  Dimenticate gli eroi senza macchia e le gloriose cariche patriottiche. Per Wilfred Owen, la guerra è fatta di puro e semplice terrore. Come lui stesso ha dichiarato in modo programmatico: <span className="italic font-medium">“My subject is War, and the pity of War”</span> (Il mio tema è la Guerra, e la pietà della Guerra). L'autore non intende glorificare in alcun modo il conflitto, ma sceglie di diventarne un testimone morale, ergendosi a voce per tutti quei soldati che ormai non possono più parlare.
                </p>
                <p>
                  Il motore centrale della sua poetica è un'immensa compassione: Owen prova una pietà viscerale per i giovani mandati al macello, definiti senza mezzi termini come vittime di decisioni politiche e ideologiche immensamente più grandi di loro. In questa visione disincantata, persino il soldato nemico cessa di essere un mostro da abbattere e diventa semplicemente un uomo, un compagno di sventura che soffre le stesse atroci pene.
                </p>
              </section>

              <section>
                <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                  Antieroismo e un realismo che fa male
                </h3>
                <p>
                  Leggere i versi di Owen significa assistere al crollo sistematico dei miti bellici: la figura dell'eroe glorioso, il prestigio dell'onore militare e l'illusione della "morte nobile per la patria" vengono demoliti uno dopo l'altro. Attraverso opere come <span className="italic">Dulce et Decorum Est</span>, l'autore lancia una durissima denuncia contro la propaganda ufficiale, colpevole di spingere i giovani verso il fronte nutrendoli di ideali falsi e puramente retorici.
                </p>
                <p>
                  Per scuotere l'opinione pubblica, Owen ricorre a un realismo crudo e scioccante, fatto di immagini brutali e disturbanti concepite appositamente per costringere il lettore a guardare in faccia la carneficina. Sorprendentemente, per veicolare questo orrore non rinuncia alle forme poetiche della tradizione, utilizzando sonetti, rime e metri regolari. Questo netto cortocircuito tra una forma letteraria classica e un contenuto di una violenza inaudita accentua il contrasto, rendendo il messaggio di denuncia ancora più incisivo e potente. La sua scrittura non ha nulla di teorico: nasce interamente dalla sua esperienza diretta al fronte e dal conseguente trauma psicologico. La poesia si trasforma così in uno strumento di sopravvivenza per elaborare il dolore, opporsi eticamente al conflitto e restituire dignità ai compagni caduti.
                </p>
              </section>

              <div className="bg-[#f4f1ea] p-8 my-12 border-y border-black/10 italic text-2xl text-center font-display leading-tight">
                "My subject is War, and the pity of War. The Poetry is in the pity."
                <span className="block text-sm uppercase tracking-widest mt-4 font-sans not-italic font-bold">— Wilfred Owen</span>
              </div>

              <section>
                <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                  Dentro l'incubo di "Dulce et Decorum Est"
                </h3>
                <p>
                  Il capolavoro che forse meglio incarna questa cruda visione è <span className="italic">Dulce et Decorum Est</span>, considerata oggi una delle testimonianze poetiche più dure e significative sull'inferno della Prima guerra mondiale. Il titolo prende in prestito un celebre verso latino del poeta Orazio, ma l'intero componimento ha in realtà lo scopo di smascherare questa massima, mostrando ai lettori come la guerra sia soltanto disumana, degradante e totalmente priva di qualsiasi nobiltà.
                </p>
                <p>
                  Fin dai primissimi versi, l'illusione della gloria militare viene spazzata via: i soldati che fanno ritorno dalle trincee non sono i fieri combattenti dei manifesti arruolatori, ma uomini paragonati a vecchi prematuri, piegati, sporchi ed esausti, accostati ad animali o mendicanti. Con un linguaggio estremamente crudo, Owen ci descrive giovani che zoppicano, tossiscono e si trascinano storditi dalla fatica e dal fango.
                </p>
              </section>

              <section>
                <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                  L'attacco col gas e l'accusa finale
                </h3>
                <p>
                  All'improvviso, il ritmo della narrazione subisce una tragica accelerazione. Il grido disperato <span className="font-bold">«Gas! Gas! Quick, boys!»</span> catapulta chi legge nel mezzo di un attacco chimico. Mentre tutti cercano freneticamente di indossare le maschere antigas, un soldato non riesce a farlo in tempo e viene travolto dai fumi tossici. Owen dipinge la morte del compagno con dettagli agghiaccianti e disturbanti: l'uomo annaspa e soffoca, come se stesse annegando in un mare verde e velenoso. L'uso di immagini sensoriali così violente annulla ogni distanza emotiva, costringendo il lettore a "vedere" e "sentire" la stessa insopportabile agonia.
                </p>
                <p>
                  Nella conclusione, il reportage dal fronte cede il passo al trauma psicologico personale: l'autore confessa che l'immagine del soldato morente è diventata un incubo ricorrente che continua a perseguitarlo nei sogni. È qui che scatta la vera e propria denuncia diretta. Rivolgendosi a chi, al sicuro e lontano dal fronte, continua a raccontare ai giovani la menzogna della guerra come fosse una gloriosa avventura, Owen li accusa apertamente di mentire.
                </p>
                <p>
                  Grazie a un linguaggio volutamente aspro e a un ritmo irregolare che riproduce la stanchezza fisica e il panico dell'attacco, la poesia rivendica il suo disperato bisogno di essere "vera". Quel verso latino finale <span className="italic">("Dulce et decorum est pro patria mori")</span>, un tempo simbolo indiscusso di eroismo, viene isolato dal resto del testo e bollato per sempre come <span className="font-bold">“the old Lie”</span>, la vecchia menzogna, suggellando una condanna definitiva, netta e senza appello della retorica patriottica.
                </p>
              </section>
            </div>

            <div className="mt-16 pt-8 border-t border-black/10 flex flex-wrap gap-4">
              <span className="px-3 py-1 bg-gray-100 text-[10px] uppercase tracking-widest font-sans font-bold">Wilfred Owen</span>
              <span className="px-3 py-1 bg-gray-100 text-[10px] uppercase tracking-widest font-sans font-bold">Prima Guerra Mondiale</span>
              <span className="px-3 py-1 bg-gray-100 text-[10px] uppercase tracking-widest font-sans font-bold">Poesia di Guerra</span>
              <span className="px-3 py-1 bg-gray-100 text-[10px] uppercase tracking-widest font-sans font-bold">Letteratura Inglese</span>
            </div>
          </motion.div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-12">
          {/* Latest News */}
          <section>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#8b0000] rounded-full"></span>
              Più Letti in Cultura
            </h4>
            <div className="space-y-6">
              {[
                { title: "Siegfried Sassoon: Il mentore di Owen e la protesta contro la guerra", category: "Storia" },
                { title: "La poesia delle trincee: un'antologia del dolore", category: "Letteratura" },
                { title: "Il trauma del ritorno: la sindrome da shock da combattimento", category: "Scienza" },
                { title: "Orazio e il mito della patria: analisi del verso originale", category: "Classici" }
              ].map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <span className="text-[10px] uppercase tracking-widest text-[#8b0000] font-bold mb-1 block">{item.category}</span>
                  <h5 className="text-lg font-display font-bold leading-tight group-hover:underline decoration-1 underline-offset-4">
                    {item.title}
                  </h5>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter */}
          <section className="bg-[#1a1a1a] text-[#fdfcf8] p-8">
            <h4 className="text-xl font-display font-bold mb-4">La Lettera della Domenica</h4>
            <p className="text-sm opacity-70 mb-6 font-sans leading-relaxed">
              Ricevi ogni settimana i migliori approfondimenti storici e letterari direttamente nella tua casella di posta.
            </p>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Indirizzo Email" 
                className="w-full bg-white/10 border border-white/20 px-4 py-2 text-sm focus:outline-none focus:border-white/40 font-sans"
              />
              <button className="w-full bg-[#fdfcf8] text-[#1a1a1a] py-2 text-xs uppercase tracking-widest font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2">
                Iscriviti <ArrowRight size={14} />
              </button>
            </div>
          </section>

          {/* Archive Image */}
          <section>
            <div className="relative group overflow-hidden">
              <img 
                src="https://i.pinimg.com/736x/36/99/79/369979edb196c4fc4662f4ad6653c8c6.jpg" 
                alt="Archive" 
                className="w-full h-auto grayscale group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-end p-6">
                <div className="text-white">
                  <span className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Dagli Archivi</span>
                  <h5 className="text-xl font-display font-bold leading-tight">Esplora la nostra collezione di manoscritti originali</h5>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-[#fdfcf8] pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-3xl font-display font-black uppercase tracking-tighter mb-6">La Voce della Storia</h2>
              <p className="text-sm opacity-60 max-w-md leading-relaxed font-sans">
                Un progetto editoriale dedicato alla riscoperta dei grandi classici e dei momenti che hanno plasmato il mondo moderno. Crediamo nel potere della parola come testimonianza e memoria.
              </p>
            </div>
            <div>
              <h6 className="text-xs uppercase tracking-widest font-bold mb-6">Sezioni</h6>
              <ul className="space-y-3 text-sm opacity-60 font-sans">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cultura</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Letteratura</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Storia Contemporanea</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Archivio Digitale</a></li>
              </ul>
            </div>
            <div>
              <h6 className="text-xs uppercase tracking-widest font-bold mb-6">Contatti</h6>
              <ul className="space-y-3 text-sm opacity-60 font-sans">
                <li>Redazione Pensatori Liberi: info@pensatoriliberiarchi.it</li>
                <li>Ufficio Stampa Pensatori Liberi: press@pensatoriliberiarchi.it</li>
                <li>A cura di <br /> Natan Ido <br /> Francesco Scozzari <br /> Antonio Brambilla <br /> Gabriele Ciseria</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] opacity-40">
            <span>© 1918 Pensatori liberi. Tutti i diritti riservati.</span>
            <div className="flex gap-6">
              <a href="https://www.facebook.com/people/Istituto-Superiore-Archimede-Treviglio/100063995349521/">Facebook</a>
              <a href="https://www.instagram.com/i.s.archimede_treviglio/">Instagram</a>
              <a href="https://www.youtube.com/channel/UCkszcJRn60wS7ccEMQpGeeg">Youtube</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
