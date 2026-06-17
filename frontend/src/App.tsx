import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { SummaryCards } from './components/SummaryCards';
import { Charts } from './components/Charts';
import { LogTable } from './components/LogTable';
import { SecurityPanel } from './components/SecurityPanel';
import { uploadLogFile, loadSampleLog } from './services/api';
import type { AnalysisResponse } from './types';
import { ApiKeyModal } from './components/ApiKeyModal';
import { Shield, LayoutDashboard, RefreshCw, Key } from 'lucide-react';

function App() {
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  React.useEffect(() => {
    if (!localStorage.getItem('groqApiKey')) {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    const result = await uploadLogFile(file);
    setData(result);
  };

  const handleLoadSample = async (type: 'normal_activity' | 'brute_force' | 'mixed_activity') => {
    const result = await loadSampleLog(type);
    setData(result);
  };

  const handleReset = () => {
    setData(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg border border-primary/20">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-textMain tracking-tight">CyberLog Analyzer</h1>
              <p className="text-xs text-textMuted font-mono">SOC Monitoring Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-textMuted hover:text-textMain bg-background border border-border rounded-md hover:bg-surfaceHover transition-colors"
              title="Groq API Key Settings"
            >
              <Key className="h-4 w-4" />
              API Key
            </button>
            {data && (
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-textMuted hover:text-textMain bg-background border border-border rounded-md hover:bg-surfaceHover transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                New Analysis
              </button>
            )}
          </div>
        </div>
      </header>

      <ApiKeyModal 
        isOpen={isApiKeyModalOpen} 
        onClose={() => setIsApiKeyModalOpen(false)} 
        onKeySaved={() => {}}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {!data ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="mb-10 text-center">
              <div className="inline-flex items-center justify-center p-4 bg-surface border border-border rounded-full mb-6">
                <LayoutDashboard className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-textMain mb-4">Log Analysis Engine</h2>
              <p className="text-textMuted max-w-xl mx-auto">
                Upload your server logs for automated parsing, threat detection, and security visualization. 
                Identify brute-force attacks, suspicious anomalies, and risk metrics instantly.
              </p>
            </div>
            <FileUpload onFileUpload={handleFileUpload} onLoadSample={handleLoadSample} />
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            <SummaryCards metrics={data.metrics} riskLevel={data.assessment.riskLevel} />
            
            <Charts data={data.charts} />
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
              <div className="lg:col-span-3">
                <LogTable logs={data.logs} />
              </div>
              <div className="lg:col-span-1">
                <SecurityPanel threats={data.threats} assessment={data.assessment} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
