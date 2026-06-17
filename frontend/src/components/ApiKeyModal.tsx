import React, { useState, useEffect } from 'react';
import { Key, ShieldCheck, X } from 'lucide-react';

interface ApiKeyModalProps {
  onKeySaved: () => void;
  isOpen: boolean;
  onClose: () => void;
  forceShow?: boolean;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onKeySaved, isOpen, onClose, forceShow }) => {
  const [apiKey, setApiKey] = useState('');
  
  useEffect(() => {
    const savedKey = localStorage.getItem('groqApiKey');
    if (savedKey) setApiKey(savedKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('groqApiKey', apiKey.trim());
      onKeySaved();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-surface border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-5 border-b border-border">
          <h2 className="text-xl font-bold text-textMain flex items-center gap-2">
            <Key className="h-5 w-5 text-primary" />
            Groq API Integration
          </h2>
          {!forceShow && (
            <button onClick={onClose} className="text-textMuted hover:text-textMain transition-colors">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        
        <form onSubmit={handleSave} className="p-5">
          <p className="text-sm text-textMuted mb-4 leading-relaxed">
            CyberLog Analyzer uses the Groq API (llama-3.3-70b-versatile) to provide advanced, AI-powered security assessments. 
            Your key is stored locally in your browser.
          </p>
          
          <div className="mb-5">
            <label htmlFor="apiKey" className="block text-sm font-medium text-textMain mb-1.5 flex justify-between items-center">
              <span>Groq API Key</span>
              <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                Get free key here
              </a>
            </label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full bg-background border border-border rounded-md px-3 py-2 text-textMain placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          
          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primaryHover text-white font-medium py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              Save & Continue
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-surfaceHover hover:bg-border text-textMain font-medium py-2 px-4 rounded-md transition-colors text-sm"
            >
              Continue without AI (Basic Mode)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
