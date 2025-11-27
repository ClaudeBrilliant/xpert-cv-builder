import React, { useState, useContext } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { 
  User, Mail, Phone, MapPin, FileText, Briefcase, 
  GraduationCap, Award, CheckCircle, AlertCircle, Loader 
} from "lucide-react";

const CreateResumeForm = ({ onSuccess }) => {
  const { user } = useContext(UserContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: user?.email || "",
    phone: "",
    address: "",
    summary: "",
    experience: "",
    education: "",
    skills: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName) newErrors.fullName = "Full name is required";
   //if (!formData.email) newErrors.email = "Email is required";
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
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title,
        ...formData
      });
       
      if (response.status === 201) {
        const { resumeId } = response.data;
        navigate(`/resume/${response.data?._id}`);
      }

      setSuccessMsg("Resume created successfully!");
      setFormData({
        fullName: "",
        email: user?.email || "",
        phone: "",
        address: "",
        summary: "",
        experience: "",
        education: "",
        skills: "",
      });
      setTitle("");
      
      // Call onSuccess callback if provided
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1500);
      }
    } catch (error) {
      setServerError(error.response?.data?.message || "Failed to create resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-white">
        <h2 className="text-3xl font-bold mb-2">Create Your Resume</h2>
        <p className="text-blue-100">Build a professional resume in minutes. You can customize it later.</p>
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
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100">
            <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FileText size={18} className="text-blue-600" />
              Resume Title
            </label>
            <input 
              type="text"
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Software Engineer Resume - 2025"
              className="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {!title && (
              <p className="text-xs text-gray-600 mt-2">Give your resume a memorable title</p>
            )}
          </div>

          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200">
              <User size={20} className="text-blue-600" />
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
                  className={`w-full pl-10 pr-4 py-3 border ${
                    errors.fullName ? "border-red-400 bg-red-50" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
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
                    className={`w-full pl-10 pr-4 py-3 border ${
                      errors.phone ? "border-red-400 bg-red-50" : "border-gray-300"
                    } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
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
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Nairobi, Kenya"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200 mb-4">
              <FileText size={20} className="text-blue-600" />
              Professional Summary *
            </h3>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              className={`w-full p-4 border ${
                errors.summary ? "border-red-400 bg-red-50" : "border-gray-300"
              } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none`}
              rows="4"
              placeholder="Write a compelling summary about your professional background, key skills, and career objectives..."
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
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200 mb-4">
              <Briefcase size={20} className="text-blue-600" />
              Work Experience
            </h3>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              rows="5"
              placeholder="Job Title - Company Name&#10;Duration: Jan 2020 - Present&#10;• Key achievement or responsibility&#10;• Another achievement&#10;&#10;Add more positions..."
            />
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200 mb-4">
              <GraduationCap size={20} className="text-blue-600" />
              Education
            </h3>
            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              rows="4"
              placeholder="Degree - Field of Study&#10;University Name&#10;Graduation Year: 2020&#10;&#10;Add more education..."
            />
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 pb-2 border-b-2 border-gray-200 mb-4">
              <Award size={20} className="text-blue-600" />
              Skills
            </h3>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              rows="3"
              placeholder="JavaScript, React, Node.js, Leadership, Project Management, Communication..."
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader size={20} className="animate-spin" />
                  Creating Resume...
                </>
              ) : (
                <>
                  <CheckCircle size={20} />
                  Create Resume
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateResumeForm;