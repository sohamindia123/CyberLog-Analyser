import React, { useState, useMemo } from 'react';
import type { LogEntry } from '../types';
import { Search, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { cn } from '../lib/utils';

interface LogTableProps {
  logs: LogEntry[];
}

export const LogTable: React.FC<LogTableProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const filteredLogs = useMemo(() => {
    if (!searchTerm) return logs;
    const lowerSearch = searchTerm.toLowerCase();
    return logs.filter(log => 
      log.message.toLowerCase().includes(lowerSearch) ||
      log.ip.toLowerCase().includes(lowerSearch) ||
      log.user.toLowerCase().includes(lowerSearch) ||
      log.event_type.toLowerCase().includes(lowerSearch)
    );
  }, [logs, searchTerm]);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const currentLogs = filteredLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getSeverityStyle = (severity: string) => {
    const sev = severity.toUpperCase();
    if (sev === 'ERROR') return 'bg-danger/10 text-danger border border-danger/20';
    if (sev === 'WARNING') return 'bg-warning/10 text-warning border border-warning/20';
    return 'bg-success/10 text-success border border-success/20';
  };

  const exportCSV = () => {
    if (logs.length === 0) return;
    const headers = Object.keys(logs[0]).join(',');
    const csvContent = [
      headers,
      ...logs.map(log => Object.values(log).map(val => `"${val}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "cyberlog_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <h3 className="text-lg font-semibold text-textMain">Event Logs</h3>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textMuted h-4 w-4" />
            <input 
              type="text" 
              placeholder="Search logs..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full bg-background border border-border rounded-md pl-9 pr-4 py-2 text-sm text-textMain focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
            />
          </div>
          <button 
            onClick={exportCSV}
            className="flex items-center justify-center bg-background border border-border hover:bg-surfaceHover text-textMain rounded-md px-3 py-2 text-sm transition-colors"
            title="Export to CSV"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-textMuted uppercase bg-background border-b border-border">
            <tr>
              <th className="px-6 py-3 font-medium">Timestamp</th>
              <th className="px-6 py-3 font-medium">Severity</th>
              <th className="px-6 py-3 font-medium">Event Type</th>
              <th className="px-6 py-3 font-medium">User</th>
              <th className="px-6 py-3 font-medium">IP Address</th>
              <th className="px-6 py-3 font-medium w-full">Message</th>
            </tr>
          </thead>
          <tbody>
            {currentLogs.length > 0 ? (
              currentLogs.map((log, i) => (
                <tr key={i} className="border-b border-border hover:bg-surfaceHover/50 transition-colors">
                  <td className="px-6 py-3 text-textMuted whitespace-nowrap">{log.timestamp}</td>
                  <td className="px-6 py-3">
                    <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getSeverityStyle(log.severity))}>
                      {log.severity}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-textMain whitespace-nowrap">{log.event_type}</td>
                  <td className="px-6 py-3 text-textMain">{log.user}</td>
                  <td className="px-6 py-3 text-textMain font-mono text-xs">{log.ip}</td>
                  <td className="px-6 py-3 text-textMuted truncate max-w-md" title={log.message}>{log.message}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-textMuted">
                  No logs found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border flex items-center justify-between bg-background">
        <span className="text-sm text-textMuted">
          Showing <span className="font-medium text-textMain">{Math.min(filteredLogs.length, (currentPage - 1) * itemsPerPage + 1)}</span> to <span className="font-medium text-textMain">{Math.min(filteredLogs.length, currentPage * itemsPerPage)}</span> of <span className="font-medium text-textMain">{filteredLogs.length}</span> entries
        </span>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded bg-surface border border-border text-textMain disabled:opacity-50 hover:bg-surfaceHover transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-1 rounded bg-surface border border-border text-textMain disabled:opacity-50 hover:bg-surfaceHover transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
