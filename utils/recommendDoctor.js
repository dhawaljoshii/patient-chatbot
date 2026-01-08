export function recommendDoctor(symptom) {
  symptom = symptom.toLowerCase();

  if (symptom.includes("ear") || symptom.includes("throat")) {
    return "ENT";
  }
  if (symptom.includes("skin") || symptom.includes("rash")) {
    return "Dermatologist";
  }
  if (symptom.includes("bone") || symptom.includes("fracture")) {
    return "Ortho";
  }
  return "Physician";
}