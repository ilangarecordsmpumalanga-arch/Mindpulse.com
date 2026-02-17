document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("historyList");
  const clearBtn = document.getElementById("clearHistoryBtn");

  let history = JSON.parse(localStorage.getItem("mindpulseHistory")) || [];

  if (history.length === 0) {
    list.innerHTML = "<li>No entries yet.</li>";
  } else {
    history.forEach(entry => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${entry.date}</strong><br>
        Mood: ${entry.mood} |
        Stress: ${entry.stress} |
        Sleep: ${entry.sleep}
      `;
      list.appendChild(li);
    });
  }

  clearBtn.addEventListener("click", () => {
    const confirmClear = confirm(
      "Are you sure you want to delete all check-in history?"
    );

    if (confirmClear) {
      localStorage.removeItem("mindpulseHistory");
      list.innerHTML = "<li>History cleared.</li>";
    }
  });
});
