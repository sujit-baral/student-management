import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

export default function AddStudent() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: "CSE",
    year: 1,
    email: "",
    phone: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/students", form);
      toast.success("✅ Student added successfully!");
      navigate("/students");
    } catch (err) {
      toast.error("❌ Failed to add student. Try again!");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white shadow rounded p-6 max-w-lg mx-auto space-y-4"
    >
      <h3 className="text-lg font-semibold text-blue-600">➕ Add Student</h3>

      <input
        className="border p-2 rounded w-full"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="border p-2 rounded w-full"
        placeholder="Roll No"
        value={form.rollNo}
        onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
      />
      <input
        className="border p-2 rounded w-full"
        placeholder="Department"
        value={form.department}
        onChange={(e) => setForm({ ...form, department: e.target.value })}
      />
      <input
        className="border p-2 rounded w-full"
        type="number"
        placeholder="Year"
        value={form.year}
        onChange={(e) => setForm({ ...form, year: +e.target.value })}
      />
      <input
        className="border p-2 rounded w-full"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="border p-2 rounded w-full"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Create
        </button>
        <button
          type="button"
          onClick={() => navigate("/students")}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
