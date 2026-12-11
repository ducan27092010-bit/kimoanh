const name = "Trần Thị Kim Oanh";
const tree = document.getElementById("tree");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

const lines = [];
for (let i = 1; i <= name.length; i++) lines.push("*" + name.slice(0, i) + "*");
lines.push("", "       🎁", "      🎁🎁", "     🎁🎁🎁", "", "MERRY CHRISTMAS ❤️");

let lineIndex = 0;
function showLine() {
  if (lineIndex >= lines.length) return;
  const row = document.createElement("div");
  row.className = "tree-line";
  row.textContent = lines[lineIndex++];
  tree.appendChild(row);
  setTimeout(showLine, 280);
}
showLine();

let starting = false;
musicButton.addEventListener("click", async () => {
  if (starting) return;
  if (!music.paused) { music.pause(); return; }
  starting = true;
  musicButton.disabled = true;
  musicStatus.textContent = "Đang tải nhạc...";
  try {
    await music.play();
  } catch (error) {
    console.error("Không phát được nhạc:", error);
    musicStatus.textContent = "Không phát được nhạc. Hãy kiểm tra file audio.mp3 và thử tải lại trang.";
  } finally {
    starting = false;
    musicButton.disabled = false;
  }
});

music.addEventListener("play", () => {
  musicButton.textContent = "Ⅱ PAUSE MUSIC";
  musicButton.classList.add("playing");
  musicStatus.textContent = "♫ Music is playing...";
});
music.addEventListener("pause", () => {
  musicButton.textContent = "▶ PLAY MUSIC";
  musicButton.classList.remove("playing");
  if (music.currentTime > 0 && !music.ended) musicStatus.textContent = "Music paused";
});
music.addEventListener("canplay", () => {
  if (music.paused) musicStatus.textContent = "Sẵn sàng phát nhạc 🎵";
});
music.addEventListener("error", () => {
  musicStatus.textContent = "Không tải được audio.mp3. Hãy kiểm tra file nhạc trong thư mục website.";
  console.error("Audio loading error:", music.error);
});
