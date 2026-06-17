import React from 'react';
import { Github, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-textMuted text-sm">
          <Shield className="h-4 w-4 text-primary" />
          <span>CyberLog Analyzer — For defensive security research only.</span>
        </div>
        <div className="flex items-center gap-5 text-sm text-textMuted">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-slow"></span>
            Powered by Groq AI
          </span>
          <a
            href="https://github.com/sohamindia123/CyberLog-Analyser"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-textMain transition-colors"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
