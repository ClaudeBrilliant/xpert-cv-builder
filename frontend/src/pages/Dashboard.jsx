import React from "react";
import { UserCircle, FileText, BarChart3, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Resumes Created", value: 12, icon: <FileText className="text-blue-500 w-6 h-6" /> },
    { label: "AI Suggestions Used", value: 34, icon: <BarChart3 className="text-green-500 w-6 h-6" /> },
    { label: "Profile Strength", value: "92%", icon: <UserCircle className="text-orange-500 w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            My <span className="text-blue-500">Dashboard</span>
          </h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-gray-700 text-sm font-medium"
            >
              <UserCircle size={18} /> Profile
            </button>
            <button
              onClick={() => navigate("/settings")}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-gray-700 text-sm font-medium"
            >
              <Settings size={18} /> Settings
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg text-white text-sm font-medium"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              {stat.icon}
            </div>
          ))}
        </section>

        {/* Resume Section */}
        <section className="mt-10 bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Your Resumes</h2>
            <button
              onClick={() => navigate("/create-resume")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              + Create Resume
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((resume) => (
              <div
                key={resume}
                className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition cursor-pointer"
                onClick={() => navigate(`/resume/${resume}`)}
              >
                <h3 className="text-lg font-semibold text-gray-800">Resume {resume}</h3>
                <p className="text-gray-500 text-sm mt-1">Updated 2 days ago</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
