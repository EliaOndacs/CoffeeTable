const tabs = document.querySelectorAll(".tab-headers button");
const contents = document.querySelectorAll(".tab-content");
const underline = document.querySelector(".tab-underline");

function updateUnderline(tab) {
  const rect = tab.getBoundingClientRect();
  const parentRect = tab.parentElement.getBoundingClientRect();
  underline.style.width = `${rect.width}px`;
  underline.style.transform = `translateX(${rect.left - parentRect.left}px)`;
}

// Initialize underline
updateUnderline(document.querySelector(".tab-headers button.active"));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active classes
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.remove("active"));

    // Add active to clicked tab and content
    tab.classList.add("active");
    document
      .querySelector(`.tab-content[data-tab="${tab.dataset.tab}"]`)
      .classList.add("active");

    // Animate underline
    updateUnderline(tab);
  });
});

// Optional: Update underline on window resize
window.addEventListener("resize", () => {
  const activeTab = document.querySelector(".tab-headers button.active");
  if (activeTab) updateUnderline(activeTab);
});
