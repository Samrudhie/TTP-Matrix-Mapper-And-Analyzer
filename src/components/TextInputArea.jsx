import React, { useState } from 'react';
import { ShieldAlert, Play, Cpu } from 'lucide-react';

export const TextInputArea = ({ onAnalyze }) => {
  const [text, setText] = useState('');

  const handleAnalyze = () => {
    onAnalyze(text);
  };

  return (
    <div className="input-section">
      <div className="input-header">
        <h3><Cpu size={14} className="purple-glow" /> Analysis Engine</h3>
      </div>
      
      <textarea
        className="vector-textarea"
        placeholder="Paste a threat report to identify TTPs using our semantic NLP engine..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <div className="input-footer">
        <button className="analyze-btn" onClick={handleAnalyze}>
          <Play size={14} fill="currentColor" /> Run Mapper
        </button>
      </div>
    </div>
  );
};
