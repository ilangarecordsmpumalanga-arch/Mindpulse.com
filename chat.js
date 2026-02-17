const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");

// get history safely
const history = JSON.parse(localStorage.getItem("mindpulseHistory")) || [];
function sendChat() {
  const userMessage = chatInput.value.trim();
  if (userMessage === "") return;

  // show user message
  chatBox.innerHTML += `<p><b>You:</b> ${userMessage}</p>`;
  chatInput.value = "";

  // default reply
  let reply = "I hear you. Want to tell me more?";

  const latest = history[history.length - 1];
  const msg = userMessage.toLowerCase();

  if (latest) {
    if (msg.includes("sad") || msg.includes("down")) {
      reply = "Feeling low can be really heavy. You’re not weak for feeling this way.";
    } 
    else if (msg.includes("anxious") || msg.includes("panic")) {
      reply = "Anxiety can spiral fast. Try slowing your breathing for a moment.";
    } 
    else if (msg.includes("tired") && latest.sleep <= 2) {
      reply = "Lack of sleep makes everything harder. Rest is important right now.";
    } 
    else if (latest.stress >= 4) {
      reply = "Your stress levels have been high. Taking small breaks can help.";
    }
  }

  // show AI reply with a short delay
  setTimeout(() => {
    chatBox.innerHTML += `<p><b>AI:</b> ${reply}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 500);
}
