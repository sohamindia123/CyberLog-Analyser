import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, AlertCircle, Loader2 } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (file: File) => Promise<void>;
  onLoadSample: (type: 'normal_activity' | 'brute_force' | 'mixed_activity') => Promise<void>;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onLoadSample }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    setError(null);
    setIsUploading(true);
    try {
      await onFileUpload(acceptedFiles[0]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload file');
    } finally {
      setIsUploading(false);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'text/plain': ['.txt', '.log'],
    },
    maxFiles: 1
  });

  const handleSampleLoad = async (type: 'normal_activity' | 'brute_force' | 'mixed_activity') => {
    setError(null);
    setIsUploading(true);
    try {
      await onLoadSample(type);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load sample');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 ${
          isDragActive ? 'border-primary bg-primary/5' : 'border-border bg-surface hover:border-primary/50 hover:bg-surfaceHover'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="p-4 bg-background rounded-full">
            {isUploading ? (
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
            ) : (
              <UploadCloud className={`h-8 w-8 ${isDragActive ? 'text-primary' : 'text-textMuted'}`} />
            )}
          </div>
          <div>
            <p className="text-lg font-medium text-textMain mb-1">
              {isDragActive ? 'Drop your log file here' : 'Click or drag to upload a log file'}
            </p>
            <p className="text-sm text-textMuted">
              Supported formats: .log, .txt (Max 50MB)
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-lg flex items-center gap-2 text-danger text-sm">
          <AlertCircle className="h-4 w-4" />
          <p>{error}</p>
        </div>
      )}

      <div className="mt-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px bg-border flex-1"></div>
          <span className="text-xs text-textMuted uppercase font-semibold tracking-wider">Or Load Sample Data</span>
          <div className="h-px bg-border flex-1"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button 
            onClick={() => handleSampleLoad('normal_activity')}
            disabled={isUploading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover hover:border-success/50 transition-colors disabled:opacity-50 text-sm font-medium text-textMain group"
          >
            <File className="h-4 w-4 text-success group-hover:text-success/80" />
            Normal Activity
          </button>
          <button 
            onClick={() => handleSampleLoad('mixed_activity')}
            disabled={isUploading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover hover:border-warning/50 transition-colors disabled:opacity-50 text-sm font-medium text-textMain group"
          >
            <File className="h-4 w-4 text-warning group-hover:text-warning/80" />
            Mixed Activity
          </button>
          <button 
            onClick={() => handleSampleLoad('brute_force')}
            disabled={isUploading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover hover:border-danger/50 transition-colors disabled:opacity-50 text-sm font-medium text-textMain group"
          >
            <File className="h-4 w-4 text-danger group-hover:text-danger/80" />
            Brute Force Attack
          </button>
        </div>
      </div>
    </div>
  );
};
