import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AudioRecorder from './AudioRecorder';
import FeedbackView from './FeedbackView';
import { RefreshCw, MessageSquare } from 'lucide-react';

const QuestionCard = ({ session }) => {
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const [textAnswer, setTextAnswer] = useState('');

  useEffect(() => {
    generateNextQuestion();
  }, [session.sessionId]);

  const generateNextQuestion = async () => {
    setLoading(true);
    setFeedback(null);
    setTextAnswer('');
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/question', { session_id: session.sessionId });
      setQuestion(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate question (backend offline?)");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (answerVal) => {
    setIsAnswering(true);
    const finalAnswer = typeof answerVal === 'string' ? answerVal : textAnswer;
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/answer', {
        question_id: question.question_id,
        answer_text: finalAnswer
      });
      setFeedback(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to evaluate answer");
    } finally {
      setIsAnswering(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 space-y-4">
      <RefreshCw className="w-8 h-8 animate-spin text-indigo-500" />
      <p className="text-slate-400 font-medium animate-pulse">Generating your next question...</p>
    </div>
  );

  if (feedback) return (
    <FeedbackView feedback={feedback} onNext={generateNextQuestion} />
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-8 border-b border-slate-800/60 bg-slate-800/30">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {session.role}
          </span>
          <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {session.difficulty}
          </span>
        </div>
        <h3 className="text-2xl font-bold leading-relaxed">{question?.text}</h3>
      </div>

      <div className="p-8 space-y-8">
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            Your Answer
          </h4>
          
          <textarea
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all min-h-[150px] resize-y mb-4"
            placeholder="Type your answer here..."
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
          />

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => submitAnswer(textAnswer)}
              disabled={isAnswering || !textAnswer.trim()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-1/2"
            >
              {isAnswering ? 'Evaluating...' : 'Submit Text'}
            </button>
            <span className="text-slate-500 font-medium hidden sm:block">OR</span>
            <div className="w-full sm:w-1/2">
              <AudioRecorder onSubmit={(transcribedText) => {
                setTextAnswer(transcribedText);
                submitAnswer(transcribedText);
              }} disabled={isAnswering} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
