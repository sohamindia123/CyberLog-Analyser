import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { SummaryCards } from './components/SummaryCards';
import { Charts } from './components/Charts';
import { LogTable } from './components/LogTable';
import { SecurityPanel } from './components/SecurityPanel';
import { ApiKeyModal } from './components/ApiKeyModal';
import { Footer } from './components/Footer';
import { ToastProvider, useToast } from './components/Toast';
import { uploadLogFile, loadSampleLog } from './services/api';
import type { AnalysisResponse } from './types';
import {
  Shield, RefreshCw, Key, Activity, BarChart2,
  ShieldAlert, Cpu
} from 'lucide-react';

// Skeleton loader for while analysis is running
const DashboardSkeleton = () => (
  <div className="animate-fade-in space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-24 skeleton rounded-xl" />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 h-80 skeleton rounded-xl" />
      <div className="h-80 skeleton rounded-xl" />
    </div>
    <div className="h-64 skeleton rounded-xl" />
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 h-72 skeleton rounded-xl" />
      <div className="h-72 skeleton rounded-xl" />
    </div>
    <div className="flex items-center justify-center gap-3 pt-4 text-textMuted">
      <Cpu className="h-5 w-5 text-primary animate-pulse" />
      <span className="text-sm font-mono">
        {localStorage.getItem('groqApiKey')
          ? 'Parsing logs & querying Groq AI for threat assessment...'
          : 'Parsing logs & running detection engine...'}
      </span>
    </div>
  </div>
);

// Feature pill for hero section
const FeaturePill = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface border border-border rounded-full text-xs text-textMuted">
    {icon}
    {label}
  </span>
);

function Dashboard() {
  const { addToast } = useToast();
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  React.useEffect(() => {
    if (!localStorage.getItem('groqApiKey')) {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    try {
      const result = await uploadLogFile(file);
      setData(result);
      addToast(`Analyzed ${result.metrics.total_events} events successfully.`, 'success');
    } catch {
      addToast('Failed to analyze file. Is the backend running on port 5000?', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = async (type: 'normal_activity' | 'brute_force' | 'mixed_activity' | 'large_enterprise') => {
    setIsLoading(true);
    try {
      const result = await loadSampleLog(type);
      setData(result);
      const label = type.replace(/_/g, ' ');
      addToast(`Loaded "${label}" sample — ${result.metrics.total_events} events analyzed.`, 'success');
    } catch {
      addToast('Failed to load sample. Is the backend running on port 5000?', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    addToast('Ready for new analysis.', 'info');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-md border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg border border-primary/20 glow-blue">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-base font-bold text-textMain tracking-tight leading-none">CyberLog Analyzer</h1>
              <p className="text-[10px] text-textMuted font-mono mt-0.5">SOC Monitoring Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-textMuted hover:text-textMain bg-background border border-border rounded-md hover:bg-surfaceHover transition-colors"
              title="Groq API Key Settings"
            >
              <Key className="h-3.5 w-3.5" />
              API Key
            </button>
            {(data || isLoading) && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-textMuted hover:text-textMain bg-background border border-border rounded-md hover:bg-surfaceHover transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                New Analysis
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Modals */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onKeySaved={() => addToast('Groq API key saved. AI-powered analysis is now active!', 'success')}
      />

      {/* Main */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {isLoading ? (
          <DashboardSkeleton />
        ) : !data ? (
          /* ── Hero Landing Page ── */
          <div className="grid-bg min-h-[85vh] flex flex-col items-center justify-center relative">
            {/* Gradient orbs */}
            <div className="absolute top-10 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

            <div className="relative z-10 text-center mb-12 max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs text-primary font-medium mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                AI-Powered by Groq — llama-3.3-70b
              </div>

              <h2 className="text-5xl font-bold mb-4 leading-tight">
                <span className="text-textMain">Analyze. Detect.</span>
                <br />
                <span className="text-gradient-blue">Respond.</span>
              </h2>
              <p className="text-textMuted text-lg leading-relaxed max-w-lg mx-auto">
                Upload your server logs for automated parsing, brute-force detection, and AI-generated security insights — in seconds.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                <FeaturePill icon={<ShieldAlert className="h-3 w-3" />} label="Brute Force Detection" />
                <FeaturePill icon={<BarChart2 className="h-3 w-3" />} label="Interactive Charts" />
                <FeaturePill icon={<Activity className="h-3 w-3" />} label="Real-time Parsing" />
                <FeaturePill icon={<Cpu className="h-3 w-3" />} label="Groq AI Assessment" />
              </div>
            </div>

            <div className="relative z-10 w-full max-w-3xl">
              <FileUpload onFileUpload={handleFileUpload} onLoadSample={handleLoadSample} />
            </div>
          </div>
        ) : (
          /* ── Dashboard ── */
          <div className="animate-slide-up">
            <SummaryCards metrics={data.metrics} riskLevel={data.assessment.riskLevel} />
            <Charts data={data.charts} />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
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

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  );
}

export default App;
