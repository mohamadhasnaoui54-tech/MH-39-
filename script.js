function toggleChapter(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === "none" ? "block" : "none";
}

function addComment() {
  const box = document.getElementById("commentBox");
  const list = document.getElementById("commentsList");
  if (box.value.trim() === "") return;
  const p = document.createElement("p");
  p.textContent = "• " + box.value;
  list.appendChild(p);
  box.value = "";
}

function vote(choice) {
  document.getElementById("pollResult").textContent = "صوتك: " + choice + " (شكراً لك)";
}

function toggleAdmin() {
  const panel = document.getElementById("adminPanel");
  panel.style.display = panel.style.display === "none" ? "block" : "none";
}
