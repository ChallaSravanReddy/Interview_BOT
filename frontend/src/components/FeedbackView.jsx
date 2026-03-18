import React from 'react';
import { ArrowRight, CheckCircle2, XCircle, Trophy } from 'lucide-react';

const FeedbackView = ({ feedback, onNext }) => {
  const getScoreColor = (score) => {
    if (score >= 8) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (score >= 5) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-red-400 bg-red-400/10 border-red-400/20';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-8 border-b border-slate-800/60 bg-slate-800/30 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-1">Evaluation Complete</h3>
          <p className="text-slate-400">Here is the detailed feedback for your answer.</p>
        </div>
        <div className={`flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 ${getScoreColor(feedback.score)} shadow-lg`}>
          <span className="text-3xl font-bold">{feedback.score}</span>
          <span className="text-xs uppercase tracking-wider opacity-70">/ 10</span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6 shadow-inner">
            <h4 className="flex items-center gap-2 text-emerald-400 font-semibold mb-4 text-sm uppercase tracking-wider">
              <CheckCircle2 className="w-5 h-5" />
              Strengths
            </h4>
            <ul className="space-y-3">
              {feedback.strengths.map((str, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 shadow-inner">
            <h4 className="flex items-center gap-2 text-red-400 font-semibold mb-4 text-sm uppercase tracking-wider">
              <XCircle className="w-5 h-5" />
              Areas for Improvement
            </h4>
            <ul className="space-y-3">
              {feedback.weaknesses.map((wk, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>{wk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-6 shadow-inner">
          <h4 className="flex items-center gap-2 text-indigo-400 font-semibold mb-3 text-sm uppercase tracking-wider">
            <Trophy className="w-5 h-5" />
            Ideal Answer Idea
          </h4>
          <p className="text-slate-300 leading-relaxed italic border-l-2 border-indigo-500/30 pl-4 py-1">
            "{feedback.ideal_answer}"
          </p>
        </div>

        <button
          onClick={onNext}
          className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all mt-4 border border-slate-700 shadow-lg"
        >
          Next Question <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FeedbackView;
