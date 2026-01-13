// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // ===== DARK MODE TOGGLE =====
  const darkBtn = document.getElementById("dark-mode-toggle");

  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      // Change button icon
      if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "☀️";
      } else {
        darkBtn.textContent = "🌙";
      }
    });
  }

  // ===== CULTURE AUDIO PLAY =====
  const cultureSection = document.getElementById("culture");
  const cultureAudio = document.getElementById("cultureAudio");
  const playBtn = document.getElementById("playAudioBtn");

  if (cultureSection && cultureAudio && playBtn) {
    let audioPlayed = false; // To prevent auto-replay on scroll

    // Play audio when section comes into view
    window.addEventListener("scroll", () => {
      const sectionTop = cultureSection.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;

      if (!audioPlayed && sectionTop < screenHeight / 1.5) {
        cultureAudio.play().catch(err => console.log("Audio play blocked:", err));
        audioPlayed = true;
        playBtn.textContent = "Pause ⏸️"; // Update button when auto-played
      }
    });

    // Play/pause toggle button
    playBtn.addEventListener("click", () => {
      if (cultureAudio.paused) {
        cultureAudio.play();
        playBtn.textContent = "Pause ⏸️";
      } else {
        cultureAudio.pause();
        playBtn.textContent = "Play 🎵";
      }
    });

    // Reset audio when it ends
    cultureAudio.addEventListener("ended", () => {
      cultureAudio.currentTime = 0;
      playBtn.textContent = "Play 🎵";
      // audioPlayed = false; // uncomment if you want scroll to trigger again
    });
  }
});
