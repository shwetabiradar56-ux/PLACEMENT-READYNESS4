import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  History, 
  Trash2, 
  ChevronRight, 
  Building2, 
  Briefcase, 
  Calendar,
  TrendingUp,
  Search,
  X
} from 'lucide-react';
import { getHistory, deleteHistoryEntry, clearHistory } from '../utils/historyStorage';

function HistoryPage() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const history = getHistory();
    setEntries(history);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    deleteHistoryEntry(id);
    loadHistory();
  };

  const handleClearAll = () => {
    clearHistory();
    loadHistory();
    setShowConfirmClear(false);
  };

  const handleEntryClick = (id) => {
    navigate(`/results?id=${id}`);
  };

  const filteredEntries = entries.filter(entry => {
    const searchLower = searchTerm.toLowerCase();
    return (
      (entry.company && entry.company.toLowerCase().includes(searchLower)) ||
      (entry.role && entry.role.toLowerCase().includes(searchLower)) ||
      entry.extractedSkills && Object.values(entry.extractedSkills)
        .flat()
        .some(skill => skill.toLowerCase().includes(searchLower))
    );
  });

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analysis History</h1>
          <p className="text-gray-600">
            {entries.length} {entries.length === 1 ? 'analysis' : 'analyses'} saved
          </p>
        </div>
        
        {entries.length > 0 && (
          <button
            onClick={() => setShowConfirmClear(true)}
            className="flex items-center text-red-600 hover:text-red-700 font-medium"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      {entries.length > 0 && (
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by company, role, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      )}

      {/* Confirm Clear Modal */}
      {showConfirmClear && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Clear All History?</h3>
            <p className="text-gray-600 mb-6">
              This will permanently delete all {entries.length} saved analyses. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmClear(false)}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {entries.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No History Yet</h2>
          <p className="text-gray-600 mb-6">Analyze job descriptions to see them here.</p>
          <button
            onClick={() => navigate('/analyze')}
            className="bg-primary hover:bg-primary-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Analyze Your First JD
          </button>
        </div>
      )}

      {/* History List */}
      {entries.length > 0 && (
        <div className="space-y-4">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No results found for "{searchTerm}"
            </div>
          ) : (
            filteredEntries.map((entry) => (
              <div
                key={entry.id}
                onClick={() => handleEntryClick(entry.id)}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      {entry.company && (
                        <span className="flex items-center text-gray-700 font-medium">
                          <Building2 className="w-4 h-4 mr-1" />
                          {entry.company}
                        </span>
                      )}
                      {entry.role && (
                        <span className="flex items-center text-gray-600">
                          <Briefcase className="w-4 h-4 mr-1" />
                          {entry.role}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        {Object.values(entry.extractedSkills)
                          .filter((_, i, arr) => i < Object.keys(arr).length - 1)
                          .flat().length} skills detected
                      </span>
                    </div>

                    {/* Skills Preview */}
                    <div className="flex flex-wrap gap-2">
                      {Object.values(entry.extractedSkills)
                        .flat()
                        .slice(0, 6)
                        .map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      {Object.values(entry.extractedSkills).flat().length > 6 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">
                          +{Object.values(entry.extractedSkills).flat().length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Readiness Score */}
                    <div className={`px-4 py-2 rounded-lg ${getScoreColor(entry.readinessScore)}`}>
                      <span className="text-2xl font-bold">{entry.readinessScore}</span>
                      <span className="text-sm">/100</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleDelete(entry.id, e)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default HistoryPage;
