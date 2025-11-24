import React from 'react';
import { motion } from 'framer-motion';
import { User, Users, BrainCircuit, Lightbulb } from 'lucide-react';

export const Comparison: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4 font-serif">Freud vs. Jung</h2>
        <p className="text-slate-600 max-w-3xl mx-auto">
          Tot i que Jung va ser deixeble de Freud, van divergir en punts clau. Mentre Freud se centrava en el passat i la repressió sexual, Jung mirava cap al futur i la integració espiritual.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        {/* Freud Column */}
        <motion.div variants={item} className="bg-blue-50 rounded-2xl p-6 border border-blue-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <User size={120} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-3">
                <BrainCircuit /> Sigmund Freud
            </h3>
            
            <ul className="space-y-4">
                <li className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                    <strong className="block text-blue-800 mb-1">Focus Principal</strong>
                    <span className="text-slate-600">L'Inconscient Personal (desitjos reprimits, traumes infantils).</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                    <strong className="block text-blue-800 mb-1">Motor de la Conducta</strong>
                    <span className="text-slate-600">Pulsions biològiques (Sexe i Agressió).</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                    <strong className="block text-blue-800 mb-1">Objectiu Terapèutic</strong>
                    <span className="text-slate-600">Fer conscient l'inconscient (alliberar traumes).</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                    <strong className="block text-blue-800 mb-1">Cita Clau</strong>
                    <span className="text-slate-600 italic">"El jo no és amo de la seva pròpia casa."</span>
                </li>
            </ul>
        </motion.div>

        {/* Jung Column */}
        <motion.div variants={item} className="bg-amber-50 rounded-2xl p-6 border border-amber-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Users size={120} />
            </div>
            <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-3">
                <Lightbulb /> Carl Jung
            </h3>
            
            <ul className="space-y-4">
                <li className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                    <strong className="block text-amber-800 mb-1">Focus Principal</strong>
                    <span className="text-slate-600">L'Inconscient Col·lectiu (arquetips universals, història humana).</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                    <strong className="block text-amber-800 mb-1">Motor de la Conducta</strong>
                    <span className="text-slate-600">Autorealització i creixement espiritual (Individuació).</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                    <strong className="block text-amber-800 mb-1">Objectiu Terapèutic</strong>
                    <span className="text-slate-600">Integrar els oposats (Llum/Ombra) per ser complet.</span>
                </li>
                <li className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                    <strong className="block text-amber-800 mb-1">Cita Clau</strong>
                    <span className="text-slate-600 italic">"Només el que acceptem dins nostre ens pot fer lliures."</span>
                </li>
            </ul>
        </motion.div>
      </motion.div>
    </div>
  );
};