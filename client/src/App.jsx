import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import Students from "./pages/Students";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/" },
    { name: "Students", path: "/students" },
  ];

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path));

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 shadow-md">
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700">
          <div className="max-w-6xl mx-auto px-6">
            <div className="h-16 flex items-center justify-between">
              {/* Brand */}
              <Link
                to="/"
                className="text-white text-xl font-extrabold tracking-wide flex items-center gap-2 hover:opacity-95 transition-opacity"
              >
                🎓 Student Manager
              </Link>

              {/* Nav links */}
              <nav className="hidden sm:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative font-medium transition-all duration-300 group ${
                      isActive(link.path)
                        ? "text-yellow-300"
                        : "text-white hover:text-yellow-200"
                    }`}
                    aria-current={isActive(link.path) ? "page" : undefined}
                  >
                    {link.name}
                    {/* underline animation */}
                    <span
                      className={`pointer-events-none absolute left-0 -bottom-1 h-[2px] w-full bg-yellow-300 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive(link.path) ? "scale-x-100" : ""
                      }`}
                    />
                  </Link>
                ))}
              </nav>

              {/* Auth */}
              {user ? (
                <button
                  onClick={logout}
                  className="bg-white/15 backdrop-blur px-4 py-2 rounded-lg text-white font-medium border border-white/20 hover:bg-white/20 active:scale-[0.98] transition"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="bg-white text-blue-800 font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100 active:scale-[0.98] transition"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </header>

      {/* Main content */}
      <main className="flex-1 w-full">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <Students />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students/add"
              element={
                <ProtectedRoute>
                  <AddStudent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students/edit/:id"
              element={
                <ProtectedRoute>
                  <EditStudent />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </main>

      {/* ✅ Toast Container (global) */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Login />;
  return children;
}
