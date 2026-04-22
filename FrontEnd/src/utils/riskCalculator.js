export function calculateRisk(probability) {
  if (probability < 30) {
    return "low";
  }

  if (probability < 60) {
    return "medium";
  }

  return "high";
}
