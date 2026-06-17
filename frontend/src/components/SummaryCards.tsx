import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, Activity, Users, AlertTriangle, Zap } from 'lucide-react';
import type { Metrics } from '../types';
import { cn } from '../lib/utils';

interface SummaryCardsProps {
  metrics: Metrics;
  riskLevel: string;
}

interface CardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  accent?: string;
}

const Card = ({ title, value, icon, accent = 'text-primary' }: CardProps) => (
  <div className="bg-surface border border-border rounded-xl p-5 shadow-sm flex items-center justify-between hover:border-borderHover transition-colors group">
    <div>
      <p className="text-textMuted text-xs font-medium uppercase tracking-wider mb-1.5">{title}</p>
      <h3 className="text-2xl font-bold text-textMain tabular-nums">{value.toLocaleString()}</h3>
    </div>
    <div className={cn("bg-background rounded-full p-3 border border-border group-hover:border-borderHover transition-colors", accent)}>
      {icon}
    </div>
  </div>
);

export const SummaryCards: React.FC<SummaryCardsProps> = ({ metrics, riskLevel }) => {
  const getRiskConfig = () => {
    switch (riskLevel) {
      case 'Low':
        return { icon: <ShieldCheck className="h-7 w-7" />, color: 'text-success', bg: 'bg-success/10 border-success/20', label: 'Low Risk' };
      case 'Medium Risk':
        return { icon: <Shield className="h-7 w-7" />, color: 'text-warning', bg: 'bg-warning/10 border-warning/20', label: 'Medium Risk' };
      case 'High Risk':
        return { icon: <AlertTriangle className="h-7 w-7" />, color: 'text-danger', bg: 'bg-danger/10 border-danger/20', label: 'High Risk' };
      case 'Critical Risk':
        return { icon: <ShieldAlert className="h-7 w-7 animate-pulse" />, color: 'text-danger', bg: 'bg-danger/10 border-danger/20 glow-red', label: 'Critical Risk' };
      default:
        return { icon: <Shield className="h-7 w-7" />, color: 'text-primary', bg: 'bg-primary/10 border-primary/20', label: riskLevel };
    }
  };

  const risk = getRiskConfig();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {/* Risk Score — wider card */}
      <div className={cn("bg-surface border rounded-xl p-5 shadow-sm flex items-center justify-between", risk.bg)}>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider mb-1.5 opacity-60">Risk Level</p>
          <h3 className={cn("text-xl font-bold", risk.color)}>{risk.label}</h3>
          <p className="text-xs mt-1 opacity-50">{metrics.suspicious_events} suspicious events</p>
        </div>
        <div className={cn("rounded-full p-3 bg-background/40", risk.color)}>
          {risk.icon}
        </div>
      </div>

      <Card title="Total Events" value={metrics.total_events} icon={<Activity className="h-5 w-5" />} accent="text-primary" />
      <Card title="Failed Logins" value={metrics.failed_logins} icon={<AlertTriangle className="h-5 w-5" />} accent="text-warning" />
      <Card title="Successful Logins" value={metrics.successful_logins} icon={<ShieldCheck className="h-5 w-5" />} accent="text-success" />
      <Card title="Unique IPs" value={metrics.unique_ips} icon={<Users className="h-5 w-5" />} accent="text-info" />
    </div>
  );
};
