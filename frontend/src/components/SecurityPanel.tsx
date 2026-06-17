import React from 'react';
import type { Threat, Assessment } from '../types';
import { AlertTriangle, Info, ShieldAlert, Crosshair, Lightbulb } from 'lucide-react';
import { cn } from '../lib/utils';

interface SecurityPanelProps {
  threats: Threat[];
  assessment: Assessment;
}

export const SecurityPanel: React.FC<SecurityPanelProps> = ({ threats, assessment }) => {
  const isHighRisk = assessment.riskLevel.includes('High') || assessment.riskLevel.includes('Critical');
  const isMediumRisk = assessment.riskLevel.includes('Medium');

  const riskColors = isHighRisk
    ? { border: 'border-danger/25 bg-danger/5', text: 'text-danger', icon: <ShieldAlert className="h-5 w-5 flex-shrink-0" /> }
    : isMediumRisk
    ? { border: 'border-warning/25 bg-warning/5', text: 'text-warning', icon: <AlertTriangle className="h-5 w-5 flex-shrink-0" /> }
    : { border: 'border-success/25 bg-success/5', text: 'text-success', icon: <Info className="h-5 w-5 flex-shrink-0" /> };

  return (
    <div className="bg-surface border border-border rounded-xl flex flex-col overflow-hidden hover:border-borderHover transition-colors">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <ShieldAlert className={cn("h-4 w-4", isHighRisk ? "text-danger" : isMediumRisk ? "text-warning" : "text-success")} />
        <h3 className="text-sm font-semibold text-textMain uppercase tracking-wider">Security Assessment</h3>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-4">
        {/* Risk level badge */}
        <div className={cn("rounded-lg border p-3 flex items-start gap-2.5", riskColors.border)}>
          <span className={riskColors.text}>{riskColors.icon}</span>
          <div>
            <p className={cn("font-bold text-sm mb-1", riskColors.text)}>{assessment.riskLevel}</p>
            <p className="text-xs text-textMuted leading-relaxed">{assessment.reason}</p>
          </div>
        </div>

        {/* Recommendation */}
        <div className="rounded-lg border border-border bg-background p-3 flex items-start gap-2.5">
          <Lightbulb className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-textMain mb-1">Recommendation</p>
            <p className="text-xs text-textMuted leading-relaxed">{assessment.recommendation}</p>
          </div>
        </div>

        {/* Threats */}
        <div>
          <p className="text-[10px] font-semibold text-textMuted uppercase tracking-wider mb-2">
            Detected Threats ({threats.length})
          </p>
          {threats.length > 0 ? (
            <div className="space-y-2">
              {threats.map((threat, idx) => (
                <div key={idx} className="bg-background border border-border rounded-lg p-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Crosshair className={cn("h-3.5 w-3.5 flex-shrink-0", threat.severity === 'Critical' ? 'text-danger' : 'text-warning')} />
                      <span className="font-semibold text-textMain text-xs">{threat.type}</span>
                    </div>
                    <span className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider",
                      threat.severity === 'Critical' ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'
                    )}>
                      {threat.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-textMuted leading-relaxed">{threat.description}</p>
                  <code className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-mono block w-fit">
                    {threat.target}
                  </code>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center">
              <Info className="h-6 w-6 text-textMuted mx-auto mb-2 opacity-50" />
              <p className="text-xs text-textMuted">No specific threats detected.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
