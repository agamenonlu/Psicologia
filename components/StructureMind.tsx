import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Baby, Shield, Scale, Lightbulb } from 'lucide-react';

export const StructureMind: React.FC = () => {
  const [activePart, setActivePart] = useState<'id' | 'ego' | 'superego'>('ego');

  const content = {
    id: {
      title: "L'Allò (Ello)",
      subtitle: "Principi del Plaer",
      icon: <Baby size={48} className="text-red-500" />,
      color: "bg-red-50 border-red-200",
      text: "És la part més primitiva. Busca la satisfacció immediata. No entén de conseqüències, lògica o temps. És la veu que diu 'Ho vull ARA'.",
      example: "Estàs estudiant per a la Selectivitat, però l'Allò et crida: 'Deixa els llibres! Vés a Instagram! Surt de festa! Dorm!'",
      meta: "Impuls Inconscient"
    },
    ego: {
      title: "El Jo (Yo)",
      subtitle: "Principi de Realitat",
      icon: <Scale size={48} className="text-indigo-500" />,
      color: "bg-indigo-50 border-indigo-200",
      text: "El mediador. Avalua la situació real. Intenta satisfer l'Allò però sense ficar-se en problemes amb el món extern o el Superjò.",
      example: "El Jo decideix: 'D'acord, sortiré 30 minuts a fer un descans, però després tornaré a estudiar per no suspendre.'",
      meta: "Executiu de la personalitat"
    },
    superego: {
      title: "El Superjò (Superyó)",
      subtitle: "Principi de Moralitat",
      icon: <Shield size={48} className="text-emerald-500" />,
      color: "bg-emerald-50 border-emerald-200",
      text: "La veu de la consciència (culpabilitat) i l'ideal del Jo (orgull). Representa les normes interioritzades dels pares i la societat.",
      example: "El Superjò et diu: 'És irresponsable descansar. Hauries d'estar estudiant cada minut. Si suspens, decebràs a tothom.'",
      meta: "Jutge intern"
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">L'Estructura de la Personalitat</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
            Imagina un conflicte intern davant d'un examen important. Fes clic a cada part per veure quin paper juga.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch h-full">
        {/* Interactive Diagram */}
        <div className="flex-1 flex flex-col gap-4">
            <button 
                onClick={() => setActivePart('superego')}
                className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 ${activePart === 'superego' ? 'border-emerald-500 bg-emerald-50 shadow-lg scale-105' : 'border-slate-200 hover:border-emerald-300 bg-white'}`}
            >
                <div className="p-3 bg-emerald-100 rounded-full text-emerald-600"><Shield /></div>
                <div className="text-left">
                    <h3 className="font-bold text-lg">Superjò</h3>
                    <p className="text-xs text-slate-500">El "Deure"</p>
                </div>
            </button>

            <button 
                onClick={() => setActivePart('ego')}
                className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 ${activePart === 'ego' ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105' : 'border-slate-200 hover:border-indigo-300 bg-white'}`}
            >
                <div className="p-3 bg-indigo-100 rounded-full text-indigo-600"><Scale /></div>
                <div className="text-left">
                    <h3 className="font-bold text-lg">El Jo</h3>
                    <p className="text-xs text-slate-500">La Decisió</p>
                </div>
            </button>

            <button 
                onClick={() => setActivePart('id')}
                className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 ${activePart === 'id' ? 'border-red-500 bg-red-50 shadow-lg scale-105' : 'border-slate-200 hover:border-red-300 bg-white'}`}
            >
                <div className="p-3 bg-red-100 rounded-full text-red-600"><Baby /></div>
                <div className="text-left">
                    <h3 className="font-bold text-lg">L'Allò</h3>
                    <p className="text-xs text-slate-500">El Desig</p>
                </div>
            </button>
        </div>

        {/* Detail View */}
        <div className="flex-[1.5]">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activePart}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`h-full rounded-2xl p-8 border ${content[activePart].color}`}
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-2xl font-serif font-bold text-slate-900">{content[activePart].title}</h3>
                            <span className="inline-block px-3 py-1 mt-2 rounded-full bg-white text-xs font-bold uppercase tracking-wide border border-current opacity-70">
                                {content[activePart].subtitle}
                            </span>
                        </div>
                        {content[activePart].icon}
                    </div>
                    
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-bold text-slate-800 mb-2">Naturalesa i Funció</h4>
                            <p className="text-slate-700 leading-relaxed">{content[activePart].text}</p>
                        </div>
                        
                        <div className="bg-white/60 p-4 rounded-lg border border-black/5">
                            <h4 className="font-bold text-slate-800 mb-2 text-sm flex items-center gap-2">
                                <Lightbulb size={16} />
                                Cas Pràctic: Època d'Exàmens
                            </h4>
                            <p className="text-slate-700 italic">"{content[activePart].example}"</p>
                        </div>

                        <div className="pt-4 border-t border-black/5">
                             <p className="text-sm text-slate-500">
                                <strong>Localització:</strong> {activePart === 'id' ? 'Totalment Inconscient' : activePart === 'superego' ? 'Majorment Inconscient' : 'Conscient i Inconscient'}
                             </p>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};