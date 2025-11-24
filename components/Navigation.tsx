import React from 'react';
import { Section } from '../types';
import { Brain, Users, Activity, Scale, CheckCircle } from 'lucide-react';

interface NavigationProps {
  currentSection: Section;
  setSection: (section: Section) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentSection, setSection }) => {
  const navItems = [
    { id: 'intro', label: 'Inici', icon: <Brain size={18} /> },
    { id: 'freud_structure', label: 'Estructura (Freud)', icon: <Scale size={18} /> },
    { id: 'freud_dynamics', label: 'Dinàmiques', icon: <Activity size={18} /> },
    { id: 'jung', label: 'Carl Jung', icon: <Users size={18} /> },
    { id: 'comparison', label: 'Comparació', icon: <Activity size={18} /> }, // Reusing icon for simplicity
    { id: 'quiz', label: 'Test', icon: <CheckCircle size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm overflow-x-auto">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex space-x-1 md:space-x-4 py-3 min-w-max">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id as Section)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                currentSection === item.id
                  ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};