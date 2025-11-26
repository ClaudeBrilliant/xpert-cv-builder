import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx';
import { LogOut, Mail, Briefcase, MapPin, Calendar, Award } from 'lucide-react';

export const ProfileCard = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    user && (
      <div className="w-80 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 hover:shadow-3xl">
        {/* Header section with gradient */}
        <div className="bg-blue-600 h-24 relative">
          {/* Decorative circles */}
          <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-2 left-6 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>

          {/* Profile Image */}
          {user.profileImg ? (
            <img
              src={user.profileImg}
              alt="Profile"
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg absolute left-1/2 transform -translate-x-1/2 top-16 object-cover ring-2 ring-blue-100"
            />
          ) : (
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg absolute left-1/2 transform -translate-x-1/2 top-16 bg-blue-500 items-center justify-center text-white text-2xl font-bold ring-2 ring-blue-100">
              {getInitials(user.name)}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="pt-14 pb-6 px-6">
          {/* Name */}
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {user.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : "User"}
            </h2>
            <p className="text-sm text-blue-600 font-medium">
              {user.role || 'Member'}
            </p>
          </div>

          {/* Info Cards */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                <Briefcase size={16} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Designation</p>
                <p className="text-sm text-gray-800 font-medium truncate">
                  {user.designation || 'Job Title'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-lg">
                <Mail size={16} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Email</p>
                <p className="text-sm text-gray-800 font-medium truncate">
                  {user.email || "email@example.com"}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-2 mb-5 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">12</p>
              <p className="text-xs text-gray-600">Posts</p>
            </div>
            <div className="text-center border-x border-blue-200">
              <p className="text-lg font-bold text-gray-900">48</p>
              <p className="text-xs text-gray-600">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">32</p>
              <p className="text-xs text-gray-600">Following</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all duration-200 text-sm font-semibold border border-gray-200 hover:border-red-200"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    )
  );
};

import { FileText, Trash2 } from "lucide-react";

const ResumeSummaryCard = ({ resume, onClick, onDelete }) => {
  return (
    <div
      className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition cursor-pointer relative bg-white"
      onClick={onClick}
    >
      {/* Title */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {resume.fullName || "Untitled Resume"}
          </h3>

          <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
            <FileText className="w-4 h-4 text-blue-500" />
            Last Updated: {new Date(resume.updatedAt).toLocaleDateString()}
          </p>
        </div>

        {/* Delete Button */}
        <button
          className="text-red-500 hover:text-red-700 p-1"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(resume);
          }}
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Updated At */}
      <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
        <FileText className="w-4 h-4 text-blue-500" />
        Updated At:{" "}
        {resume.updatedAt
          ? new Date(resume.updatedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
          : "N/A"}
      </p>

      {/* Deleted At (optional) */}
      {resume.deletedAt && (
        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
          <Trash2 className="w-4 h-4 text-red-500" />
          Deleted At:{" "}
          {new Date(resume.deletedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}


      {/* Completion Progress */}
      <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
        <div
          className="bg-blue-500 h-4 rounded-full transition-all"
          style={{ width: `${resume.completion}%` }}
        ></div>
      </div>

      <p className="text-gray-600 text-sm mt-2">
        Completion: <span className="font-semibold">{resume.completion}%</span>
      </p>
    </div>
  );
};

export default ResumeSummaryCard;
