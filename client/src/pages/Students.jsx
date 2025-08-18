import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Students() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");

  // Load students from API
  const load = async (search = "") => {
    const { data } = await api.get("/students", { params: { q: search } });
    setList(data.data);
  };

  // Load once when component mounts
  useEffect(() => {
    load();
  }, []);

  // Live search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      load(q);
    }, 400); // wait 400ms after typing
    return () => clearTimeout(timer);
  }, [q]);

  const del = async (id) => {
    if (confirm("Delete this student?")) {
      await api.delete(`/students/${id}`);
      load(q);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search + Add Button */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <input
            className="border px-3 py-2 rounded w-64"
            placeholder="🔍 Search..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <Link
          to="/students/add"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          ➕ Add Student
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-200 text-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Roll</th>
              <th className="border px-3 py-2">Dept</th>
              <th className="border px-3 py-2">Year</th>
              <th className="border px-3 py-2">Email</th>
              <th className="border px-3 py-2">Phone</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{s.name}</td>
                <td className="border px-3 py-2">{s.rollNo}</td>
                <td className="border px-3 py-2">{s.department}</td>
                <td className="border px-3 py-2">{s.year}</td>
                <td className="border px-3 py-2">{s.email}</td>
                <td className="border px-3 py-2">{s.phone}</td>
                <td className="border px-3 py-2 space-x-2">
                  <Link
                    to={`/students/edit/${s._id}`}
                    className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => del(s._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!list.length && (
              <tr>
                <td colSpan="7" className="text-center text-gray-500 py-3">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
