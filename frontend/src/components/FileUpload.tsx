import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, AlertCircle, Loader2, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface FileUploadProps {
  onFileUpload: (file: File) => Promise<void>;
  onLoadSample: (type: 'normal_activity' | 'brute_force' | 'mixed_activity' | 'large_enterprise') => Promise<void>;
}

const samples = [
  {
    type: 'normal_activity' as const,
    label: 'Normal Activity',
    description: 'Standard logins & system events',
    dot: 'bg-success',
    hover: 'hover:border-success/40',
  },
  {
    type: 'mixed_activity' as const,
    label: 'Mixed Activity',
    description: 'Normal + suspicious events',
    dot: 'bg-warning',
    hover: 'hover:border-warning/40',
  },
  {
    type: 'brute_force' as const,
    label: 'Brute Force Attack',
    description: 'Credential stuffing simulation',
    dot: 'bg-danger',
    hover: 'hover:border-danger/40',
  },
  {
    type: 'large_enterprise' as const,
    label: 'Enterprise Log (Large)',
    description: '55+ events across multi-node infrastructure',
    dot: 'bg-primary',
    hover: 'hover:border-primary/40',
  },
];

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onLoadSample }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (accepted: File[]) => {
    if (!accepted.length) return;
    setError(null);
    setIsLoading(true);
    setActiveLabel('Uploading…');
    try { await onFileUpload(accepted[0]); }
    catch (e) { setError(e instanceof Error ? e.message : 'Upload failed.'); }
    finally { setIsLoading(false); setActiveLabel(null); }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/plain': ['.txt', '.log'] },
    maxFiles: 1,
    disabled: isLoading,
  });

  const handleSample = async (type: typeof samples[0]['type'], label: string) => {
    setError(null);
    setIsLoading(true);
    setActiveLabel(label);
    try { await onLoadSample(type); }
    catch (e) { setError(e instanceof Error ? e.message : 'Failed to load sample.'); }
    finally { setIsLoading(false); setActiveLabel(null); }
  };

  return (
    <div className="w-full">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 group',
          isDragActive
            ? 'border-primary bg-primary/5 scale-[1.01]'
            : isLoading
            ? 'border-border bg-surface cursor-wait'
            : 'border-border bg-surface hover:border-primary/40 hover:bg-surfaceHover'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div className={cn("p-4 rounded-full border border-border transition-colors", isDragActive ? "border-primary/40 bg-primary/10" : "bg-background group-hover:border-primary/30")}>
            {isLoading
              ? <Loader2 className="h-7 w-7 text-primary animate-spin" />
              : <UploadCloud className={cn("h-7 w-7 transition-colors", isDragActive ? "text-primary" : "text-textMuted group-hover:text-primary/80")} />
            }
          </div>
          <div>
            <p className="font-semibold text-textMain mb-0.5">
              {isLoading
                ? <span className="text-primary font-mono text-sm">{activeLabel}</span>
                : isDragActive
                ? 'Drop it here!'
                : 'Drop log file or click to upload'
              }
            </p>
            <p className="text-xs text-textMuted">.log, .txt files supported</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-3 p-3 bg-danger/5 border border-danger/20 rounded-lg flex items-center gap-2 text-danger text-xs">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Sample buttons */}
      <div className="mt-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px bg-border flex-1" />
          <span className="text-[10px] text-textMuted uppercase tracking-widest font-semibold flex items-center gap-1">
            <Zap className="h-3 w-3" /> Quick Load Samples
          </span>
          <div className="h-px bg-border flex-1" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {samples.map(s => (
            <button
              key={s.type}
              onClick={() => handleSample(s.type, s.label)}
              disabled={isLoading}
              className={cn(
                'flex items-start gap-3 px-4 py-3 bg-surface border border-border rounded-xl text-left transition-all duration-150 disabled:opacity-50 group',
                s.hover
              )}
            >
              <span className={cn("h-2 w-2 rounded-full mt-1.5 flex-shrink-0", s.dot)} />
              <div>
                <p className="text-sm font-medium text-textMain group-hover:text-white transition-colors">{s.label}</p>
                <p className="text-[11px] text-textMuted mt-0.5">{s.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
