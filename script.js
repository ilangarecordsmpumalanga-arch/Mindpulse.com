function $(id) {
  return document.getElementById(id);
}

/* -------------------------
   CHECK-IN SUBMIT
-------------------------- */
const form = $("checkinForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const mood = Number($("mood").value);
    const sleep = Number($("sleep").value);
    const stressRaw = Number($("stress").value); // 1–10
    const anxious = $("anxious")?.value || "no";
    const support = $("support")?.value || "yes";

    const stress = Math.ceil(stressRaw / 2);

    let riskScore = 0;
    riskScore += stress * 20;
    riskScore += (5 - mood) * 15;
    riskScore += (5 - sleep) * 10;
    if (anxious === "yes") riskScore += 15;
    if (support === "no") riskScore += 10;

    riskScore = Math.min(riskScore, 100);
    const mentalScore = Math.max(100 - riskScore, 0);

    const entry = {
      date: new Date().toISOString().split("T")[0],
      mood,
      sleep,
      stress,
      anxious,
      support,
      riskScore,
      mentalScore
    };

    const history =
      JSON.parse(localStorage.getItem("mindpulseHistory")) || [];

    history.push(entry);
    localStorage.setItem(
      "mindpulseHistory",
      JSON.stringify(history)
    );

    window.location.href = "feedback.html";
  });
}

/* -------------------------
   DASHBOARD DISPLAY
-------------------------- */
const history =
  JSON.parse(localStorage.getItem("mindpulseHistory")) || [];

if (history.length > 0) {
  const latest = history[history.length - 1];

  if ($("riskScoreText"))
    $("riskScoreText").innerText =
      `Risk Level: ${latest.riskScore}/100`;

  if ($("mentalScoreText")) {
    $("mentalScoreText").innerText =
      latest.riskScore >= 70
        ? "High emotional strain detected 💙"
        : latest.riskScore >= 40
        ? "Moderate emotional load ⚠️"
        : "Low emotional risk 🌱";
  }

  if ($("lastCheckinText"))
    $("lastCheckinText").innerText =
      `Last check-in: ${latest.date}`;

  if ($("statusIndicator")) {
    $("statusIndicator").innerText =
      latest.riskScore >= 70
        ? "Status: High Emotional Risk 🔴"
        : latest.riskScore >= 40
        ? "Status: Moderate Emotional Load 🟡"
        : "Status: Stable 🟢";
  }

  if ($("moodBar"))
    $("moodBar").style.width =
      (latest.mood / 5) * 100 + "%";

  if ($("stressBar"))
    $("stressBar").style.width =
      (latest.stress / 5) * 100 + "%";

  if ($("sleepBar"))
    $("sleepBar").style.width =
      (latest.sleep / 5) * 100 + "%";
}

function setIfEmpty(id, text) {
  const el = document.getElementById(id);
  if (el && el.innerText.trim() === "") {
    el.innerText = text;
  }
}

setIfEmpty("trendText", "Complete more check-ins to see trends.");
setIfEmpty("weeklySummary", "Not enough data yet.");
setIfEmpty("streakText", "Start your first streak today 🌱");

function resetMindPulse() {
  if (!confirm("This will delete all check-ins. Continue?")) return;
  localStorage.clear();
  location.reload();
}

