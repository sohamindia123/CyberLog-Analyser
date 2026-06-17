import React from 'react';
import type { ChartData } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

interface ChartsProps { data: ChartData; }

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#06b6d4'];

const tooltipStyle = {
  contentStyle: { backgroundColor: '#0d1424', borderColor: '#1a2540', color: '#f1f5f9', borderRadius: '8px', fontSize: '12px' },
  cursor: { fill: 'rgba(59,130,246,0.05)' }
};

const axisStyle = { stroke: '#64748b', fontSize: 11 };

const SectionHeader = ({ title }: { title: string }) => (
  <h3 className="text-sm font-semibold text-textMain uppercase tracking-wider mb-4">{title}</h3>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="h-full flex flex-col items-center justify-center gap-2 text-textMuted">
    <p className="text-sm">{message}</p>
  </div>
);

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

      {/* Activity Timeline — spans 2 cols */}
      <div className="bg-surface border border-border rounded-xl p-5 lg:col-span-2 hover:border-borderHover transition-colors">
        <SectionHeader title="Activity Timeline" />
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.timeline} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2540" vertical={false} />
              <XAxis dataKey="time" {...axisStyle} tickLine={false} axisLine={false} />
              <YAxis {...axisStyle} tickLine={false} axisLine={false} allowDecimals={false} />
              <RechartsTooltip {...tooltipStyle} />
              <Line
                type="monotone"
                dataKey="events"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: '#3b82f6', strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event Distribution */}
      <div className="bg-surface border border-border rounded-xl p-5 hover:border-borderHover transition-colors">
        <SectionHeader title="Event Distribution" />
        <div className="h-[260px] flex items-center justify-center">
          {data.eventDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.eventDistribution}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {data.eventDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={tooltipStyle.contentStyle} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span style={{ color: '#64748b', fontSize: 11 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState message="No event data" />
          )}
        </div>
      </div>

      {/* Failed Logins by IP — full width */}
      <div className="bg-surface border border-border rounded-xl p-5 lg:col-span-3 hover:border-borderHover transition-colors">
        <SectionHeader title="Top Failed Login Sources" />
        <div className="h-[220px]">
          {data.failedIps.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.failedIps} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2540" horizontal={false} />
                <XAxis type="number" {...axisStyle} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis
                  dataKey="ip"
                  type="category"
                  {...axisStyle}
                  tickLine={false}
                  axisLine={false}
                  width={120}
                  tick={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fill: '#64748b' }}
                />
                <RechartsTooltip {...tooltipStyle} />
                <Bar dataKey="attempts" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState message="No failed login attempts detected — good news!" />
          )}
        </div>
      </div>

    </div>
  );
};
