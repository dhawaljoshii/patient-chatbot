"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { doctorAuth } from "@/data/doctorsAuth";

export default function DoctorLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const doctor = doctorAuth.find(
      (d) => d.username === username && d.password === password
    );

    if (!doctor) {
      setError("Invalid credentials");
      return;
    }

    localStorage.setItem("doctor", JSON.stringify(doctor));
    router.push("/doctor/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="border p-6 rounded w-96">
        <h1 className="text-xl font-bold mb-4">Doctor Login</h1>

        {error && <p className="text-red-500">{error}</p>}

        <input
          placeholder="Username"
          className="border p-2 w-full mb-3"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}