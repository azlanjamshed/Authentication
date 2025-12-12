// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const handleChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     setError("");
  //     setSuccess("");
  //     setLoading(true);

  //     try {
  //       const res = await fetch("http://localhost:8080/api/auth/login", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(form),
  //       });

  //       const result = await res.json();

  //       // Example expected response shape:
  //       // { success: true, message: "...", jwtToken: "...", user: { name, email } }
  //       const { success: ok, message, jwtToken, user } = result;

  //       if (ok && jwtToken) {
  //         setSuccess("Login successful!");
  //         // Save token (consider httpOnly cookie for production)
  //         localStorage.setItem("token", jwtToken);

  //         // Optionally save minimal user info if backend returned it
  //         if (user) {
  //           localStorage.setItem("user", JSON.stringify(user));
  //         }

  //         // Navigate to profile/dashboard
  //         navigate("/profile");
  //       } else {
  //         // Prefer server message if present
  //         setError(message || "Login failed: email or password is wrong");
  //       }
  //     } catch (err) {
  //       setError(err.message || "Network error");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      const { success: ok, token, user, message } = result;

      if (ok && token) {
        setSuccess("Login successful!");

        // Save token
        localStorage.setItem("token", token);

        // Optional: save user info
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        }

        // Navigate
        navigate("/profile");
      } else {
        setError(message || "Login failed. Email or password is wrong.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>

      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-100 p-3 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 text-sm text-green-700 bg-green-100 p-3 rounded">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" autoComplete="on">
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="Your password"
            required
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
