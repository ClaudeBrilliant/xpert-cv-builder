import React, { useState, useContext } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { UserContext } from "../context/UserContext";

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

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, formData);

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
      
      // Call onSuccess callback if provided (e.g., to close modal and refresh list)
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1000);
      }
    } catch (error) {
      setServerError(error.response?.data?.message || "Failed to create resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Create Your Resume</h2>

      {serverError && <p className="text-red-600 mb-4">{serverError}</p>}
      {successMsg && <p className="text-green-600 mb-4">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* FULL NAME */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`w-full p-3 border ${
              errors.fullName ? "border-red-400" : "border-gray-300"
            } rounded-lg`}
            placeholder="John Doe"
          />
          {errors.fullName && <p className="text-red-600 text-sm">{errors.fullName}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            disabled
            className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100"
          />
        </div>

        {/* PHONE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full p-3 border ${
              errors.phone ? "border-red-400" : "border-gray-300"
            } rounded-lg`}
            placeholder="+254 700 000000"
          />
          {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}
        </div>

        {/* ADDRESS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Nairobi, Kenya"
          />
        </div>

        {/* SUMMARY */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            className={`w-full p-3 border ${
              errors.summary ? "border-red-400" : "border-gray-300"
            } rounded-lg h-28`}
            placeholder="A brief summary about your career..."
          />
          {errors.summary && <p className="text-red-600 text-sm">{errors.summary}</p>}
        </div>

        {/* EXPERIENCE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Work Experience</label>
          <textarea
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg h-28"
            placeholder="Job title - Company - achievements..."
          />
        </div>

        {/* EDUCATION */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
          <textarea
            name="education"
            value={formData.education}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg h-28"
            placeholder="School - Degree - Year..."
          />
        </div>

        {/* SKILLS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
          <textarea
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg h-24"
            placeholder="JavaScript, React, Leadership..."
          />
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? "Saving..." : "Create Resume"}
        </button>
      </form>
    </div>
  );
};

export default CreateResumeForm;
