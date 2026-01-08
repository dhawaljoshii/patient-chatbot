"use client";

import { appointments } from "@/data/appointments";

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Patient</th>
              <th className="border p-2">Doctor Type</th>
              <th className="border p-2">Doctor</th>
              <th className="border p-2">Slot</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a, i) => (
              <tr key={i}>
                <td className="border p-2">{a.patientName}</td>
                <td className="border p-2">{a.doctorType}</td>
                <td className="border p-2">{a.doctorName}</td>
                <td className="border p-2">{a.slot}</td>
                <td className="border p-2">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}