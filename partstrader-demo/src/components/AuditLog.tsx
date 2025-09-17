import React, { useState } from 'react';
import { AuditEntry } from '../App';

interface AuditLogProps {
  auditLog: AuditEntry[];
}

const AuditLog: React.FC<AuditLogProps> = ({ auditLog }) => {
  const [filter, setFilter] = useState('all');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'RFP Created':
        return 'fas fa-plus-circle text-blue-500';
      case 'Quote Submitted':
        return 'fas fa-quote-left text-green-500';
      case 'Quote Updated':
        return 'fas fa-edit text-yellow-500';
      case 'RFP Closed':
        return 'fas fa-times-circle text-red-500';
      case 'Award Decision':
        return 'fas fa-trophy text-purple-500';
      default:
        return 'fas fa-circle text-gray-500';
    }
  };

  const filteredLog = filter === 'all' 
    ? auditLog 
    : auditLog.filter(entry => entry.action.toLowerCase().includes(filter));

  const exportToCsv = () => {
    const headers = ['Timestamp', 'User', 'Action', 'Details', 'RFP ID'];
    const csvContent = [
      headers.join(','),
      ...filteredLog.map(entry => [
        entry.timestamp,
        entry.user,
        entry.action,
        `"${entry.details}"`,
        entry.rfpId || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audit Log</h1>
          <p className="text-gray-600 mt-2">Complete activity history and compliance tracking</p>
        </div>
        
        <button onClick={exportToCsv} className="btn-primary">
          <i className="fas fa-download mr-2"></i>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-8">
        <div className="flex items-center space-x-6">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          
          <div className="flex space-x-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              All Activities
            </button>
            
            <button
              onClick={() => setFilter('rfp')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'rfp'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              RFP Activities
            </button>
            
            <button
              onClick={() => setFilter('quote')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'quote'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Quote Activities
            </button>
          </div>
        </div>
      </div>

      {/* Audit Entries */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Activity Timeline ({filteredLog.length} entries)
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredLog.map((entry) => (
            <div key={entry.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <i className={`${getActionIcon(entry.action)} text-xl`}></i>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {entry.action}
                      </h3>
                      {entry.rfpId && (
                        <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          RFP #{entry.rfpId}
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatDate(entry.timestamp)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="flex items-center space-x-2">
                      <i className="fas fa-user text-gray-400"></i>
                      <span className="text-sm font-medium text-gray-700">
                        {entry.user}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {entry.details}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLog.length === 0 && (
          <div className="p-12 text-center">
            <i className="fas fa-clipboard-list text-4xl text-gray-300 mb-4"></i>
            <p className="text-gray-500">No audit entries found for the selected filter</p>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">
            {auditLog.filter(e => e.action === 'RFP Created').length}
          </div>
          <p className="text-sm text-gray-600">RFPs Created</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">
            {auditLog.filter(e => e.action === 'Quote Submitted').length}
          </div>
          <p className="text-sm text-gray-600">Quotes Submitted</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">
            {auditLog.filter(e => e.action === 'Award Decision').length}
          </div>
          <p className="text-sm text-gray-600">Awards Made</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="text-2xl font-bold text-gray-600 mb-2">
            {new Set(auditLog.map(e => e.user)).size}
          </div>
          <p className="text-sm text-gray-600">Active Users</p>
        </div>
      </div>
    </div>
  );
};

export default AuditLog;
