"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { doctors } from "@/data/doctors";
import { appointments } from "@/data/appointments";

export default function Register() {
  const params = useSearchParams();
  const router = useRouter();
  const type = params.get("type");

  const handleSlotSelect = (doctor, slot) => {
    appointments.push({
      patientName: "Anonymous",
      doctorType: type,
      doctorName: doctor,
      slot,
      status: "Booked",
    });

    alert(`Appointment booked with ${doctor} at ${slot}`);
    router.push("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">
        Available {type} Doctors
      </h1>

      {doctors[type]?.map((doc, i) => (
        <div key={i} className="border p-4 mb-4 rounded">
          <h2 className="font-semibold">{doc.name}</h2>

          <div className="flex gap-2 mt-2">
            {doc.slots.map((slot, idx) => (
              <button
                key={idx}
                onClick={() => handleSlotSelect(doc.name, slot)}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}