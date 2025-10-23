const envelope = document.getElementById("envelope");
const bubblesContainer = document.querySelector(".bubbles");
let isOpen = false;

function createBubbles() {
  for (let i = 0; i < 25; i++) {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    const size = Math.random() * 40 + 20;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${Math.random() * 4 + 4}s`;
    bubblesContainer.appendChild(bubble);

    bubble.addEventListener("click", () => {
      bubble.classList.add("pop");
      setTimeout(() => bubble.remove(), 300);
    });

    setTimeout(() => bubble.remove(), 7000);
  }
}

envelope.addEventListener("click", () => {
  if (!isOpen) {
    isOpen = true;
    envelope.classList.add("open");
    createBubbles();
  }
});
