"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 w-80 shadow rounded"
      >
        {/* <h1 className="text-xl font-bold mb-4">Login</h1> */}
        <h1 className="text-2xl font-semibold text-gray-600 mb-6 text-center">
  Welcome Back
</h1>
<p className="text-sm text-gray-700 text-center mb-6">
  Login to your account
</p>

        <input
          placeholder="Email"
          className="text-gray-700 w-full border p-2 mb-2"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="text-gray-700 w-full border p-2 mb-2"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="w-full bg-black text-white p-2 cursor-pointer hover:bg-gray-800 transition">
          Login
        </button>

        <p className="text-sm text-gray-700 mt-3 text-center">
          No account?{" "}
          <a href="/register" className="text-blue-500">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}