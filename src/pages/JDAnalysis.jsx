import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building2, FileText, Sparkles } from 'lucide-react';
import { extractSkills } from '../utils/skillExtractor';
import { generateChecklist, generatePlan, generateQuestions } from '../utils/analysisEngine';
import { calculateReadinessScore } from '../utils/readinessScore';
import { saveAnalysis } from '../utils/historyStorage';

function JDAnalysis() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    jdText: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate analysis delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Extract skills
      const skills = extractSkills(formData.jdText);

      // Generate analysis
      const checklist = generateChecklist(skills);
      const plan = generatePlan(skills);
      const questions = generateQuestions(skills);
      const readinessScore = calculateReadinessScore(
        formData.company,
        formData.role,
        formData.jdText,
        skills
      );

      // Save to history
      const analysisData = {
        company: formData.company,
        role: formData.role,
        jdText: formData.jdText,
        extractedSkills: skills,
        checklist,
        plan,
        questions,
        readinessScore
      };

      const savedEntry = saveAnalysis(analysisData);

      // Navigate to results
      navigate(`/results?id=${savedEntry.id}`);
    } catch (err) {
      console.error('Analysis error:', err);
      setError('An error occurred during analysis. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">JD Analysis</h1>
        <p className="text-gray-600">
          Paste a job description to get personalized preparation plan, skill analysis, and interview questions.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Company Name */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <Building2 className="w-4 h-4 mr-2 text-primary" />
            Company Name
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g., Google, Microsoft, Amazon"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
          />
        </div>

        {/* Role */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <Briefcase className="w-4 h-4 mr-2 text-primary" />
            Role / Position
          </label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g., Software Engineer, Full Stack Developer"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
          />
        </div>

        {/* JD Text */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4 mr-2 text-primary" />
            Job Description
          </label>
          <textarea
            name="jdText"
            value={formData.jdText}
            onChange={handleChange}
            rows={10}
            placeholder="Paste the job description here... Include details about required skills, experience, and responsibilities."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
            required
          />
          <p className="text-xs text-gray-500 mt-2">
            {formData.jdText.length} characters
            {formData.jdText.length > 800 && (
              <span className="text-green-600 ml-2">✓ Detailed JD detected (+10 readiness points)</span>
            )}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!formData.jdText.trim() || isAnalyzing}
          className="w-full flex items-center justify-center bg-primary hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Analyze Job Description
            </>
          )}
        </button>
      </form>

      {/* Tips */}
      <div className="mt-8 bg-primary-50 rounded-xl p-6 border border-primary-100">
        <h3 className="font-semibold text-primary-900 mb-3">Tips for better analysis:</h3>
        <ul className="space-y-2 text-sm text-primary-800">
          <li>• Include complete job description with requirements</li>
          <li>• Mention specific technologies (React, Java, AWS, etc.)</li>
          <li>• Longer JDs (800+ chars) get more accurate results</li>
          <li>• Specify company and role for personalized questions</li>
        </ul>
      </div>
    </div>
  );
}

export default JDAnalysis;
