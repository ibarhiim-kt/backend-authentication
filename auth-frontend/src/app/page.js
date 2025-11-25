"use client"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);
const [loading, setLoading] = useState(false);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("http://localhost:4000/auth/profile", {
          method: "GET",
          credentials: "include", // send refresh token cookie
        });
        const data = await res.json();

        if (!res.ok) {
          router.push("/login"); // not authenticated → redirect
        } else {
          setUser(data.user); // session valid → show page
        }
      } catch (err) {
        router.push("/login"); // error → redirect
      }
    };

    checkAuth();
  }, [router]);

  if (!user) return <p className="text-center mt-20">Loading...</p>;
const handleLogout = async () => {
    setLoading(true);
    await fetch("http://localhost:4000/auth/logout", {
      method: "POST",
      credentials: "include", // important to include cookies
    });
    window.location.href = "/login"; // redirect after logout
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Welcome, {user.email}</h1>
      <button
        onClick={handleLogout}
        disabled={loading}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}
