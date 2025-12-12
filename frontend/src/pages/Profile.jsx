// Profile.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    async function loadProfile() {
      try {
        const res = await fetch("http://localhost:8080/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          // token invalid or expired
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        const data = await res.json();
        // expected: { username, email } or similar
        if (!res.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        setUser(data);
      } catch (e) {
        setErr(e.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [navigate]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (err)
    return (
      <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-2xl shadow-md">
        <p className="text-red-600">{err}</p>
      </div>
    );

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Your Profile</h2>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm text-gray-500">Username</h3>
          <p className="text-lg font-medium">
            {user.username || user.name || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm text-gray-500">Email</h3>
          <p className="text-lg font-medium">{user.email || "-"}</p>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full py-2 bg-indigo-600 text-white rounded-lg"
        >
          Go to Dashboard
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
          }}
          className="w-full py-2 bg-red-600 text-white rounded-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
