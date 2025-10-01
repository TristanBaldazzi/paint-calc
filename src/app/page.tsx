'use client';

import { useState, useEffect } from 'react';

interface PaintCalculation {
  id: string;
  surface: number;
  coats: number;
  paintType: string;
  porosity: string;
  totalLiters: number;
  date: string;
}

export default function Home() {
  const [surface, setSurface] = useState<number>(0);
  const [coats, setCoats] = useState<number>(2);
  const [paintType, setPaintType] = useState<string>('standard');
  const [porosity, setPorosity] = useState<string>('normal');
  const [totalLiters, setTotalLiters] = useState<number>(0);
  const [savedCalculations, setSavedCalculations] = useState<PaintCalculation[]>([]);

  // Coefficients de rendement par type de peinture (m²/L)
  const paintRendements = {
    standard: 8,      // Peinture standard
    premium: 10,      // Peinture premium
    matte: 7,         // Peinture mate
    satin: 8.5,       // Peinture satinée
    gloss: 9,         // Peinture brillante
    washable: 7.5,    // Peinture lavable
    anti_mold: 6.5,   // Peinture anti-moisissure
  };

  // Coefficients de porosité
  const porosityCoefficients = {
    very_porous: 1.3,  // Très poreux (plâtre neuf, béton brut)
    porous: 1.15,      // Poreux (enduit, béton lissé)
    normal: 1.0,       // Normal (mur déjà peint)
    smooth: 0.9,       // Lisse (plastique, métal)
  };

  // Calcul automatique
  useEffect(() => {
    if (surface > 0) {
      const rendement = paintRendements[paintType as keyof typeof paintRendements];
      const porosityCoeff = porosityCoefficients[porosity as keyof typeof porosityCoefficients];
      const litersPerCoat = surface / rendement;
      const total = litersPerCoat * coats * porosityCoeff;
      setTotalLiters(Math.ceil(total * 10) / 10); // Arrondir au dixième
    }
  }, [surface, coats, paintType, porosity]);

  // Charger les calculs sauvegardés
  useEffect(() => {
    const saved = localStorage.getItem('paint-calculations');
    if (saved) {
      setSavedCalculations(JSON.parse(saved));
    }
  }, []);

  // Sauvegarder un calcul
  const saveCalculation = () => {
    if (surface > 0 && totalLiters > 0) {
      const newCalculation: PaintCalculation = {
        id: Date.now().toString(),
        surface,
        coats,
        paintType,
        porosity,
        totalLiters,
        date: new Date().toLocaleDateString('fr-FR'),
      };
      
      const updated = [...savedCalculations, newCalculation];
      setSavedCalculations(updated);
      localStorage.setItem('paint-calculations', JSON.stringify(updated));
    }
  };

  // Supprimer un calcul
  const deleteCalculation = (id: string) => {
    const updated = savedCalculations.filter(calc => calc.id !== id);
    setSavedCalculations(updated);
    localStorage.setItem('paint-calculations', JSON.stringify(updated));
  };

  // Vider tous les calculs
  const clearAllCalculations = () => {
    setSavedCalculations([]);
    localStorage.removeItem('paint-calculations');
  };

  // Calculs détaillés
  const getDetailedCalculations = () => {
    if (surface <= 0) return null;
    
    const rendement = paintRendements[paintType as keyof typeof paintRendements];
    const porosityCoeff = porosityCoefficients[porosity as keyof typeof porosityCoefficients];
    const litersPerCoat = surface / rendement;
    const totalBase = litersPerCoat * coats;
    const totalWithPorosity = totalBase * porosityCoeff;
    const safetyMargin = totalWithPorosity * 0.1;
    const totalRecommended = totalWithPorosity + safetyMargin;
    
    return {
      rendement,
      porosityCoeff,
      litersPerCoat: Math.ceil(litersPerCoat * 10) / 10,
      totalBase: Math.ceil(totalBase * 10) / 10,
      totalWithPorosity: Math.ceil(totalWithPorosity * 10) / 10,
      safetyMargin: Math.ceil(safetyMargin * 10) / 10,
      totalRecommended: Math.ceil(totalRecommended * 10) / 10,
      paintCans: {
        '10L': Math.floor(totalRecommended / 10),
        '5L': Math.floor((totalRecommended % 10) / 5),
        '2.5L': Math.ceil(((totalRecommended % 10) % 5) / 2.5),
        '1L': Math.ceil((((totalRecommended % 10) % 5) % 2.5) / 1)
      }
    };
  };

  const detailedCalc = getDetailedCalculations();

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Paint Calc",
            "description": "Calculateur de peinture professionnel gratuit pour calculer précisément la quantité de peinture nécessaire pour vos projets.",
            "url": "https://paint-calc.vercel.app",
            "applicationCategory": "UtilitiesApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "author": {
              "@type": "Person",
              "name": "Tristan Baldazzi",
              "email": "tristan.baldazzi@makemydesign.fr"
            },
            "publisher": {
              "@type": "Organization",
              "name": "MakeMyDesign"
            },
            "featureList": [
              "Calcul automatique de la quantité de peinture",
              "Conseils professionnels",
              "Guide complet de peinture",
              "Sauvegarde locale des calculs",
              "Interface responsive"
            ],
            "screenshot": "https://paint-calc.vercel.app/og-image.png"
          })
        }}
      />
      
      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Comment calculer la quantité de peinture nécessaire ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Pour calculer la quantité de peinture, multipliez la surface en m² par le nombre de couches, puis divisez par le rendement de la peinture (généralement 8-10 m²/L). Ajoutez 10% de marge de sécurité et tenez compte de la porosité du support."
                }
              },
              {
                "@type": "Question",
                "name": "Quel est le rendement moyen d'une peinture ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Le rendement varie selon le type de peinture : standard (8 m²/L), premium (10 m²/L), mate (7 m²/L), satinée (8.5 m²/L), brillante (9 m²/L), lavable (7.5 m²/L), anti-moisissure (6.5 m²/L)."
                }
              },
              {
                "@type": "Question",
                "name": "Comment préparer un mur avant de peindre ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Nettoyez la surface avec du savon, rincez et laissez sécher. Poncez les aspérités et les anciennes peintures écaillées. Appliquez un primaire sur les surfaces poreuses. Protégez les plinthes, prises et interrupteurs."
                }
              },
              {
                "@type": "Question",
                "name": "Quelles sont les conditions optimales pour peindre ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Peignez par temps sec avec une température entre 15°C et 25°C, une humidité inférieure à 70%, et une ventilation modérée sans courant d'air."
                }
              }
            ]
          })
        }}
      />
      
      {/* HowTo Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Comment calculer la quantité de peinture pour un projet",
            "description": "Guide étape par étape pour calculer précisément la quantité de peinture nécessaire",
            "image": "https://paint-calc.vercel.app/og-image.png",
            "totalTime": "PT5M",
            "estimatedCost": {
              "@type": "MonetaryAmount",
              "currency": "EUR",
              "value": "0"
            },
            "supply": [
              {
                "@type": "HowToSupply",
                "name": "Mètre ruban"
              },
              {
                "@type": "HowToSupply", 
                "name": "Calculateur de peinture"
              }
            ],
            "step": [
              {
                "@type": "HowToStep",
                "name": "Mesurer la surface",
                "text": "Mesurez la longueur et la hauteur de chaque mur, puis calculez la surface totale en m²",
                "image": "https://paint-calc.vercel.app/og-image.png"
              },
              {
                "@type": "HowToStep",
                "name": "Déterminer le type de peinture",
                "text": "Choisissez le type de peinture selon vos besoins : standard, premium, mate, satinée, etc.",
                "image": "https://paint-calc.vercel.app/og-image.png"
              },
              {
                "@type": "HowToStep",
                "name": "Évaluer l'état du support",
                "text": "Déterminez la porosité du support : normal, poreux, très poreux ou lisse",
                "image": "https://paint-calc.vercel.app/og-image.png"
              },
              {
                "@type": "HowToStep",
                "name": "Calculer la quantité",
                "text": "Utilisez notre calculateur pour obtenir la quantité exacte de peinture nécessaire avec marge de sécurité",
                "image": "https://paint-calc.vercel.app/og-image.png"
              }
            ]
          })
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/30 via-blue-800/30 to-indigo-800/30">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-cyan-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-4000"></div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="relative z-20 bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-16 relative">
            <div className="flex items-center space-x-3 absolute left-0">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🎨</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Paint Calc</h1>
                <p className="text-xs text-white/70">Calculateur Professionnel</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#calculateur" className="text-white/80 hover:text-white transition-colors font-medium">
                Calculateur
              </a>
              <a href="#conseils" className="text-white/80 hover:text-white transition-colors font-medium">
                Conseils
              </a>
              <a href="#guide" className="text-white/80 hover:text-white transition-colors font-medium">
                Guide
              </a>
            </div>

            <div className="flex items-center space-x-4 absolute right-0">
              <button className="md:hidden text-white/80 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
        </div>

        <div id="calculateur" className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Formulaire de calcul */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h2 className="text-3xl font-bold text-white">
                Configuration
              </h2>
            </div>

            <div className="space-y-8">
              {/* Surface */}
              <div className="group">
                <label className="text-lg font-semibold text-white/90 mb-3 flex items-center">
                  <span className="text-2xl mr-3">📐</span>
                  Surface à peindre (m²)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={surface || ''}
                    onChange={(e) => setSurface(Number(e.target.value))}
                    className="w-full px-6 py-4 pr-12 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-2xl text-white placeholder-white/60 focus:border-white/60 focus:ring-4 focus:ring-white/20 transition-all duration-300 text-lg font-medium"
                    placeholder="Ex: 25.5"
                    min="0"
                    step="0.1"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 pointer-events-none">
                    m²
                  </div>
                </div>
              </div>

              {/* Nombre de couches */}
              <div className="group">
                <label className="text-lg font-semibold text-white/90 mb-3 flex items-center">
                  <span className="text-2xl mr-3">🎯</span>
                  Nombre de couches
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCoats(num)}
                      className={`px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                        coats === num
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg transform scale-105'
                          : 'bg-white/20 text-white/80 hover:bg-white/30 hover:text-white'
                      }`}
                    >
                      {num} couche{num > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type de peinture */}
              <div className="group">
                <label className="text-lg font-semibold text-white/90 mb-3 flex items-center">
                  <span className="text-2xl mr-3">🎨</span>
                  Type de peinture
                </label>
                <select
                  value={paintType}
                  onChange={(e) => setPaintType(e.target.value)}
                  className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-2xl text-white focus:border-white/60 focus:ring-4 focus:ring-white/20 transition-all duration-300 text-lg font-medium appearance-none cursor-pointer"
                >
                  <option value="standard" className="bg-gray-800 text-white">Peinture standard</option>
                  <option value="premium" className="bg-gray-800 text-white">Peinture premium</option>
                  <option value="matte" className="bg-gray-800 text-white">Peinture mate</option>
                  <option value="satin" className="bg-gray-800 text-white">Peinture satinée</option>
                  <option value="gloss" className="bg-gray-800 text-white">Peinture brillante</option>
                  <option value="washable" className="bg-gray-800 text-white">Peinture lavable</option>
                  <option value="anti_mold" className="bg-gray-800 text-white">Peinture anti-moisissure</option>
                </select>
              </div>

              {/* Porosité du support */}
              <div className="group">
                <label className="text-lg font-semibold text-white/90 mb-3 flex items-center">
                  <span className="text-2xl mr-3">🏠</span>
                  État du support
                </label>
                <select
                  value={porosity}
                  onChange={(e) => setPorosity(e.target.value)}
                  className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-2xl text-white focus:border-white/60 focus:ring-4 focus:ring-white/20 transition-all duration-300 text-lg font-medium appearance-none cursor-pointer"
                >
                  <option value="normal" className="bg-gray-800 text-white">Normal (mur déjà peint)</option>
                  <option value="porous" className="bg-gray-800 text-white">Poreux (enduit, béton lissé)</option>
                  <option value="very_porous" className="bg-gray-800 text-white">Très poreux (plâtre neuf, béton brut)</option>
                  <option value="smooth" className="bg-gray-800 text-white">Lisse (plastique, métal)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Résultats */}
          <div className="space-y-8">
            {/* Résultat principal */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h2 className="text-3xl font-bold text-white">
                  Résultat
                </h2>
              </div>
              
              {surface > 0 ? (
                <div className="text-center">
                  <div className="relative mb-8">
                    <div className="text-8xl font-black text-white mb-4 animate-pulse">
                      {totalLiters}
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                      LITRES
                    </div>
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-bounce"></div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                    <h3 className="font-bold text-white text-xl mb-4 flex items-center justify-center">
                      <span className="text-2xl mr-2">🚀</span>
                      Conseils Pro
                    </h3>
                    <div className="grid grid-cols-1 gap-3 text-left">
                      <div className="flex items-center text-white/90">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
                        <span>Ajoutez 10% de marge de sécurité</span>
                      </div>
                      <div className="flex items-center text-white/90">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                        <span>Achetez <strong>{Math.ceil(totalLiters * 1.1 * 10) / 10}L</strong> au total</span>
                      </div>
                      <div className="flex items-center text-white/90">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                        <span>Vérifiez le rendement sur l'étiquette</span>
                      </div>
                      <div className="flex items-center text-white/90">
                        <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></span>
                        <span>Prévoyez un pot de 2.5L supplémentaire</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={saveCalculation}
                    className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg"
                  >
                    <span className="text-2xl mr-2">💾</span>
                    Sauvegarder ce calcul
                  </button>
                </div>
              ) : (
                <div className="text-center text-white/60">
                  <div className="text-8xl mb-6 animate-bounce">🎨</div>
                  <p className="text-xl font-medium">Entrez une surface pour voir la magie opérer ✨</p>
                </div>
              )}
            </div>

            {/* Calculs sauvegardés */}
            {savedCalculations.length > 0 && (
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center mr-3">
                      <span className="text-xl">📚</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      Historique
                    </h2>
                  </div>
                  <button
                    onClick={clearAllCalculations}
                    className="text-red-300 hover:text-red-200 text-sm font-medium bg-red-500/20 hover:bg-red-500/30 px-4 py-2 rounded-xl transition-all duration-300"
                  >
                    🗑️ Tout effacer
                  </button>
                </div>
                
                <div className="space-y-4 max-h-80 overflow-y-auto custom-scrollbar">
                  {savedCalculations.map((calc, index) => (
                    <div key={calc.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4 text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-bold text-white text-lg">
                              {calc.surface}m² → {calc.totalLiters}L
                            </div>
                            <div className="text-sm text-white/70">
                              {calc.coats} couches • {calc.paintType} • {calc.date}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteCalculation(calc.id)}
                          className="text-red-300 hover:text-red-200 text-xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section détaillée des calculs */}
        {detailedCalc && (
          <div className="max-w-7xl mx-auto mt-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h2 className="text-3xl font-bold text-white">
                  Détails des Calculs
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Calculs de base */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="text-2xl mr-2">🧮</span>
                    Calculs de Base
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Rendement:</span>
                      <span className="text-cyan-400 font-bold">{detailedCalc.rendement} m²/L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Par couche:</span>
                      <span className="text-cyan-400 font-bold">{detailedCalc.litersPerCoat}L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Total base:</span>
                      <span className="text-cyan-400 font-bold">{detailedCalc.totalBase}L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Coeff. porosité:</span>
                      <span className="text-cyan-400 font-bold">×{detailedCalc.porosityCoeff}</span>
                    </div>
                  </div>
                </div>

                {/* Calculs finaux */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="text-2xl mr-2">🎯</span>
                    Calculs Finaux
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Avec porosité:</span>
                      <span className="text-blue-400 font-bold">{detailedCalc.totalWithPorosity}L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Marge sécurité:</span>
                      <span className="text-green-400 font-bold">+{detailedCalc.safetyMargin}L</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-white/20 pt-3">
                      <span className="text-white font-bold">Total recommandé:</span>
                      <span className="text-emerald-400 font-bold text-xl">{detailedCalc.totalRecommended}L</span>
                    </div>
                  </div>
                </div>

                {/* Répartition des pots */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="text-2xl mr-2">🪣</span>
                    Répartition Pots
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(detailedCalc.paintCans).map(([size, count]) => (
                      count > 0 && (
                        <div key={size} className="flex justify-between items-center">
                          <span className="text-white/80">Pots {size}:</span>
                          <span className="text-yellow-400 font-bold">{count}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              </div>

              {/* Conseils professionnels détaillés */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="text-2xl mr-2">💡</span>
                    Conseils Techniques
                  </h3>
                  <div className="space-y-3 text-white/90">
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Préparez la surface : ponçage, dépoussiérage, primaire si nécessaire</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Appliquez la peinture par temps sec (15-25°C, humidité 70%)</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Respectez les temps de séchage entre les couches</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Utilisez des outils de qualité : rouleaux, pinceaux, bâches</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="text-2xl mr-2">💰</span>
                    Optimisation Budget
                  </h3>
                  <div className="space-y-3 text-white/90">
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Comparez les prix au litre, pas au pot</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Les gros pots (10L) sont souvent plus économiques</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Prévoyez 5-10% de surplus pour les retouches</span>
                    </div>
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      <span>Conservez un échantillon pour les futures retouches</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tableau de rendement par type */}
              <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="text-2xl mr-2">📋</span>
                  Rendements par Type de Peinture
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(paintRendements).map(([type, rendement]) => (
                    <div key={type} className="text-center p-3 bg-white/5 rounded-xl">
                      <div className="text-white/80 text-sm capitalize mb-1">
                        {type.replace('_', ' ')}
                      </div>
                      <div className="text-cyan-400 font-bold">
                        {rendement} m²/L
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section conseils généraux - toujours visible */}
        <div id="guide" className="max-w-7xl mx-auto mt-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-2xl">📚</span>
              </div>
              <h2 className="text-3xl font-bold text-white">
                Guide Complet de la Peinture
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Préparation */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="text-2xl mr-2">🔧</span>
                  Préparation
                </h3>
                <div className="space-y-3 text-white/90">
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Nettoyez la surface : savon, rinçage, séchage complet</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Poncez les aspérités et les anciennes peintures écaillées</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-red-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Appliquez un primaire sur les surfaces poreuses</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-pink-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Protégez les plinthes, prises et interrupteurs</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-rose-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Ventilez la pièce pendant et après les travaux</span>
                  </div>
                </div>
              </div>

              {/* Application */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="text-2xl mr-2">🎨</span>
                  Application
                </h3>
                <div className="space-y-3 text-white/90">
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Commencez par les angles avec un pinceau</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Appliquez en "W" puis remplissez avec le rouleau</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Maintenez une épaisseur constante</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Évitez les surcharges qui créent des coulures</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Travaillez par zones de 1m² maximum</span>
                  </div>
                </div>
              </div>

              {/* Finition */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="text-2xl mr-2">✨</span>
                  Finition
                </h3>
                <div className="space-y-3 text-white/90">
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Respectez les temps de séchage (2-4h entre couches)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Poncez légèrement entre les couches si nécessaire</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-violet-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Retirez les protections avant séchage complet</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-fuchsia-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Nettoyez les outils immédiatement après usage</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-2 h-2 bg-pink-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Conservez un échantillon pour les retouches</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Conseils par type de surface */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="text-2xl mr-2">🏠</span>
                Conseils par Type de Surface
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-4">Murs en Plâtre</h4>
                  <div className="space-y-2 text-white/90 text-sm">
                    <div>• Appliquez un primaire d'accrochage</div>
                    <div>• Utilisez une peinture microporeuse</div>
                    <div>• Évitez les surcharges d'eau</div>
                    <div>• Prévoyez 2-3 couches minimum</div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-4">Béton & Enduits</h4>
                  <div className="space-y-2 text-white/90 text-sm">
                    <div>• Attendez 28 jours après coulage</div>
                    <div>• Utilisez un primaire anti-alcalin</div>
                    <div>• Choisissez une peinture respirante</div>
                    <div>• Respectez les conditions météo</div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-4">Bois & Dérivés</h4>
                  <div className="space-y-2 text-white/90 text-sm">
                    <div>• Dépoussiérez et dégraissez</div>
                    <div>• Appliquez un primaire bois</div>
                    <div>• Utilisez une peinture adaptée</div>
                    <div>• Protégez des intempéries</div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-4">Métal & Plastique</h4>
                  <div className="space-y-2 text-white/90 text-sm">
                    <div>• Décapez la rouille si nécessaire</div>
                    <div>• Appliquez un primaire antirouille</div>
                    <div>• Choisissez une peinture métal</div>
                    <div>• Évitez l'humidité pendant séchage</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tableau des conditions optimales */}
            <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="text-2xl mr-2">🌡️</span>
                Conditions Optimales
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl mb-2">🌡️</div>
                  <div className="text-white font-bold mb-1">Température</div>
                  <div className="text-cyan-400 font-bold">15°C - 25°C</div>
                  <div className="text-white/70 text-sm mt-1">Idéal pour séchage</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">💧</div>
                  <div className="text-white font-bold mb-1">Humidité</div>
                  <div className="text-cyan-400 font-bold">&lt; 70%</div>
                  <div className="text-white/70 text-sm mt-1">Évite les problèmes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">💨</div>
                  <div className="text-white font-bold mb-1">Ventilation</div>
                  <div className="text-cyan-400 font-bold">Modérée</div>
                  <div className="text-white/70 text-sm mt-1">Sans courant d'air</div>
                </div>
              </div>
            </div>

            {/* Erreurs courantes */}
            <div className="mt-8 bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="text-2xl mr-2">⚠️</span>
                Erreurs à Éviter
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Peindre sur une surface humide</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Mélanger différents types de peinture</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Appliquer trop d'épaisseur</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Négliger la préparation</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Peindre par temps froid</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Utiliser des outils sales</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Oublier les temps de séchage</span>
                  </div>
                  <div className="flex items-start text-white/90">
                    <span className="text-red-400 mr-2">❌</span>
                    <span>Ne pas protéger les meubles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Sorti du conteneur pour prendre toute la largeur */}
      <footer className="relative z-20 mt-20 bg-gradient-to-r from-slate-800/40 via-blue-900/40 to-indigo-900/40 backdrop-blur-xl border-t border-white/30">
        <div className="w-full px-6 py-16">
          <div className="w-full">
              <div className="grid lg:grid-cols-5 gap-12">
                {/* Logo et description */}
                <div className="lg:col-span-2">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-3xl">🎨</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Paint Calc</h3>
                      <p className="text-white/70 font-medium">Calculateur Professionnel</p>
                    </div>
                  </div>
                  <p className="text-white/80 mb-6 text-lg leading-relaxed max-w-lg">
                    L'outil de référence pour calculer précisément la quantité de peinture nécessaire pour vos projets. 
                    Conçu pour les artisans et particuliers exigeants.
                  </p>
                  <div className="flex items-center space-x-3 text-white/70 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="font-medium">Sauvegarde locale sécurisée</span>
                  </div>
                </div>

                {/* Liens rapides */}
                <div>
                  <h4 className="text-xl font-bold text-white mb-6">Navigation</h4>
                  <ul className="space-y-4">
                    <li>
                      <a href="#calculateur" className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center group">
                        <div className="w-1 h-1 bg-cyan-400 rounded-full mr-3 group-hover:bg-white transition-colors"></div>
                        Calculateur
                      </a>
                    </li>
                    <li>
                      <a href="#guide" className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center group">
                        <div className="w-1 h-1 bg-cyan-400 rounded-full mr-3 group-hover:bg-white transition-colors"></div>
                        Guide Complet
                      </a>
                    </li>
                    <li>
                      <a href="#conseils" className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1 flex items-center group">
                        <div className="w-1 h-1 bg-cyan-400 rounded-full mr-3 group-hover:bg-white transition-colors"></div>
                        Conseils Pro
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Fonctionnalités */}
                <div>
                  <h4 className="text-xl font-bold text-white mb-6">Fonctionnalités</h4>
                  <ul className="space-y-4">
                    <li className="text-white/70 flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      Calculs précis
                    </li>
                    <li className="text-white/70 flex items-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      Conseils experts
                    </li>
                    <li className="text-white/70 flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      Gratuit 100%
                    </li>
                    <li className="text-white/70 flex items-center">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                      Sans inscription
                    </li>
                  </ul>
                </div>

                {/* Contact & Support */}
                <div>
                  <h4 className="text-xl font-bold text-white mb-6">Support</h4>
                  <div className="space-y-4">
                    <div className="text-white/70">
                      <div className="font-semibold text-white mb-2">Contact</div>
                      <a href="mailto:tristan.baldazzi@makemydesign.fr" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm break-all">
                        tristan.baldazzi@makemydesign.fr
                      </a>
                    </div>
                    <div className="text-white/70">
                      <div className="font-semibold text-white mb-1">Sécurité</div>
                      <div className="text-sm">Données locales uniquement</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Séparateur et copyright */}
              <div className="border-t border-white/20 mt-12 pt-8">
                <div className="flex flex-col lg:flex-row justify-between items-center">
                  <div className="text-white/60 mb-4 lg:mb-0">
                    <div className="text-sm">© 2025 Paint Calc. Tous droits réservés.</div>
                    <div className="text-xs mt-1">Outil développé pour la communauté des artisans et bricoleurs.</div>
                  </div>
                  <div className="flex items-center space-x-8 text-sm text-white/60">
                    <span>Développé avec passion</span>
                    <span>•</span>
                    <span>Made in France</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </footer>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
      </div>
    </>
  );
}
