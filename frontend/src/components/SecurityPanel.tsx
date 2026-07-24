import React from 'react';
import type { Threat, Assessment } from '../types';
import { AlertTriangle, Info, ShieldAlert, Crosshair, Lightbulb, Sparkles, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

interface SecurityPanelProps {
  threats: Threat[];
  assessment: Assessment;
}

export const SecurityPanel: React.FC<SecurityPanelProps> = ({ threats, assessment }) => {
  const isHighRisk = assessment.riskLevel.includes('High') || assessment.riskLevel.includes('Critical');
  const isMediumRisk = assessment.riskLevel.includes('Medium');

  const riskBadgeConfig = isHighRisk
    ? { border: 'border-danger/30 bg-danger/10 text-danger glow-red', label: assessment.riskLevel, icon: <ShieldAlert className="h-5 w-5 animate-pulse flex-shrink-0" /> }
    : isMediumRisk
    ? { border: 'border-warning/30 bg-warning/10 text-warning', label: assessment.riskLevel, icon: <AlertTriangle className="h-5 w-5 flex-shrink-0" /> }
    : { border: 'border-success/30 bg-success/10 text-success', label: assessment.riskLevel, icon: <ShieldCheck className="h-5 w-5 flex-shrink-0" /> };

  return (
    <div className="bg-surface border border-border rounded-xl mb-6 overflow-hidden hover:border-borderHover transition-colors shadow-sm">
      {/* Top Banner Header */}
      <div className="px-6 py-4 border-b border-border bg-surface/50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-textMain tracking-tight">AI Security Intelligence Briefing</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono font-medium">
                Groq LLaMA-3.3
              </span>
            </div>
            <p className="text-xs text-textMuted mt-0.5">Automated threat analysis & remediation guidance</p>
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className={cn("px-4 py-2 rounded-lg border flex items-center gap-2 font-bold text-sm", riskBadgeConfig.border)}>
          {riskBadgeConfig.icon}
          <span>{riskBadgeConfig.label}</span>
        </div>
      </div>

      {/* Main Analysis Section — 2 Columns on Medium+ Screens */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 border-b border-border">
        {/* Left Box: Risk Diagnosis */}
        <div className="bg-background border border-border rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className={cn("h-4 w-4", riskBadgeConfig.border.includes('danger') ? 'text-danger' : 'text-warning')} />
              <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider">Threat Assessment & Reason</h4>
            </div>
            <p className="text-sm text-textMain leading-relaxed font-normal">
              {assessment.reason}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-textMuted">
            <span>Security Status</span>
            <span className={cn("font-medium", riskBadgeConfig.border.includes('danger') ? 'text-danger' : 'text-success')}>
              {isHighRisk ? 'Action Recommended' : 'Baseline Normal'}
            </span>
          </div>
        </div>

        {/* Right Box: Actionable Recommendation */}
        <div className="bg-background border border-border rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4 text-primary" />
              <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider">Recommended Remediation</h4>
            </div>
            <p className="text-sm text-textMain leading-relaxed font-normal">
              {assessment.recommendation}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-textMuted">
            <span>Response Priority</span>
            <span className="font-medium text-primary">
              {isHighRisk ? 'P1 - Immediate' : 'P3 - Standard Routine'}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Detected Threats Grid */}
      <div className="p-6 bg-surface/30">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider flex items-center gap-2">
            <Crosshair className="h-4 w-4 text-danger" />
            Detected Threat Vectors ({threats.length})
          </h4>
        </div>

        {threats.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {threats.map((threat, idx) => (
              <div key={idx} className="bg-background border border-border rounded-xl p-4 flex flex-col justify-between hover:border-borderHover transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-bold text-textMain text-sm flex items-center gap-1.5">
                      <Crosshair className={cn("h-3.5 w-3.5", threat.severity === 'Critical' ? 'text-danger' : 'text-warning')} />
                      {threat.type}
                    </span>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider",
                      threat.severity === 'Critical' ? 'bg-danger/20 text-danger border border-danger/30' : 'bg-warning/20 text-warning border border-warning/30'
                    )}>
                      {threat.severity}
                    </span>
                  </div>
                  <p className="text-xs text-textMuted leading-relaxed mb-3">
                    {threat.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                  <span className="text-[10px] text-textMuted uppercase">Target IP</span>
                  <code className="text-xs text-info bg-info/10 px-2 py-0.5 rounded font-mono font-medium">
                    {threat.target}
                  </code>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 bg-background rounded-xl border border-border text-center flex flex-col items-center justify-center">
            <Info className="h-6 w-6 text-success mb-2 opacity-80" />
            <p className="text-xs text-textMain font-medium">No active threat vectors flagged by detection engine.</p>
            <p className="text-[11px] text-textMuted mt-0.5">Log activity matches standard security baseline.</p>
          </div>
        )}
      </div>
    </div>
  );
};
