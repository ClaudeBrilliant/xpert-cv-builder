import React, { useContext, useEffect, useState } from "react";
import { UserCircle, FileText, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { UserContext } from "../context/UserContext.jsx";
import axiosInstance from "../utils/axiosInstance.js";
import { API_PATHS } from "../utils/apiPath.js";
import { toast } from "react-hot-toast";
import Modal from "../components/Modal.jsx";
import CreateResumeForm from "../components/CreateResumeForm.jsx";
import ResumeSummaryCard from "../components/Cards.jsx";
import moment from "moment";

export default function Dashboard({ activeMenu, children }) {
  const navigate = useNavigate();
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResumes, setAllResumes] = useState([]);
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Calculate completion percentage for resume
  const calculateCompletion = (resume) => {
    let completedFields = 0;
    let totalFields = 0;

    // Profile info
    totalFields += 3;
    if (resume.fullName) completedFields++;
    if (resume.designation) completedFields++;
    if (resume.summary) completedFields++;

    // Contact info
    totalFields += 3;
    if (resume.phone) completedFields++;
    if (resume.email) completedFields++;

    // Work experience
    resume.workExperience?.forEach((exp) => {
      totalFields += 5;
      if (exp.company) completedFields++;
      if (exp.role) completedFields++;
      if (exp.startDate) completedFields++;
      if (exp.endDate) completedFields++;
      if (exp.description) completedFields++;
    });

    // Education
    resume.education?.forEach((edu) => {
      totalFields += 4;
      if (edu.institution) completedFields++;
      if (edu.degree) completedFields++;
      if (edu.startDate) completedFields++;
      if (edu.endDate) completedFields++;
    });

    // Skills
    resume.skills?.forEach((skill) => {
      totalFields += 2;
      if (skill.name) completedFields++;
      if (skill.progress) completedFields++;
    });

    // Projects
    resume.projects?.forEach((project) => {
      totalFields += 4;
      if (project.name) completedFields++;
      if (project.description) completedFields++;
      if (project.github) completedFields++;
      if (project.liveDemo) completedFields++;
    });

    // Certifications
    resume.certifications?.forEach((cert) => {
      totalFields += 3;
      if (cert.name) completedFields++;
      if (cert.issuer) completedFields++;
      if (cert.year) completedFields++;
    });

    // Languages
    resume.languages?.forEach((lang) => {
      totalFields += 2;
      if (lang.name) completedFields++;
      if (lang.progress) completedFields++;
    });

    // Interests
    totalFields += (resume.interests ? resume.interests.length : 0);
    completedFields += resume.interests ? resume.interests.filter(i => i).length : 0;

    return totalFields > 0 ? Math.round((completedFields / totalFields) * 100) : 0;
  };

  const stats = [
    { 
      label: "Resumes Created", 
      value: allResumes.length, 
      icon: <FileText className="text-blue-500 w-6 h-6" /> 
    },
    { 
      label: "AI Suggestions Used", 
      value: 34, 
      icon: <BarChart3 className="text-green-500 w-6 h-6" /> 
    },
    { 
      label: "Profile Strength", 
      value: allResumes.length > 0 
        ? `${Math.round(allResumes.reduce((acc, r) => acc + r.completion, 0) / allResumes.length)}%`
        : "0%", 
      icon: <UserCircle className="text-orange-500 w-6 h-6" /> 
    },
  ];

  const fetchAllResumes = async () => {
    try {
      setLoading(true);
      const resumeResponse = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      // Backend may return either an array or an object { resumes: [...] }
      const payload = resumeResponse?.data;
      const resumesArray = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.resumes)
        ? payload.resumes
        : [];

      // Add completion percentage to each resume
      const resumesWithCompletion = resumesArray.map((resume) => ({
        ...resume,
        completion: calculateCompletion(resume) || 0,
      }));
      setAllResumes(resumesWithCompletion);
    } catch (error) {
      console.error("Error fetching resumes:", error);
      toast.error("Failed to fetch resumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  const handleDeleteResume = async () => {
    if (!resumeToDelete) return;

    try {
      await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete));
      toast.success("Resume deleted successfully");
      // Refresh resume list
      fetchAllResumes();
      setShowDeleteConfirm(false);
      setResumeToDelete(null);
    } catch (error) {
      console.error("Error deleting resume:", error);
      toast.error("Failed to delete resume. Please try again.");
    } finally {
      setShowDeleteConfirm(false);
      setResumeToDelete(null);
    }
  };

  const handleDeleteClick = (resume) => {
    setResumeToDelete(resume._id);
    setShowDeleteConfirm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeMenu={activeMenu} />
      {user && <div className="container mx-auto pt-4 pb-4">{children}</div>}
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <div>
                <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              {stat.icon}
            </div>
          ))}
        </section>

        {/* Resume Section */}
        <section className="mt-8 sm:mt-10 bg-white p-4 sm:p-6 rounded-2xl shadow-sm">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Your Resumes</h2>
              <p className="text-sm text-gray-500 mt-1">
                {allResumes.length > 0 
                  ? `You have ${allResumes.length} resume${allResumes.length !== 1 ? 's' : ''}` 
                  : 'No resumes created yet'}
              </p>
            </div>
            <button
              onClick={() => setOpenCreateModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            >
              + Create Resume
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}

          {/* No Resumes State */}
          {!loading && allResumes.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">No resumes yet</p>
              <p className="text-gray-400 text-sm mb-6">Create your first resume to get started</p>
              <button
                onClick={() => setOpenCreateModal(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Create Your First Resume
              </button>
            </div>
          )}

          {/* Grid view */}
          {!loading && allResumes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {allResumes.map((resume) => (
                <ResumeSummaryCard 
                  key={resume._id} 
                  resume={resume}
                  onClick={() => navigate(`/resume/${resume._id}`)} 
                  onDelete={handleDeleteClick}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Create Resume Modal */}
      <Modal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        title="Create New Resume"
        size="lg"
      >
        <CreateResumeForm 
          onClose={() => setOpenCreateModal(false)}
          onSuccess={() => {
            setOpenCreateModal(false);
            fetchAllResumes();
          }}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setResumeToDelete(null);
        }}
        title="Delete Resume"
        size="md"
      >
        <div className="p-4">
          <p className="text-gray-700 mb-6">
            Are you sure you want to delete this resume? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                setShowDeleteConfirm(false);
                setResumeToDelete(null);
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteResume}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}