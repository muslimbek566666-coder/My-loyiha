import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim() === "1234") {
      sessionStorage.setItem("admin_auth", "true");
      setError("");
      navigate("/admin");
    } else {
      setError("Parol noto‘g‘ri (1234 kiriting)");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-lg font-extrabold text-indigo-600">
            Blogify
          </span>
          <Link
            to="/"
            className="text-xs font-medium text-slate-500 hover:text-indigo-600"
          >
            ← Back to Home
          </Link>
        </div>

        <h1 className="mt-5 text-xl font-bold text-slate-900">Admin Kirish</h1>
        <p className="mt-1 text-xs text-slate-500">
          Adminga kirish uchun parolni kiriting
        </p>

        <form onSubmit={handleSubmit} className="mt-5">
          <label
            htmlFor="password"
            className="block text-xs font-medium text-slate-700"
          >
            Parol
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError("");
            }}
            placeholder="1234"
            autoFocus
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
          />

          {error && <p className="mt-2 text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Adminga kirish
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
