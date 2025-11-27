import React, { useState, useContext, useEffect, useRef, useCallback } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { UserContext } from "../context/UserContext";
import { useNavigate, useParams } from "react-router-dom";
import {
    User, Mail, Phone, MapPin, FileText, Briefcase,
    GraduationCap, Award, CheckCircle, AlertCircle, Loader,
    ArrowLeft, Save, Download, Trash2, Palette
} from "lucide-react";
import ResizeObserver from "resize-observer-polyfill";
import toast from "react-hot-toast";
import AIAssistant from "./AIAssistant";

const useResizeObserver = () => {
    const [size, setSize] = useState({ width: 0, height: 0 });
    const observerRef = useRef(null);
    const ref = useCallback((node) => {
        // disconnect previous observer
        if (observerRef.current) {
            observerRef.current.disconnect();
            observerRef.current = null;
        }

        if (node) {
            const ro = new ResizeObserver((entries) => {
                const { width, height } = entries[0].contentRect;
                setSize({ width, height });
            });
            ro.observe(node);
            observerRef.current = ro;
        }
    }, []);

    return [ref, size];
};

const EditResume = ({ onSuccess, resumeId: propResumeId }) => {
    const { user } = useContext(UserContext);
    const { resumeId: paramResumeId, id: paramId } = useParams();
    const paramResumeIdFinal = paramResumeId || paramId;
    const resumeId = propResumeId || paramResumeIdFinal;
    const navigate = useNavigate();
    const resumeDoownloadRef = useRef(null);
    const thumbnailRef = useRef(null);

    const [openThemeSelector, setOpenThemeSelector] = useState(false);
    const [openPreviewModel, setOpenPreviewModel] = useState(false);
    const [currentPage, setCurrentPage] = useState('profile');
    const [progress, setProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadSuccess, setDownloadSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [completionPercentage, setCompletionPercentage] = useState(0);

    const [previewContainerRef, previewSize] = useResizeObserver();
    const previewWidth = previewSize?.width || 0;

    // Use a flat form shape similar to CreateResumeForm for editing
    const [formData, setFormData] = useState({
        title: "Professional Resume",
        thumbnailLink: "",
        fullName: "",
        email: "",
        phone: "",
        address: "",
        summary: "",
        experience: "",
        education: "",
        skills: "",
        // keep arrays for completeness (not edited in this form)
        workExperience: [],
        educationList: [],
        projects: [],
        certifications: [],
        languages: [],
        interests: [],
    });

    //calculate completion percentage
    const calculateCompletion = () => {
        let completedFields = 0;
        let totalFields = 0;

        // Profile info
        totalFields += 3;
        if (formData.fullName) completedFields++;
        if (formData.title) completedFields++;
        if (formData.summary) completedFields++;

        // Contact info
        totalFields += 2;
        if (formData.email) completedFields++;
        if (formData.phone) completedFields++;

        // Work experience (if present as array)
        (formData.workExperience || []).forEach((exp) => {
            totalFields += 5;
            if (exp.company) completedFields++;
            if (exp.role) completedFields++;
            if (exp.startDate) completedFields++;
            if (exp.description) completedFields++;
            if (exp.endDate) completedFields++;
        });

        // Education
        (formData.educationList || []).forEach((edu) => {
            totalFields += 4;
            if (edu.degree) completedFields++;
            if (edu.institution) completedFields++;
            if (edu.startDate) completedFields++;
            if (edu.endDate) completedFields++;
        });

        // Skills (comma-separated string)
        if (formData.skills) {
            const skillsArr = String(formData.skills).split(",").map(s => s.trim()).filter(Boolean);
            totalFields += skillsArr.length;
            completedFields += skillsArr.length;
        }

        // Interests
        if (Array.isArray(formData.interests)) {
            totalFields += formData.interests.length;
            completedFields += formData.interests.filter(Boolean).length;
        }

        const percentage = totalFields === 0 ? 0 : Math.round((completedFields / totalFields) * 100);
        setCompletionPercentage(percentage);
    };

        useEffect(() => {
            calculateCompletion();
        }, [formData]);

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [serverError, setServerError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [title, setTitle] = useState("");

    // Fetch existing resume data
    useEffect(() => {
        const fetchResume = async () => {
            if (!resumeId) {
                setServerError("No resume ID provided");
                setFetchLoading(false);
                return;
            }

            try {
                setFetchLoading(true);
                const response = await axiosInstance.get(API_PATHS.RESUME.GET_BY_ID(resumeId));
                const resume = response.data;

                setTitle(resume.title || "");
                // Map nested resume structure to flat form fields used in this form
                const experienceText = (resume.workExperience || [])
                    .map(e => `${e.role || ''} - ${e.company || ''}\nDuration: ${e.startDate || ''} - ${e.endDate || ''}\n${e.description || ''}`)
                    .join('\n\n');
                const educationText = (resume.education || [])
                    .map(ed => `${ed.degree || ''} - ${ed.institution || ''}\n${ed.startDate || ''} - ${ed.endDate || ''}`)
                    .join('\n\n');
                const skillsText = (resume.skills || []).map(s => s.name || s).join(', ');

                setFormData(prev => ({
                    ...prev,
                    fullName: resume.profileInfo?.fullName || '',
                    email: resume.contactInfo?.email || user?.email || '',
                    phone: resume.contactInfo?.phone || '',
                    address: resume.contactInfo?.location || '',
                    summary: resume.profileInfo?.summary || '',
                    experience: experienceText,
                    education: educationText,
                    skills: skillsText,
                    workExperience: resume.workExperience || [],
                    educationList: resume.education || [],
                    projects: resume.projects || [],
                    certifications: resume.certifications || [],
                    languages: resume.languages || [],
                    interests: resume.interests || [],
                    thumbnailLink: resume.thumbnailLink || '',
                }));
            } catch (error) {
                setServerError(error.response?.data?.message || "Failed to load resume.");
            } finally {
                setFetchLoading(false);
            }
        };

        fetchResume();
    }, [resumeId, user?.email]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    // Handle AI-generated content
    const handleAIContent = (content, field) => {
        if (typeof content === 'string') {
            // Single field enhancement
            setFormData((prev) => ({ ...prev, [field]: content }));
        } else if (typeof content === 'object') {
            // Full resume generation
            if (content.summary) setFormData((prev) => ({ ...prev, summary: content.summary }));
            if (content.workExperience) {
                const experienceText = content.workExperience.map(exp => 
                    `${exp.role || ''} - ${exp.company || ''}\nDuration: ${exp.startDate || ''} - ${exp.endDate || ''}\n${exp.description || ''}`
                ).join('\n\n');
                setFormData((prev) => ({ ...prev, experience: experienceText }));
            }
            if (content.education) {
                const educationText = content.education.map(edu => 
                    `${edu.degree || ''} - ${edu.institution || ''}\n${edu.startDate || ''} - ${edu.endDate || ''}`
                ).join('\n\n');
                setFormData((prev) => ({ ...prev, education: educationText }));
            }
            if (content.skills) {
                const skillsText = Array.isArray(content.skills) 
                    ? content.skills.join(', ') 
                    : content.skills;
                setFormData((prev) => ({ ...prev, skills: skillsText }));
            }
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.fullName) newErrors.fullName = "Full name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.phone) newErrors.phone = "Phone is required";
        if (!formData.summary) newErrors.summary = "Professional summary is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");
        setSuccessMsg("");

        if (!title.trim()) {
            setServerError("Please provide a title for your resume.");
            return;
        }

        if (!validate()) return;

        setLoading(true);

        try {
            // Transform flat form data to backend's nested structure
            const resumeData = {
                title,
                profileInfo: {
                    fullName: formData.fullName,
                    designation: '',
                    summary: formData.summary,
                },
                contactInfo: {
                    email: formData.email,
                    phone: formData.phone,
                    location: formData.address,
                },
                // Parse work experience from text
                workExperience: formData.experience ? formData.experience.split('\n\n').map(exp => {
                    const lines = exp.split('\n');
                    return {
                        company: '',
                        role: lines[0] || '',
                        startDate: '',
                        endDate: '',
                        description: lines.slice(1).join('\n') || '',
                    };
                }) : formData.workExperience || [],
                // Parse education from text
                education: formData.education ? formData.education.split('\n\n').map(edu => {
                    const lines = edu.split('\n');
                    return {
                        institution: lines[1] || '',
                        degree: lines[0] || '',
                        startDate: '',
                        endDate: '',
                    };
                }) : formData.educationList || [],
                // Parse skills from comma-separated string
                skills: formData.skills ? formData.skills.split(',').map(skill => ({
                    name: skill.trim(),
                    progress: 0,
                })).filter(s => s.name) : [],
                projects: formData.projects || [],
                certifications: formData.certifications || [],
                languages: formData.languages || [],
                interests: formData.interests || [],
            };

            await axiosInstance.put(API_PATHS.RESUME.UPDATE(resumeId), resumeData);

            setSuccessMsg("Resume updated successfully!");

            // Call onSuccess callback if provided
            if (onSuccess) {
                setTimeout(() => {
                    onSuccess();
                }, 1500);
            } else {
                setTimeout(() => {
                    navigate('/dashboard');
                }, 1500);
            }
        } catch (error) {
            setServerError(error.response?.data?.message || "Failed to update resume.");
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        if (onSuccess) {
            onSuccess();
        } else {
            navigate('/dashboard');
        }
    };

    if (fetchLoading) {
        return (
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-12">
                <div className="flex flex-col items-center justify-center space-y-4">
                    <Loader size={48} className="animate-spin text-blue-600" />
                    <p className="text-gray-600 text-lg">Loading resume...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6 text-white">
                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-white/90 hover:text-white mb-3 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span className="text-sm">Back to Dashboard</span>
                </button>
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Edit Your Resume</h2>
                        <p className="text-indigo-100">Update your resume details below</p>
                    </div>
                    <AIAssistant 
                        onContentGenerated={(content) => handleAIContent(content, 'all')}
                        context={{ fullName: formData.fullName, email: formData.email }}
                    />
                </div>
            </div>

            <div className="p-8">
                {/* Alert Messages */}
                {serverError && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                        <p className="text-red-700 text-sm">{serverError}</p>
                    </div>
                )}

                {successMsg && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                        <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                        <p className="text-green-700 text-sm">{successMsg}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Resume Title */}
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-5 rounded-xl border border-indigo-100">
                        <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
                            <FileText size={18} className="text-indigo-600" />
                            Resume Title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Software Engineer Resume - 2025"
                            className="w-full p-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                    </div>

                    {/* Personal Information Section */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
                            <User size={20} className="text-indigo-600" />
                            Personal Information
                        </h3>

                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <div className="relative">
                                <User size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className={`w-full pl-10 pr-4 py-3 border ${errors.fullName ? "border-red-400 bg-red-50" : "border-gray-300"
                                        } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all`}
                                    placeholder="John Doe"
                                />
                            </div>
                            {errors.fullName && (
                                <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                    <AlertCircle size={14} />
                                    {errors.fullName}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address *
                            </label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    disabled
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Phone Number *
                                </label>
                                <div className="relative">
                                    <Phone size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 border ${errors.phone ? "border-red-400 bg-red-50" : "border-gray-300"
                                            } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all`}
                                        placeholder="+254 700 000000"
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                        <AlertCircle size={14} />
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Address
                                </label>
                                <div className="relative">
                                    <MapPin size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                        placeholder="Nairobi, Kenya"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Professional Summary */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
                                <FileText size={20} className="text-indigo-600" />
                                Professional Summary *
                            </h3>
                            <AIAssistant 
                                onContentGenerated={(content) => handleAIContent(content, 'summary')}
                                currentContent={formData.summary}
                                contentType="summary"
                                context={`Job Title: ${title || 'Not specified'}`}
                            />
                        </div>
                        <textarea
                            name="summary"
                            value={formData.summary}
                            onChange={handleChange}
                            className={`w-full p-4 border ${errors.summary ? "border-red-400 bg-red-50" : "border-gray-300"
                                } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none`}
                            rows="4"
                            placeholder="Write a compelling summary about your professional background..."
                        />
                        {errors.summary && (
                            <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                                <AlertCircle size={14} />
                                {errors.summary}
                            </p>
                        )}
                    </div>

                    {/* Work Experience */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
                                <Briefcase size={20} className="text-indigo-600" />
                                Work Experience
                            </h3>
                            <AIAssistant 
                                onContentGenerated={(content) => handleAIContent(content, 'experience')}
                                currentContent={formData.experience}
                                contentType="experience"
                            />
                        </div>
                        <textarea
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                            rows="5"
                            placeholder="Job Title - Company Name&#10;Duration: Jan 2020 - Present&#10;• Key achievement or responsibility"
                        />
                    </div>

                    {/* Education */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
                                <GraduationCap size={20} className="text-indigo-600" />
                                Education
                            </h3>
                            <AIAssistant 
                                onContentGenerated={(content) => handleAIContent(content, 'education')}
                                currentContent={formData.education}
                                contentType="education"
                            />
                        </div>
                        <textarea
                            name="education"
                            value={formData.education}
                            onChange={handleChange}
                            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                            rows="4"
                            placeholder="Degree - Field of Study&#10;University Name&#10;Graduation Year: 2020"
                        />
                    </div>

                    {/* Skills */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
                                <Award size={20} className="text-indigo-600" />
                                Skills
                            </h3>
                            <AIAssistant 
                                onContentGenerated={(content) => handleAIContent(content, 'skills')}
                                currentContent={formData.skills}
                                contentType="skills"
                            />
                        </div>
                        <textarea
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                            rows="3"
                            placeholder="JavaScript, React, Node.js, Leadership..."
                        />
                    </div>

                    {/* Submit Buttons */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <ArrowLeft size={20} />
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader size={20} className="animate-spin" />
                                    Updating Resume...
                                </>
                            ) : (
                                <>
                                    <Save size={20} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                </form>
                <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-gray-200">
                    <button 
                        onClick={() => setOpenThemeSelector(true)} 
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <Palette size={16} className="text-indigo-600" />
                        <span className="text-sm text-gray-700">Theme</span>
                    </button>

                    <button 
                        onClick={async () => {
                            if (window.confirm('Are you sure you want to delete this resume?')) {
                                try {
                                    setIsLoading(true);
                                    await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeId));
                                    toast.success('Resume deleted successfully');
                                    navigate('/dashboard');
                                } catch (error) {
                                    toast.error('Failed to delete resume');
                                    console.error(error);
                                } finally {
                                    setIsLoading(false);
                                }
                            }
                        }} 
                        disabled={isLoading}
                        className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                        <Trash2 size={16} />
                        <span className="text-sm">Delete</span>
                    </button>
                    <button 
                        onClick={() => setOpenPreviewModel(true)}
                        className="flex items-center gap-2 px-4 py-2 border border-indigo-300 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                    >
                        <Download size={16} />
                        <span className="text-sm">Preview</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditResume;