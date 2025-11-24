import { QuizQuestion, Archetype, PsychStage, DefenseMechanism } from './types';

export const PSYCH_STAGES: PsychStage[] = [
  { 
    stage: "Oral", 
    description: "Centrada en la boca (nutrició).", 
    conflict: "Dependència vs. Independència.",
    adultExample: "Fumar, menjar en excés per ansietat o mossegar-se les ungles (cerca de confort oral)."
  },
  { 
    stage: "Anal", 
    description: "Control d'esfínters.", 
    conflict: "Control vs. Caos.",
    adultExample: "Obsessió per l'ordre i la neteja (retentiu) o desorganització extrema (expulsiu)."
  },
  { 
    stage: "Fàl·lica", 
    description: "Descobriment de la diferència sexual.", 
    conflict: "Complex d'Èdip/Electra.",
    adultExample: "Dificultats amb l'autoritat o recerca constant d'aprovació/seducció."
  },
  { 
    stage: "Latència", 
    description: "Calma relativa, desenvolupament social.", 
    conflict: "Desenvolupament d'habilitats.",
    adultExample: "Generalment no crea fixació, és l'etapa d'aprenentatge escolar i amistat."
  },
  { 
    stage: "Genital", 
    description: "Maduresa sexual.", 
    conflict: "Relacions madures.",
    adultExample: "Capacitat d'equilibrar l'amor i el treball de manera saludable."
  }
];

export const ARCHETYPES: Archetype[] = [
  { 
    name: "L'Heroi", 
    description: "Patró universal que supera obstacles. Representa la lluita i el triomf.", 
    icon: "shield", 
    color: "bg-blue-100 text-blue-800",
    example: "Harry Potter o Katniss Everdeen: Inicien un viatge, s'enfronten a la foscor i tornen transformats."
  },
  { 
    name: "L'Ombra", 
    description: "La part de nosaltres que sovint rebutgem, conté veritats essencials i aspectes foscos.", 
    icon: "moon", 
    color: "bg-gray-800 text-gray-100",
    example: "Darth Vader (l'ombra d'Anakin) o quan projectem el nostre odi sobre un 'enemic' a les xarxes socials."
  },
  { 
    name: "L'Ànima/Ànimus", 
    description: "La imatge interna del sexe oposat en la psique. Connexió emocional.", 
    icon: "heart", 
    color: "bg-pink-100 text-pink-800",
    example: "La figura de la 'guia' o 'inspiració' en pel·lícules romàntiques, que completa al protagonista."
  }
];

export const DEFENSE_MECHANISMS: DefenseMechanism[] = [
  {
    name: "Racionalització",
    description: "Justificar comportaments o fracassos amb raons lògiques però falses per evitar la veritat dolorosa.",
    example: "Suspendre un examen i dir: 'El professor em té mania' en lloc d'admetre que no has estudiat."
  },
  {
    name: "Desplaçament",
    description: "Redirigir un impuls (normalment agressió) cap a un objectiu més segur.",
    example: "Tenen una discussió amb els pares i, en lloc de contestar-los, vas a la teva habitació i dones un cop de porta o crides al teu germà petit."
  },
  {
    name: "Projecció",
    description: "Atribuir els teus propis desitjos o defectes inacceptables a una altra persona.",
    example: "Acusar la teva parella de ser gelosa quan en realitat ets tu qui se sent insegur/a."
  },
  {
    name: "Sublimació",
    description: "Canalitzar impulsos inacceptables cap a activitats socialment productives.",
    example: "Tenir molta ràbia acumulada i apuntar-se a boxa o escriure cançons agressives (art) en lloc de barallar-se al carrer."
  }
];

export const QUIZ_DATA: QuizQuestion[] = [
  {
    id: 1,
    question: "Quin component de la ment opera sota el 'principi del plaer'?",
    options: ["El Jo", "L'Allò", "El Superjò", "L'Inconscient Col·lectiu"],
    correctIndex: 1,
    explanation: "L'Allò és la part més primitiva, busca satisfacció immediata (fam, sexe, agressió)."
  },
  {
    id: 2,
    question: "Segons Jung, què és l'Inconscient Col·lectiu?",
    options: ["Records reprimits de la infància", "Un dipòsit de coneixement compartit per tota la humanitat", "La part conscient que pren decisions", "Els somnis personals"],
    correctIndex: 1,
    explanation: "Jung creia que tots compartim una base comuna d'imatges i patrons (arquetips) heretats."
  },
  {
    id: 3,
    question: "Quina és la funció principal del Jo (Ego)?",
    options: ["Jutjar moralment les accions", "Satisfer impulsos immediatament", "Mediar entre l'Allò, el Superjò i la realitat", "Generar somnis lúcids"],
    correctIndex: 2,
    explanation: "El Jo opera sota el principi de realitat, equilibrant els desitjos impulsius amb les normes morals."
  },
  {
    id: 4,
    question: "Què són l'Eros i el Thanatos?",
    options: ["Arquetips de Jung", "Etapes psicosexuals", "Pulsions de vida i de mort", "Mecanismes de defensa"],
    correctIndex: 2,
    explanation: "Freud va dividir les pulsions en Eros (vida/creativitat) i Thanatos (mort/agressivitat)."
  }
];