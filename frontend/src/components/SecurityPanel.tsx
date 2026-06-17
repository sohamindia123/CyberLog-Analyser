import React from 'react';
import type { Threat, Assessment } from '../types';
import { AlertTriangle, Info, ShieldAlert, Crosshair } from 'lucide-react';
import { cn } from '../lib/utils';

interface SecurityPanelProps {
  threats: Threat[];
  assessment: Assessment;
}

export const SecurityPanel: React.FC<SecurityPanelProps> = ({ threats, assessment }) => {
  const isHighRisk = assessment.riskLevel.includes('High') || assessment.riskLevel.includes('Critical');

  return (
    <div className="bg-surface border border-border rounded-xl shadow-sm h-full flex flex-col">
      <div className="p-5 border-b border-border">
        <h3 className="text-lg font-semibold text-textMain flex items-center gap-2">
          <ShieldAlert className={cn("h-5 w-5", isHighRisk ? "text-danger" : "text-primary")} />
          Security Assessment
        </h3>
      </div>
      
      <div className="p-5 flex-1 overflow-y-auto">
        <div className="mb-6">
          <h4 className="text-sm font-medium text-textMuted uppercase tracking-wider mb-2">Overall Risk</h4>
          <div className={cn(
            "px-4 py-3 rounded-lg border flex items-start gap-3",
            isHighRisk ? "bg-danger/10 border-danger/20 text-danger" : 
            assessment.riskLevel.includes('Medium') ? "bg-warning/10 border-warning/20 text-warning" : 
            "bg-success/10 border-success/20 text-success"
          )}>
            <AlertTriangle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-base mb-1">{assessment.riskLevel}</p>
              <p className="text-sm opacity-90">{assessment.reason}</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-sm font-medium text-textMuted uppercase tracking-wider mb-2">Recommendation</h4>
          <div className="bg-background border border-border rounded-lg p-4 text-textMain text-sm">
            {assessment.recommendation}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-textMuted uppercase tracking-wider mb-3">Detected Threats</h4>
          {threats.length > 0 ? (
            <div className="space-y-3">
              {threats.map((threat, idx) => (
                <div key={idx} className="bg-background border border-border rounded-lg p-3 flex gap-3">
                  <div className="mt-1">
                    <Crosshair className={cn(
                      "h-4 w-4", 
                      threat.severity === 'Critical' ? 'text-danger' : 'text-warning'
                    )} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-textMain text-sm">{threat.type}</span>
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase",
                        threat.severity === 'Critical' ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'
                      )}>
                        {threat.severity}
                      </span>
                    </div>
                    <p className="text-xs text-textMuted mb-1">{threat.description}</p>
                    <p className="text-xs font-mono text-primary bg-primary/10 px-1 py-0.5 rounded inline-block">
                      Target: {threat.target}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <Info className="h-8 w-8 text-textMuted mb-2" />
              <p className="text-textMuted text-sm">No specific threats detected in the current log analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
