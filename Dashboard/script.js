async function updateStatus() {
    const res = await fetch('/status');
    const data = await res.json();
    document.getElementById('status').innerText = data.online ? 'Bot is online ✅' : 'Bot is offline ❌';
}
updateStatus();
setInterval(updateStatus, 5000); // refresh every 5 seconds
