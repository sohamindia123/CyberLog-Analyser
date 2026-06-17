import React, { useState, useMemo } from 'react';
import type { LogEntry } from '../types';
import { Search, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { cn } from '../lib/utils';

interface LogTableProps { logs: LogEntry[]; }

const severityStyle = (s: string) => {
  const sev = s.toUpperCase();
  if (sev === 'ERROR')   return 'bg-danger/10 text-danger border-danger/20';
  if (sev === 'WARNING') return 'bg-warning/10 text-warning border-warning/20';
  return 'bg-success/10 text-success border-success/20';
};

const eventTypeStyle = (et: string) => {
  if (et === 'Failed Login') return 'text-warning';
  if (et === 'Successful Login') return 'text-success';
  if (et === 'Error') return 'text-danger';
  return 'text-textMuted';
};

const ITEMS_PER_PAGE = 15;

export const LogTable: React.FC<LogTableProps> = ({ logs }) => {
  const [search, setSearch]   = useState('');
  const [page, setPage]       = useState(1);

  const filtered = useMemo(() => {
    if (!search.trim()) return logs;
    const q = search.toLowerCase();
    return logs.filter(l =>
      l.message.toLowerCase().includes(q) ||
      l.ip.toLowerCase().includes(q) ||
      l.user.toLowerCase().includes(q) ||
      l.event_type.toLowerCase().includes(q) ||
      l.severity.toLowerCase().includes(q)
    );
  }, [logs, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const current   = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const exportCSV = () => {
    if (!logs.length) return;
    const headers = ['timestamp', 'severity', 'event_type', 'user', 'ip', 'message'].join(',');
    const rows = logs.map(l =>
      [l.timestamp, l.severity, l.event_type, l.user, l.ip, `"${l.message.replace(/"/g, '""')}"`].join(',')
    );
    const blob = new Blob([[headers, ...rows].join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cyberlog_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden flex flex-col hover:border-borderHover transition-colors">
      {/* Toolbar */}
      <div className="px-4 py-3 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-textMain uppercase tracking-wider whitespace-nowrap">
          Event Logs <span className="text-textMuted font-normal normal-case ml-1">({filtered.length.toLocaleString()})</span>
        </h3>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-textMuted h-3.5 w-3.5" />
            <input
              type="text"
              placeholder="Search logs…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full bg-background border border-border rounded-md pl-8 pr-3 py-1.5 text-xs text-textMain placeholder-textMuted focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
          <button
            onClick={exportCSV}
            title="Export CSV"
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-background border border-border rounded-md text-textMuted hover:text-textMain hover:bg-surfaceHover transition-colors text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-xs text-left">
          <thead className="bg-background border-b border-border">
            <tr>
              {['Timestamp', 'Severity', 'Event Type', 'User', 'IP Address', 'Message'].map(h => (
                <th key={h} className="px-4 py-2.5 font-semibold text-textMuted uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.length > 0 ? current.map((log, i) => (
              <tr key={i} className="border-b border-border/50 hover:bg-surfaceHover/60 transition-colors">
                <td className="px-4 py-3 text-textMuted font-mono whitespace-nowrap">{log.timestamp}</td>
                <td className="px-4 py-3">
                  <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-semibold border", severityStyle(log.severity))}>
                    {log.severity}
                  </span>
                </td>
                <td className={cn("px-4 py-3 whitespace-nowrap font-medium", eventTypeStyle(log.event_type))}>
                  {log.event_type}
                </td>
                <td className="px-4 py-3 text-textMain">{log.user}</td>
                <td className="px-4 py-3 font-mono text-info">{log.ip !== 'N/A' ? log.ip : <span className="text-textMuted">—</span>}</td>
                <td className="px-4 py-3 text-textMuted max-w-xs truncate" title={log.message}>{log.message}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-textMuted">
                  No logs match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-border bg-background flex items-center justify-between">
        <p className="text-xs text-textMuted">
          Showing <span className="text-textMain font-medium">{Math.min((page - 1) * ITEMS_PER_PAGE + 1, filtered.length)}</span>–
          <span className="text-textMain font-medium">{Math.min(page * ITEMS_PER_PAGE, filtered.length)}</span> of{' '}
          <span className="text-textMain font-medium">{filtered.length.toLocaleString()}</span>
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1 rounded border border-border text-textMuted disabled:opacity-30 hover:bg-surfaceHover hover:text-textMain transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-2 text-xs text-textMuted">{page} / {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1 rounded border border-border text-textMuted disabled:opacity-30 hover:bg-surfaceHover hover:text-textMain transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
