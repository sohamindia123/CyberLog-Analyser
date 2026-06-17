import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, Activity, Users, AlertTriangle } from 'lucide-react';
import type { Metrics } from '../types';

interface SummaryCardsProps {
  metrics: Metrics;
  riskLevel: string;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ metrics, riskLevel }) => {
  const getRiskIcon = () => {
    switch (riskLevel) {
      case 'Low': return <ShieldCheck className="text-success h-8 w-8" />;
      case 'Medium Risk': return <Shield className="text-warning h-8 w-8" />;
      case 'High Risk': return <AlertTriangle className="text-danger h-8 w-8" />;
      case 'Critical Risk': return <ShieldAlert className="text-danger h-8 w-8" />;
      default: return <Shield className="text-primary h-8 w-8" />;
    }
  };

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'Low': return 'text-success';
      case 'Medium Risk': return 'text-warning';
      case 'High Risk': return 'text-danger';
      case 'Critical Risk': return 'text-danger font-bold animate-pulse';
      default: return 'text-primary';
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {/* Risk Score */}
      <div className="bg-surface border border-border rounded-xl p-5 shadow-sm flex items-center justify-between col-span-1 md:col-span-2 lg:col-span-1">
        <div>
          <p className="text-textMuted text-sm font-medium mb-1">Current Risk</p>
          <h3 className={`text-xl font-semibold ${getRiskColor()}`}>{riskLevel}</h3>
        </div>
        <div className="bg-background rounded-full p-3 border border-border">
          {getRiskIcon()}
        </div>
      </div>

      <Card title="Total Events" value={metrics.total_events} icon={<Activity className="text-primary h-6 w-6" />} />
      <Card title="Failed Logins" value={metrics.failed_logins} icon={<AlertTriangle className="text-warning h-6 w-6" />} />
      <Card title="Successful Logins" value={metrics.successful_logins} icon={<ShieldCheck className="text-success h-6 w-6" />} />
      <Card title="Unique IPs" value={metrics.unique_ips} icon={<Users className="text-primary h-6 w-6" />} />
    </div>
  );
};

const Card = ({ title, value, icon }: { title: string, value: number, icon: React.ReactNode }) => (
  <div className="bg-surface border border-border rounded-xl p-5 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-textMuted text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-textMain">{value.toLocaleString()}</h3>
    </div>
    <div className="bg-background rounded-full p-3 border border-border">
      {icon}
    </div>
  </div>
);
