
import React, { useState } from 'react';

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const Calculator: React.FC<CalculatorProps> = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleNumber = (num: string) => {
    setDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEq = equation + display;
      // Using simple eval for the calculator logic
      // In a production app, use a proper parser for safety
      const result = eval(fullEq.replace('×', '*').replace('÷', '/'));
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-72 glass shadow-2xl rounded-3xl z-[100] border border-slate-200 dark:border-slate-800 p-6 animate-in zoom-in duration-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 flex items-center">
          <i className="fa-solid fa-calculator mr-2 text-indigo-600"></i> Utility
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-rose-500 transition-colors">
          <i className="fa-solid fa-circle-xmark"></i>
        </button>
      </div>

      <div className="bg-slate-100 dark:bg-slate-900/80 rounded-2xl p-4 mb-4 text-right overflow-hidden border border-slate-200/50 dark:border-slate-700/50 shadow-inner">
        <div className="text-[10px] font-bold text-slate-400 h-4">{equation}</div>
        <div className="text-3xl font-black dark:text-white truncate">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {['C', '÷', '×', 'DEL'].map(btn => (
          <button 
            key={btn} 
            onClick={() => {
              if (btn === 'C') clear();
              else if (btn === 'DEL') setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
              else handleOperator(btn);
            }}
            className="h-12 rounded-xl flex items-center justify-center font-black text-xs transition-all bg-slate-50 dark:bg-slate-800 text-indigo-600 hover:bg-indigo-600 hover:text-white"
          >
            {btn}
          </button>
        ))}
        {['7', '8', '9', '-'].map(btn => (
          <button 
            key={btn} 
            onClick={() => isNaN(Number(btn)) ? handleOperator(btn) : handleNumber(btn)}
            className="h-12 rounded-xl flex items-center justify-center font-black text-sm transition-all bg-white dark:bg-slate-800/50 dark:text-white border border-slate-100 dark:border-slate-700 hover:border-indigo-500"
          >
            {btn}
          </button>
        ))}
        {['4', '5', '6', '+'].map(btn => (
          <button 
            key={btn} 
            onClick={() => isNaN(Number(btn)) ? handleOperator(btn) : handleNumber(btn)}
            className="h-12 rounded-xl flex items-center justify-center font-black text-sm transition-all bg-white dark:bg-slate-800/50 dark:text-white border border-slate-100 dark:border-slate-700 hover:border-indigo-500"
          >
            {btn}
          </button>
        ))}
        <div className="col-span-3 grid grid-cols-3 gap-3">
          {['1', '2', '3', '0', '.'].map(btn => (
            <button 
              key={btn} 
              onClick={() => handleNumber(btn)}
              className={`h-12 rounded-xl flex items-center justify-center font-black text-sm transition-all bg-white dark:bg-slate-800/50 dark:text-white border border-slate-100 dark:border-slate-700 hover:border-indigo-500 ${btn === '0' ? 'col-span-2' : ''}`}
            >
              {btn}
            </button>
          ))}
        </div>
        <button 
          onClick={calculate}
          className="h-full rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all"
        >
          =
        </button>
      </div>
    </div>
  );
};

export default Calculator;
