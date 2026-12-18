const IP = "notendsmp.myserver.host";
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const copyButton = document.getElementById("copyIp");
const toast = document.getElementById("toast");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(IP);
    toast.textContent = "Η IP αντιγράφηκε!";
  } catch {
    toast.textContent = "IP: " + IP;
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

async function updateServerStatus() {
  const status = document.getElementById("status");
  const note = document.getElementById("statusNote");
  try {
    const response = await fetch(`https://api.mcstatus.io/v2/status/java/${IP}`);
    if (!response.ok) throw new Error("Status unavailable");
    const data = await response.json();
    if (data.online) {
      status.className = "status online";
      status.innerHTML = "<i></i> ONLINE";
      const players = data.players?.online;
      note.textContent = Number.isInteger(players)
        ? `Ο server είναι online με ${players} παίκτες αυτή τη στιγμή.`
        : "Ο server είναι online αυτή τη στιγμή.";
    } else {
      status.className = "status offline";
      status.innerHTML = "<i></i> OFFLINE";
      note.textContent = "Ο server φαίνεται offline αυτή τη στιγμή. Έλεγξε ξανά αργότερα.";
    }
  } catch {
    status.className = "status";
    status.innerHTML = "<i></i> STATUS N/A";
    note.textContent = "Δεν ήταν δυνατός ο έλεγχος status. Μπορείς να δοκιμάσεις να συνδεθείς απευθείας.";
  }
}
updateServerStatus();
setInterval(updateServerStatus, 60000);
