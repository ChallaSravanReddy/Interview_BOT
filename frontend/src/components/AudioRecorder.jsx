import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import axios from 'axios';

const AudioRecorder = ({ onSubmit, disabled }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setIsTranscribing(true);
        try {
          // Send to backend for Whisper transcription
          const formData = new FormData();
          formData.append('file', audioBlob, 'recording.webm');
          
          const res = await axios.post('http://127.0.0.1:8000/api/transcribe', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });
          
          onSubmit(res.data.text);
        } catch (err) {
          console.error(err);
          alert('Transcription failed');
        } finally {
          setIsTranscribing(false);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error(err);
      alert('Microphone access denied or not available');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  if (isTranscribing) {
    return (
      <button disabled className="px-6 py-3 bg-indigo-500/20 text-indigo-300 font-semibold rounded-xl flex items-center justify-center gap-2 w-full whitespace-nowrap">
        <Loader2 className="w-5 h-5 animate-spin" /> Transcribing...
      </button>
    );
  }

  return isRecording ? (
    <button
      onClick={stopRecording}
      className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-500 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all w-full whitespace-nowrap animate-pulse"
    >
      <Square className="w-5 h-5 fill-current" /> Stop Recording
    </button>
  ) : (
    <button
      onClick={startRecording}
      disabled={disabled}
      className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all w-full whitespace-nowrap disabled:opacity-50 border border-slate-700 hover:border-slate-600"
    >
      <Mic className="w-5 h-5 text-indigo-400" /> Voice Answer
    </button>
  );
};

export default AudioRecorder;
