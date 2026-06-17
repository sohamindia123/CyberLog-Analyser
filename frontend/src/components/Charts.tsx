import React from 'react';
import type { ChartData } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

interface ChartsProps {
  data: ChartData;
}

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6'];

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      
      {/* Activity Timeline */}
      <div className="bg-surface border border-border rounded-xl p-5 shadow-sm lg:col-span-2">
        <h3 className="text-lg font-semibold text-textMain mb-4">Activity Timeline</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.timeline} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#121826', borderColor: '#1e293b', color: '#f8fafc' }}
                itemStyle={{ color: '#3b82f6' }}
              />
              <Line type="monotone" dataKey="events" stroke="#3b82f6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event Distribution */}
      <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-textMain mb-4">Event Distribution</h3>
        <div className="h-[300px] w-full flex justify-center items-center">
          {data.eventDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.eventDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.eventDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#121826', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-textMuted">No data available</p>
          )}
        </div>
      </div>

      {/* Failed Logins by IP */}
      <div className="bg-surface border border-border rounded-xl p-5 shadow-sm lg:col-span-3">
        <h3 className="text-lg font-semibold text-textMain mb-4">Top Failed Login Sources</h3>
        <div className="h-[300px] w-full">
          {data.failedIps.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.failedIps} margin={{ top: 5, right: 20, left: -20, bottom: 5 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="ip" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={120} />
                <RechartsTooltip 
                  cursor={{ fill: '#1c2438' }}
                  contentStyle={{ backgroundColor: '#121826', borderColor: '#1e293b', color: '#f8fafc' }}
                />
                <Bar dataKey="attempts" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center">
              <p className="text-textMuted">No failed login attempts detected.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
