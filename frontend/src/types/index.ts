export interface LogEntry {
  timestamp: string;
  severity: string;
  module: string;
  message: string;
  user: string;
  ip: string;
  event_type: string;
  status: string;
}

export interface Threat {
  type: string;
  target: string;
  count: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
}

export interface Metrics {
  total_events: number;
  failed_logins: number;
  successful_logins: number;
  unique_ips: number;
  suspicious_events: number;
}

export interface Assessment {
  riskLevel: string;
  reason: string;
  recommendation: string;
}

export interface ChartData {
  timeline: { time: string; events: number }[];
  failedIps: { ip: string; attempts: number }[];
  eventDistribution: { name: string; value: number }[];
}

export interface AnalysisResponse {
  logs: LogEntry[];
  metrics: Metrics;
  threats: Threat[];
  assessment: Assessment;
  charts: ChartData;
}
