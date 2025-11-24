import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QUIZ_DATA } from '../constants';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

export const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleOptionClick = (index: number) => {
    if (showExplanation) return; 
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === QUIZ_DATA[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < QUIZ_DATA.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowExplanation(false);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl shadow-lg border border-slate-100">
        <h3 className="text-3xl font-bold text-slate-800 mb-4">Resultats</h3>
        <div className="text-6xl font-bold text-indigo-600 mb-4">{score} / {QUIZ_DATA.length}</div>
        <p className="text-slate-600 mb-8">
          {score === QUIZ_DATA.length ? 'Excel·lent! Ets un expert en psicoanàlisi.' : 'Bona feina! Segueix repassant per dominar els conceptes.'}
        </p>
        <button 
          onClick={restartQuiz}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
        >
          <RefreshCw size={20} /> Tornar a començar
        </button>
      </div>
    );
  }

  const question = QUIZ_DATA[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center text-sm font-medium text-slate-500">
        <span>Pregunta {currentQuestion + 1} de {QUIZ_DATA.length}</span>
        <span>Puntuació: {score}</span>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-100"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-6">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            let itemClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex justify-between items-center ";
            
            if (showExplanation) {
              if (index === question.correctIndex) {
                itemClass += "border-green-500 bg-green-50 text-green-800";
              } else if (index === selectedOption) {
                itemClass += "border-red-500 bg-red-50 text-red-800";
              } else {
                itemClass += "border-slate-100 text-slate-400 opacity-60";
              }
            } else {
              itemClass += "border-slate-100 hover:border-indigo-300 hover:bg-slate-50 text-slate-700";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={showExplanation}
                className={itemClass}
              >
                <span>{option}</span>
                {showExplanation && index === question.correctIndex && <CheckCircle size={20} className="text-green-600" />}
                {showExplanation && index === selectedOption && index !== question.correctIndex && <XCircle size={20} className="text-red-600" />}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200"
          >
            <p className="text-slate-700">
              <span className="font-bold text-indigo-600">Explicació: </span>
              {question.explanation}
            </p>
            <div className="mt-4 text-right">
              <button 
                onClick={nextQuestion}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                {currentQuestion < QUIZ_DATA.length - 1 ? 'Següent' : 'Finalitzar'}
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};