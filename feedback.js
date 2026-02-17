document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("mindpulseEntry"));

  if (!data) {
    document.getElementById("summaryText").innerText =
      "No check-in data found.";
    return;
  }

  const { mood, sleep, stress, support, anxious } = data;

  const summaryText = document.getElementById("summaryText");
  const analysisList = document.getElementById("analysisList");
  const supportAdvice = document.getElementById("supportAdvice");

  // ---------- SUMMARY ----------
  summaryText.innerText =
    "Based on your responses, the system analysed your emotional state and identified the following insights:";

  // ---------- ANALYSIS RULES ----------
  const insights = [];

  if (stress >= 4 && sleep <= 2) {
    insights.push(
      "High stress combined with low sleep can significantly increase mental fatigue."
    );
  }

  if (mood <= 2 && anxious === "yes") {
    insights.push(
      "Low mood alongside anxiety may indicate emotional overload."
    );
  }

  if (support === "no") {
    insights.push(
      "Lack of emotional support can intensify stress and anxiety."
    );
  }

  if (mood >= 4 && sleep >= 4) {
    insights.push(
      "Positive mood and good sleep suggest healthy emotional regulation."
    );
  }

  if (insights.length === 0) {
    insights.push(
      "Your responses do not indicate immediate mental health risk."
    );
  }

  // ---------- RENDER INSIGHTS ----------
  insights.forEach(text => {
    const li = document.createElement("li");
    li.innerText = text;
    analysisList.appendChild(li);
  });

  // ---------- SUPPORT ADVICE ----------
  if (stress >= 4 || anxious === "yes") {
    supportAdvice.innerText =
      "If these feelings continue, consider speaking to a trusted person or school counsellor.";
  } else {
    supportAdvice.innerText =
      "Keep maintaining healthy habits such as rest, communication, and balance.";
  }
});

const greeting = document.getElementById("greeting");

if (data.username) {
  greeting.innerText = `Welcome back, ${data.username} 👋`;
} else {
  greeting.innerText = "Welcome back 👋";
}

