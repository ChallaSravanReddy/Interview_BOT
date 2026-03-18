import React, { useState } from 'react';
import CreateInterview from './components/CreateInterview';
import QuestionCard from './components/QuestionCard';

function App() {
  const [session, setSession] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
      <header className="border-b border-slate-800/60 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              AI
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Interviewer Bot
            </h1>
          </div>
        </div>
      </header>
      
      <main className="max-w-3xl mx-auto px-6 py-12">
        {!session ? (
          <CreateInterview onStart={setSession} />
        ) : (
          <QuestionCard session={session} />
        )}
      </main>
    </div>
  );
}

export default App;
