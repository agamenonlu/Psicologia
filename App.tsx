import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { StructureMind } from './components/StructureMind';
import { Comparison } from './components/Comparison';
import { Quiz } from './components/Quiz';
import { Section } from './types';
import { PSYCH_STAGES, ARCHETYPES, DEFENSE_MECHANISMS } from './constants';
import { ArrowRight, BookOpen, Layers, Fingerprint, Smartphone, ShieldCheck, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('intro');

  // Simple scroll to top on section change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const renderSection = () => {
    switch (activeSection) {
      case 'intro':
        return (
          <div className="space-y-12">
            <div className="text-center py-10 md:py-20 bg-gradient-to-b from-indigo-50 to-white rounded-3xl border border-indigo-50">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-serif tracking-tight">
                La Psicoanàlisi
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed px-4">
                Un viatge a les profunditats de la ment humana a través de les idees revolucionàries de 
                <span className="font-bold text-indigo-600"> Sigmund Freud</span> i 
                <span className="font-bold text-amber-600"> Carl Jung</span>.
              </p>
              <button 
                onClick={() => setActiveSection('freud_structure')}
                className="mt-8 px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105 inline-flex items-center gap-2"
              >
                Començar l'Exploració <ArrowRight size={20} />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <Layers className="text-indigo-500 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Estructura Mental</h3>
                <p className="text-slate-600">L'Allò, el Jo i el Superjò. Com es prenen les decisions i es gestionen els conflictes interns.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <BookOpen className="text-teal-500 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Inconscient</h3>
                <p className="text-slate-600">La part submergida de l'iceberg. Desitjos reprimits, somnis i mecanismes de defensa.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <Fingerprint className="text-amber-500 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Arquetips</h3>
                <p className="text-slate-600">La visió de Jung sobre els patrons universals i l'inconscient col·lectiu.</p>
              </div>
            </div>
          </div>
        );
      
      case 'freud_structure':
        return <StructureMind />;

      case 'freud_dynamics':
        return (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-8 rounded-3xl relative overflow-hidden shadow-xl">
               <div className="relative z-10 max-w-3xl">
                 <h2 className="text-3xl font-bold font-serif mb-4">L'Iceberg de la Ment</h2>
                 <p className="text-blue-100 mb-8 text-lg">
                   Freud creia que la ment és com un iceberg: només veiem una petita part (el conscient), mentre que la major part (l'inconscient) roman oculta però governa el nostre comportament.
                 </p>
                 <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm">
                        <div className="w-24 font-bold text-blue-200">Conscient</div>
                        <div className="flex-1">Pensaments actuals. <span className="italic opacity-80">Ex: Estar llegint aquesta frase.</span></div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
                        <div className="w-24 font-bold text-blue-200">Preconscient</div>
                        <div className="flex-1">Records accessibles. <span className="italic opacity-80">Ex: Què vas sopar ahir? (Ara ho recordes, abans no hi pensaves).</span></div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-black/30 rounded-lg border border-white/5 backdrop-blur-sm">
                        <div className="w-24 font-bold text-blue-200">Inconscient</div>
                        <div className="flex-1">Desitjos reprimits, traumes. <span className="italic opacity-80">Ex: Tenir por als gossos per un incident oblidat de la infància.</span></div>
                    </div>
                 </div>
               </div>
               <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
            </div>

            {/* Mecanismes de Defensa */}
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="text-indigo-600" size={32} />
                    <h3 className="text-2xl font-bold text-slate-800 font-serif">Mecanismes de Defensa: La protecció del Jo</h3>
                </div>
                <p className="text-slate-600">
                    Quan l'ansietat o el conflicte entre l'Allò i el Superjò és massa fort, el Jo utilitza estratègies inconscients per protegir-se.
                    Segur que reconeixes aquests comportaments a l'institut:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                    {DEFENSE_MECHANISMS.map((mechanism, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                            <h4 className="font-bold text-indigo-700 text-lg mb-2">{mechanism.name}</h4>
                            <p className="text-slate-600 text-sm mb-4">{mechanism.description}</p>
                            <div className="bg-indigo-50 p-3 rounded-lg text-sm text-indigo-900 italic border border-indigo-100">
                                <strong>Cas real: </strong>{mechanism.example}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 font-serif text-center">Etapes Psicosexuals i Fixacions Adultes</h3>
                <p className="text-center text-slate-500 mb-8 max-w-2xl mx-auto">
                    Freud creia que si no superem bé una etapa, ens quedem "fixats" en ella, afectant la nostra personalitat adulta.
                </p>
                <div className="space-y-4">
                    {PSYCH_STAGES.map((stage, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row gap-4 p-5 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
                            <div className="md:w-1/4">
                                <div className="font-bold text-indigo-600 text-xl">{stage.stage}</div>
                                <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{stage.conflict}</div>
                            </div>
                            <div className="md:w-3/4 space-y-2">
                                <p className="text-slate-800">{stage.description}</p>
                                <p className="text-sm text-slate-500 bg-slate-100 p-2 rounded inline-block">
                                    <span className="font-semibold text-slate-700">Conseqüència adulta:</span> {stage.adultExample}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        );

      case 'jung':
        return (
          <div className="space-y-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-amber-900 mb-4 font-serif">La Psicologia Analítica</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Carl Jung va expandir la idea de l'inconscient. Va introduir conceptes que veiem cada dia en el cinema, la literatura i fins i tot a Instagram.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {ARCHETYPES.map((arch, idx) => (
                    <div key={idx} className={`${arch.color} p-6 rounded-2xl relative overflow-hidden transition-transform hover:-translate-y-1 shadow-sm`}>
                        <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                             {arch.name}
                        </h3>
                        <p className="opacity-90 leading-relaxed mb-4 text-sm">
                            {arch.description}
                        </p>
                        <div className="bg-white/40 p-3 rounded-lg backdrop-blur-sm">
                            <p className="text-xs font-bold uppercase tracking-wide opacity-70 mb-1">A la cultura pop:</p>
                            <p className="text-sm font-medium">{arch.example}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* La Persona (The Mask) - New Section relevant for teens */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                        <Smartphone className="text-pink-500" size={28} />
                        <h3 className="text-2xl font-bold text-slate-800 font-serif">Arquetip: La Persona (La Màscara)</h3>
                    </div>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                        És la cara que mostrem al món per adaptar-nos i ser acceptats. No és el nostre veritable Jo, sinó un rol que interpretem.
                    </p>
                    <div className="bg-pink-50 border border-pink-100 p-4 rounded-xl">
                        <h4 className="font-bold text-pink-800 text-sm mb-1">Exemple actual: Xarxes Socials</h4>
                        <p className="text-pink-900/80 text-sm">
                            El teu perfil d'Instagram o TikTok és la teva "Persona". Mostres la millor versió, els èxits i els filtres, amagant les teves inseguretats reals (Ombra). El problema sorgeix quan creus que tu <em>ets</em> el teu perfil.
                        </p>
                    </div>
                </div>
                <div className="w-full md:w-1/3 flex justify-center opacity-80">
                     <div className="relative w-32 h-40 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-slate-300">
                        <span className="z-10 font-bold text-slate-400">Jo Real</span>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-pink-400 to-indigo-400 opacity-90 translate-x-4 -translate-y-2 rounded-full mix-blend-multiply transition-transform hover:translate-x-8"></div>
                     </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-100 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-amber-900 mb-4 font-serif">El Procés d'Individuació</h3>
                    <p className="text-slate-700 mb-4">
                        És el camí cap a la maduresa psicològica. Per a Jung, l'objectiu de la vida és integrar totes les parts (les bones i les dolentes) per ser una persona completa.
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 bg-white/60 p-3 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold">1</div>
                            <p className="text-sm text-amber-900">Reconèixer l'Ombra (acceptar els teus defectes).</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white/60 p-3 rounded-lg">
                             <div className="w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold">2</div>
                            <p className="text-sm text-amber-900">No deixar-se dominar per la Màscara (ser autèntic).</p>
                        </div>
                    </div>
                    <blockquote className="mt-6 border-l-4 border-amber-400 pl-4 italic text-slate-600 text-sm">
                        "La plenitud no consisteix en el perfeccionament, sinó en l'acceptació de qui som."
                    </blockquote>
                </div>
                <div className="w-full md:w-1/3 flex justify-center">
                    <BrainCircuit size={120} className="text-amber-300" />
                </div>
            </div>
          </div>
        );

      case 'comparison':
        return <Comparison />;

      case 'quiz':
        return <Quiz />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navigation currentSection={activeSection} setSection={setActiveSection} />
      
      <main className="flex-grow w-full max-w-5xl mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4">
          <p className="mb-2 text-slate-200 font-serif">Psicoanàlisi: Freud i Jung</p>
          <p className="text-sm">Material didàctic per a Batxillerat. Basat en els textos proporcionats.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;