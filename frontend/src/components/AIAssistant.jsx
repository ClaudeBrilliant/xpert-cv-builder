import React, { useState } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPath';
import { Sparkles, Loader, X, Wand2, Lightbulb, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const AIAssistant = ({ onContentGenerated, currentContent = '', contentType = 'general', context = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('enhance'); // 'enhance', 'generate', 'suggestions'
  const [formData, setFormData] = useState({
    jobTitle: '',
    yearsOfExperience: '',
    keySkills: '',
    industry: '',
  });

  const handleEnhance = async () => {
    if (!currentContent.trim()) {
      toast.error('Please provide content to enhance');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(API_PATHS.AI.ENHANCE, {
        content: currentContent,
        contentType,
        context,
      });

      if (response.data.success) {
        onContentGenerated(response.data.enhancedContent);
        toast.success('Content enhanced successfully!');
        setIsOpen(false);
      }
    } catch (error) {
      console.error('Enhance error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to enhance content';
      
      if (error.response?.status === 503) {
        toast.error('AI service not configured. Please contact administrator.');
      } else if (error.response?.status === 401) {
        toast.error('Invalid API key. Please contact administrator.');
      } else if (error.response?.status === 429) {
        toast.error('Rate limit exceeded. Please try again later.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!formData.jobTitle || !formData.yearsOfExperience) {
      toast.error('Job title and years of experience are required');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(API_PATHS.AI.GENERATE, {
        jobTitle: formData.jobTitle,
        yearsOfExperience: formData.yearsOfExperience,
        keySkills: formData.keySkills,
        industry: formData.industry,
      });

      if (response.data.success) {
        onContentGenerated(response.data.data);
        toast.success('Resume generated successfully!');
        setIsOpen(false);
        setFormData({ jobTitle: '', yearsOfExperience: '', keySkills: '', industry: '' });
      }
    } catch (error) {
      console.error('Generate error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to generate resume';
      
      // Show more specific error messages
      if (error.response?.status === 503) {
        toast.error('AI service not configured. Please contact administrator.');
      } else if (error.response?.status === 401) {
        toast.error('Invalid API key. Please contact administrator.');
      } else if (error.response?.status === 429) {
        toast.error('Rate limit exceeded. Please try again later.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAutoFill = async () => {
    if (!formData.jobTitle) {
      toast.error('Job title is required');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(API_PATHS.AI.AUTOFILL, {
        fullName: context?.fullName || '',
        email: context?.email || '',
        jobTitle: formData.jobTitle,
        yearsOfExperience: formData.yearsOfExperience,
        currentCompany: formData.industry,
        keySkills: formData.keySkills,
      });

      if (response.data.success) {
        onContentGenerated(response.data.data);
        toast.success('Resume auto-filled successfully!');
        setIsOpen(false);
        setFormData({ jobTitle: '', yearsOfExperience: '', keySkills: '', industry: '' });
      }
    } catch (error) {
      console.error('Auto-fill error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to auto-fill resume';
      
      if (error.response?.status === 503) {
        toast.error('AI service not configured. Please contact administrator.');
      } else if (error.response?.status === 401) {
        toast.error('Invalid API key. Please contact administrator.');
      } else if (error.response?.status === 429) {
        toast.error('Rate limit exceeded. Please try again later.');
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* AI Assistant Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-medium"
        title="AI Assistant"
      >
        <Sparkles size={16} />
        <span>AI Assistant</span>
      </button>

      {/* AI Assistant Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-3">
                <Sparkles className="text-white" size={24} />
                <h3 className="text-xl font-bold text-white">AI Smart Builder</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Mode Selector */}
              <div className="mb-6 flex gap-2 border-b border-gray-200">
                <button
                  onClick={() => setMode('enhance')}
                  className={`px-4 py-2 font-medium transition-colors ${
                    mode === 'enhance'
                      ? 'border-b-2 border-purple-600 text-purple-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Wand2 size={18} className="inline mr-2" />
                  Enhance
                </button>
                <button
                  onClick={() => setMode('generate')}
                  className={`px-4 py-2 font-medium transition-colors ${
                    mode === 'generate'
                      ? 'border-b-2 border-purple-600 text-purple-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Zap size={18} className="inline mr-2" />
                  Generate
                </button>
                <button
                  onClick={() => setMode('autofill')}
                  className={`px-4 py-2 font-medium transition-colors ${
                    mode === 'autofill'
                      ? 'border-b-2 border-purple-600 text-purple-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Lightbulb size={18} className="inline mr-2" />
                  Auto-Fill
                </button>
              </div>

              {/* Enhance Mode */}
              {mode === 'enhance' && (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800 flex items-start gap-2">
                      <Lightbulb size={16} className="mt-0.5 flex-shrink-0" />
                      <span>
                        AI will enhance your current content to make it more professional, impactful, and ATS-friendly.
                      </span>
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Current Content
                    </label>
                    <textarea
                      value={currentContent}
                      readOnly
                      className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                      rows="4"
                    />
                  </div>
                  <button
                    onClick={handleEnhance}
                    disabled={loading || !currentContent.trim()}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader size={20} className="animate-spin" />
                        Enhancing...
                      </>
                    ) : (
                      <>
                        <Wand2 size={20} />
                        Enhance Content
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Generate Mode */}
              {mode === 'generate' && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-800 flex items-start gap-2">
                      <Zap size={16} className="mt-0.5 flex-shrink-0" />
                      <span>
                        Generate a complete professional resume from scratch based on your job title and experience.
                      </span>
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="e.g. Software Engineer, Marketing Manager"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Years of Experience *
                    </label>
                    <input
                      type="number"
                      value={formData.yearsOfExperience}
                      onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                      placeholder="e.g. 5"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Key Skills (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.keySkills}
                      onChange={(e) => setFormData({ ...formData, keySkills: e.target.value })}
                      placeholder="e.g. JavaScript, React, Node.js"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Industry (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      placeholder="e.g. Technology, Finance, Healthcare"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={loading || !formData.jobTitle || !formData.yearsOfExperience}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader size={20} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap size={20} />
                        Generate Resume
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Auto-Fill Mode */}
              {mode === 'autofill' && (
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 flex items-start gap-2">
                      <Lightbulb size={16} className="mt-0.5 flex-shrink-0" />
                      <span>
                        Auto-fill your resume with AI-generated content based on basic information.
                      </span>
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="e.g. Software Engineer"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Years of Experience (optional)
                    </label>
                    <input
                      type="number"
                      value={formData.yearsOfExperience}
                      onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                      placeholder="e.g. 5"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Current Company (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      placeholder="e.g. Tech Corp"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Key Skills (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.keySkills}
                      onChange={(e) => setFormData({ ...formData, keySkills: e.target.value })}
                      placeholder="e.g. JavaScript, React, Node.js"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleAutoFill}
                    disabled={loading || !formData.jobTitle}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader size={20} className="animate-spin" />
                        Auto-filling...
                      </>
                    ) : (
                      <>
                        <Lightbulb size={20} />
                        Auto-Fill Resume
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;

