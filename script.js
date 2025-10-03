document.addEventListener('DOMContentLoaded', () => {
  const introLoader = document.getElementById('intro-loader');
  const startBtn = document.getElementById('start-btn');
  const toggleStepsBtn = document.getElementById('toggle-steps');
  const gearIcons = document.getElementById('gear-icons');
  const welcomeAudio = document.getElementById('welcome-audio');

  // Start button click event
  startBtn.addEventListener('click', () => {
    // Play welcome audio if exists
    if (welcomeAudio) {
      welcomeAudio.play().catch(() => {
        // Autoplay might be blocked, ignore errors
      });
    }

    // Hide intro loader with fade out
    introLoader.classList.add('hidden');

    // After fadeout, redirect to main.html
    setTimeout(() => {
      window.location.href = 'main.html';
    }, 500); // Match CSS transition duration
  });

  // Toggle step icons display
  toggleStepsBtn.addEventListener('click', () => {
    if (gearIcons.classList.contains('hidden')) {
      gearIcons.classList.remove('hidden');
      toggleStepsBtn.textContent = '📦 ซ่อนขั้นตอนทั้งหมด';
    } else {
      gearIcons.classList.add('hidden');
      toggleStepsBtn.textContent = '📦 ดูขั้นตอนทั้งหมด';
    }
  });
});
