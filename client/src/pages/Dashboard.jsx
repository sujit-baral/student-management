import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Users, UserPlus } from "lucide-react";

export default function Dashboard() {
  const [totalStudents, setTotalStudents] = useState(0);
  const [newAdmissions, setNewAdmissions] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res1 = await axios.get("http://localhost:5000/api/students/count");
        setTotalStudents(res1.data.total);

        const res2 = await axios.get("http://localhost:5000/api/students/new");
        setNewAdmissions(res2.data.newAdmissions);
      } catch (error) {
        console.error("Error fetching student stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 tracking-tight">
        📊 Student Dashboard
      </h2>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Total Students */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-0.5 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Students</p>
              <p className="text-4xl font-extrabold text-indigo-600 mt-2">
                {totalStudents}
              </p>
            </div>
            <div className="bg-indigo-100 p-4 rounded-2xl">
              <Users size={40} className="text-indigo-600" />
            </div>
          </div>
        </div>

        {/* New Admissions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-0.5 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">New Admissions</p>
              <p className="text-4xl font-extrabold text-emerald-600 mt-2">
                {newAdmissions}
              </p>
            </div>
            <div className="bg-emerald-100 p-4 rounded-2xl">
              <UserPlus size={40} className="text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => navigate("/students")}
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 active:scale-[0.98] transition"
      >
        View All Students
      </button>
    </div>
  );
}
