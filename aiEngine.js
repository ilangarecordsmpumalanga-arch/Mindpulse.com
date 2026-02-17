// aiEngine.js
// Rule-based Intelligence Engine (Explainable AI)

function analyzeMentalState(entry) {
  let riskScore = 0;
  let insights = [];
  let advice = [];

  // Mood analysis
  if (entry.mood <= 2) {
    riskScore += 30;
    insights.push("Low mood detected");
    advice.push("Try grounding activities or talk to someone you trust.");
  }

  // Stress analysis
  if (entry.stress >= 4) {
    riskScore += 25;
    insights.push("High stress levels");
    advice.push("Consider slowing down and reducing pressure today.");
  }

  // Sleep analysis
  if (entry.sleep <= 2) {
    riskScore += 20;
    insights.push("Poor sleep pattern");
    advice.push("Better rest could improve mood and focus.");
  }

  // Anxiety check
  if (entry.anxious === "yes") {
    riskScore += 15;
    insights.push("Anxiety indicators present");
    advice.push("Breathing exercises or journaling may help.");
  }

  // Support system check
  if (entry.support === "no") {
    riskScore += 10;
    insights.push("Low support availability");
    advice.push("Reaching out can reduce emotional load.");
  }

  // Risk classification
  let riskLevel = "Low";

  if (riskScore >= 60) riskLevel = "High";
  else if (riskScore >= 35) riskLevel = "Moderate";

  return {
    riskScore,
    riskLevel,
    insights,
    advice
  };
}
