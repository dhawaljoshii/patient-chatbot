"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { appointments } from "@/data/appointments";

export default function DoctorDashboard() {
  const router = useRouter();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const storedDoctor = localStorage.getItem("doctor");
    if (!storedDoctor) {
      router.push("/doctor/login");
    } else {
      setDoctor(JSON.parse(storedDoctor));
    }
  }, []);

  if (!doctor) return null;

  const myAppointments = appointments.filter(
    (a) => a.doctorName === doctor.name
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          Welcome, {doctor.name}
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("doctor");
            router.push("/doctor/login");
          }}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {myAppointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        myAppointments.map((a, i) => (
          <div key={i} className="border p-4 mb-3 rounded">
            <p><strong>Patient:</strong> {a.patientName}</p>
            <p><strong>Slot:</strong> {a.slot}</p>
            <p><strong>Status:</strong> {a.status}</p>
          </div>
        ))
      )}
    </div>
  );
}