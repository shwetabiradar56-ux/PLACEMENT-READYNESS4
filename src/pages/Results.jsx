import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Target, 
  CheckCircle, 
  Calendar, 
  HelpCircle, 
  Award,
  Briefcase,
  Building2,
  TrendingUp
} from 'lucide-react';
import { getHistoryEntry, getLatestEntry } from '../utils/historyStorage';
import CircularProgress from '../components/CircularProgress';

function Results() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = searchParams.get('id');
    let entry;

    if (id) {
      entry = getHistoryEntry(id);
    } else {
      entry = getLatestEntry();
    }

    if (entry) {
      setAnalysis(entry);
    }
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="text-center py-16">
        <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Analysis Found</h2>
        <p className="text-gray-600 mb-6">Analyze a job description to see results here.</p>
        <button
          onClick={() => navigate('/analyze')}
          className="bg-primary hover:bg-primary-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
        >
          Analyze JD
        </button>
      </div>
    );
  }

  const { 
    company, 
    role, 
    extractedSkills, 
    checklist, 
    plan, 
    questions, 
    readinessScore,
    createdAt 
  } = analysis;

  // Filter out empty categories
  const skillCategories = Object.entries(extractedSkills)
    .filter(([key, value]) => key !== 'isGeneral' && value.length > 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-2"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Analysis Results</h1>
          {company && role && (
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              {company && (
                <span className="flex items-center">
                  <Building2 className="w-4 h-4 mr-1" />
                  {company}
                </span>
              )}
              {role && (
                <span className="flex items-center">
                  <Briefcase className="w-4 h-4 mr-1" />
                  {role}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">
            Analyzed on {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Readiness Score */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-6 md:mb-0">
            <Award className="w-8 h-8 text-primary mr-3" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Readiness Score</h2>
              <p className="text-gray-600">Based on JD analysis and preparation level</p>
            </div>
          </div>
          <CircularProgress value={readinessScore} max={100} size={150} strokeWidth={10} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Extracted Skills */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <Target className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Key Skills Extracted</h2>
          </div>
          
          {extractedSkills.isGeneral && (
            <p className="text-sm text-amber-600 mb-4 bg-amber-50 p-3 rounded-lg">
              No specific skills detected. Showing general fresher stack.
            </p>
          )}

          <div className="space-y-4">
            {skillCategories.map(([category, skills]) => (
              <div key={category}>
                <h3 className="text-sm font-medium text-gray-700 mb-2">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Day Plan */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <Calendar className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">7-Day Preparation Plan</h2>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {Object.entries(plan).map(([day, data]) => (
              <div key={day} className="border-l-4 border-primary pl-4 py-2">
                <h3 className="font-medium text-gray-900">{day}: {data.focus}</h3>
                <ul className="mt-1 space-y-1">
                  {data.tasks.slice(0, 3).map((task, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Round-wise Checklist */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 lg:col-span-2">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Round-wise Preparation Checklist</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(checklist).map(([round, items]) => (
              <div key={round} className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-3">{round}</h3>
                <ul className="space-y-2">
                  {items.slice(0, 6).map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <input type="checkbox" className="mt-1 mr-2 rounded text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Interview Questions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 lg:col-span-2">
          <div className="flex items-center mb-4">
            <HelpCircle className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Likely Interview Questions</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {questions.map((question, idx) => (
              <div
                key={idx}
                className="p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 flex-shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-gray-800">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Results;
