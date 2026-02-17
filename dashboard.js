document.addEventListener("DOMContentLoaded", () => {
  const history =
    JSON.parse(localStorage.getItem("mindpulseHistory")) || [];

  if (history.length === 0) return;

  const latest = history[history.length - 1];

  // SCORES
  const riskEl = document.getElementById("riskScoreText");
  const mentalEl = document.getElementById("mentalScoreText");

  if (riskEl)
    riskEl.innerText = `Risk Level: ${latest.riskScore}/100`;

  if (mentalEl) {
    if (latest.riskScore >= 70)
      mentalEl.innerText = "High emotional strain detected 💙";
    else if (latest.riskScore >= 40)
      mentalEl.innerText = "Moderate emotional load.";
    else
      mentalEl.innerText = "Low emotional risk 🌱";
  }

  // STATUS
  const lastEl = document.getElementById("lastCheckinText");
  const statusEl = document.getElementById("statusIndicator");

  if (lastEl)
    lastEl.innerText = `Last check-in: ${latest.date}`;

  if (statusEl) {
    if (latest.riskScore >= 70) {
      statusEl.innerText = "Status: High Risk 🔴";
      statusEl.style.color = "#e74c3c";
    } else if (latest.riskScore >= 40) {
      statusEl.innerText = "Status: Moderate 🟡";
      statusEl.style.color = "#f39c12";
    } else {
      statusEl.innerText = "Status: Stable 🟢";
      statusEl.style.color = "#2ecc71";
    }
  }

  // VISUAL BARS
  const moodBar = document.getElementById("moodBar");
  const stressBar = document.getElementById("stressBar");
  const sleepBar = document.getElementById("sleepBar");

  if (moodBar) moodBar.style.width = (latest.mood / 5) * 100 + "%";
  if (stressBar) stressBar.style.width = (latest.stress / 5) * 100 + "%";
  if (sleepBar) sleepBar.style.width = (latest.sleep / 5) * 100 + "%";

  // MOOD TREND
  const trendEl = document.getElementById("trendText");
  if (trendEl && history.length >= 3) {
    let diff = 0;
    for (let i = 1; i < history.length; i++) {
      diff += history[i].mood - history[i - 1].mood;
    }

    if (diff > 1) trendEl.innerText = "Mood improving 🌱";
    else if (diff < -1) trendEl.innerText = "Mood declining 💭";
    else trendEl.innerText = "Mood stable 🙂";
  }

  // WEEKLY SUMMARY
  const weeklyEl = document.getElementById("weeklySummary");
  if (weeklyEl && history.length >= 3) {
    const lastWeek = history.slice(-7);
    const avg = (key) =>
      (
        lastWeek.reduce((s, e) => s + e[key], 0) /
        lastWeek.length
      ).toFixed(1);

    weeklyEl.innerText =
      `Avg Mood: ${avg("mood")} | Avg Stress: ${avg("stress")} | Avg Sleep: ${avg("sleep")}`;
  }

  // STREAK
  const streakEl = document.getElementById("streakText");
  if (streakEl) {
    let streak = 1;
    for (let i = history.length - 1; i > 0; i--) {
      const a = new Date(history[i].date);
      const b = new Date(history[i - 1].date);
      if ((a - b) / 86400000 === 1) streak++;
      else break;
    }
    streakEl.innerText = `${streak}-day streak 🔥`;
  }
});
