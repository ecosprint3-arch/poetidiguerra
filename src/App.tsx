/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Share2, Bookmark, MessageSquare } from "lucide-react";
import { Routes, Route, Link, useParams, useLocation } from "react-router-dom";
import { articles, ArticleData } from "./data/articles";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const currentDate = "lunedì 4 novembre 1918";
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen font-serif bg-[#fdfcf8]">
      {/* Top Bar */}
      <div className="bg-[#1a1a1a] text-[#fdfcf8] py-1 px-4 text-[10px] uppercase tracking-[0.2em] flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span>Edizione Digitale</span>
        </div>
      </div>

      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="flex justify-between items-end mb-6">
          <div className="hidden md:flex flex-col text-xs uppercase tracking-widest opacity-60">
            <span>Volume XLII</span>
            <span>N. 154</span>
          </div>
          <Link to="/">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-display font-black text-center tracking-tighter uppercase cursor-pointer"
            >
              La Voce della Storia
            </motion.h1>
          </Link>
          <div className="hidden md:flex flex-col text-xs uppercase tracking-widest opacity-60 text-right">
            <span>{currentDate}</span>
            <span>Londra / Milano</span>
          </div>
        </div>
        
        <div className="newspaper-border-double py-2 flex justify-end items-center text-xs uppercase tracking-widest font-sans font-medium">
          {/* Icons removed as per user request */}
        </div>
      </header>

      {children}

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
                <li><Link to="/" className="hover:opacity-100 transition-opacity">Articolo Principale</Link></li>
                <li><a href="#approfondimenti" className="hover:opacity-100 transition-opacity">Approfondimenti</a></li>
                <li><a href="#video" className="hover:opacity-100 transition-opacity">Video</a></li>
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
            <div className="flex flex-col gap-1">
              <span>© 1918 Pensatori liberi. Tutti i diritti riservati.</span>
              <span className="normal-case tracking-normal opacity-80">La rappresentazione della casa editrice è puramente immaginaria; il fine del sito e del video è per puri scopi didattici.</span>
            </div>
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
};

const Sidebar = () => {
  const { slug } = useParams();
  const currentSlug = slug || articles[0].slug;
  const currentIndex = articles.findIndex(a => a.slug === currentSlug);

  // The sidebar links are indices [1, 2, 3, 4]
  // If currentIndex is one of them, we replace it with articles[0]
  const sidebarIndices = [1, 2, 3, 4];
  const sidebarArticles = sidebarIndices.map(i => {
    if (i === currentIndex) return articles[0];
    return articles[i];
  });

  return (
    <aside className="lg:col-span-4 space-y-12">
      {/* Latest News */}
      <section id="approfondimenti">
        <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-2">
          <span className="w-2 h-2 bg-[#8b0000] rounded-full"></span>
          Più Letti in Cultura
        </h4>
        <div className="space-y-6">
          {sidebarArticles.map((item, i) => (
            <Link 
              key={i} 
              to={item.slug === articles[0].slug ? "/" : `/articolo/${item.slug}`} 
              className="group cursor-pointer block"
            >
              <span className="text-[10px] uppercase tracking-widest text-[#8b0000] font-bold mb-1 block">{item.category}</span>
              <h5 className="text-lg font-display font-bold leading-tight group-hover:underline decoration-1 underline-offset-4">
                {item.title}
              </h5>
            </Link>
          ))}
        </div>
      </section>

    {/* Video Section */}
    <section id="video" className="bg-[#1a1a1a] text-[#fdfcf8] p-8 border-l-4 border-[#8b0000]">
      <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-4 opacity-60">Documenti Multimediali</h4>
      <h5 className="text-xl font-display font-bold mb-4 leading-tight italic">"Dulce et Decorum Est": La Voce di Wilfred Owen</h5>
      <div className="aspect-video w-full mb-4 shadow-2xl">
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/Gbe1oxFHBMQ" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </div>
      <a 
        href="https://youtu.be/tJDFOwQrB3k" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-block w-full text-center py-3 border border-[#fdfcf8]/20 hover:bg-[#fdfcf8] hover:text-[#1a1a1a] transition-all duration-300 text-xs uppercase tracking-[0.3em] font-bold"
      >
        full video
      </a>
    </section>

    </aside>
  );
};

const ArticleContent = ({ article }: { article: ArticleData }) => (
  <article className="lg:col-span-8">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8b0000] font-bold mb-4">
        <span className="w-8 h-[1px] bg-[#8b0000]"></span>
        Approfondimento {article.category}
      </div>

      <h2 className="text-4xl md:text-6xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
        {article.title}
      </h2>

      <p className="text-xl md:text-2xl italic text-gray-600 mb-8 leading-relaxed font-light">
        {article.subtitle}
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
            <span className="block font-bold">{article.author}</span>
            <span className="text-gray-500 text-xs uppercase tracking-tighter">{article.date} • 8 min lettura</span>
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
          src={article.image || "https://www.fattiperlastoria.it/wp-content/uploads/2021/09/Trincea-949x570.jpg"} 
          alt={article.title} 
          className="w-full h-auto grayscale contrast-125 brightness-90"
          referrerPolicy="no-referrer"
        />
      </figure>

      <div className="prose prose-lg max-w-none text-lg leading-relaxed text-justify space-y-8">
        {article.content.map((section, idx) => {
          if (section.title.toLowerCase().includes("dulce et decorum est")) {
            return (
              <section key={idx} className="not-prose mt-8">
                <h3 className="text-2xl font-display font-bold mb-6 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                  {section.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#f5f4eb] p-6 md:p-8 border border-black/10 font-serif rounded-sm shadow-sm">
                  {/* Testo Originale (English) */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-sans font-bold text-gray-500 border-b border-black/5 pb-2 mb-4">
                      Testo Originale (English)
                    </h4>
                    <p className="text-base md:text-lg leading-relaxed italic text-gray-800 whitespace-pre-line font-serif">
                      {`Bent double, like old beggars under sacks,
Knock-kneed, coughing like hags, we cursed through sludge...

Gas! GAS! Quick, boys! – An ecstasy of fumbling,
Fitting the clumsy helmets just in time...

If in some smothering dreams you too could pace
Behind the wagon that we flung him in...

My friend, you would not tell with such high zest
To children ardent for some desperate glory,
The old Lie: Dulce et decorum est
Pro patria mori.`}
                    </p>
                  </div>

                  {/* Traduzione Italiana */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-wider font-sans font-bold text-[#8b0000] border-b border-[#8b0000]/10 pb-2 mb-4">
                      Traduzione Italiana
                    </h4>
                    <p className="text-base md:text-lg leading-relaxed italic text-gray-800 whitespace-pre-line font-serif">
                      {`Piegati in due, come vecchi mendicanti sotto sacchi,
con le ginocchia che si toccavano, tossendo come streghe, imprecavamo nel fango...

Gas! GAS! Presto, ragazzi! – Un annaspare frenetico,
calzando i goffi elmetti appena in tempo...

Se in qualche soffocante sogno anche tu potessi metterti al passo
dietro il furgone in cui lo gettammo...

Amico mio, non racconteresti con tale alto fervore
ai fanciulli ardenti di qualche disperata gloria,
la Vecchia Menzogna: Dulce et decorum est
Pro patria mori.`}
                    </p>
                  </div>
                </div>
              </section>
            );
          }
          return (
            <section key={idx}>
              <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tighter border-l-4 border-[#8b0000] pl-4">
                {section.title}
              </h3>
              <p className={idx === 0 ? "drop-cap" : ""}>
                {section.text}
              </p>
            </section>
          );
        })}
      </div>
    </motion.div>
  </article>
);

const Home = () => {
  const mainArticle = articles[0];
  return (
    <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <ArticleContent article={mainArticle} />
      <Sidebar />
    </main>
  );
};

const ArticlePage = () => {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-4xl font-display font-bold mb-4">Articolo non trovato</h2>
        <Link to="/" className="text-[#8b0000] font-bold hover:underline">Torna alla Home</Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <ArticleContent article={article} />
      <Sidebar />
    </main>
  );
};

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articolo/:slug" element={<ArticlePage />} />
      </Routes>
    </Layout>
  );
}
