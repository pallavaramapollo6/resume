document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark Mode Toggle
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });

  // 2. Print / Save as PDF
  const printBtn = document.getElementById("print-btn");
  printBtn.addEventListener("click", () => {
    // Reset skill filters before printing so all skills appear
    document.querySelectorAll(".skill-tag").forEach(tag => tag.classList.remove("hidden"));
    window.print();
  });

  // 3. Skill Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillTags = document.querySelectorAll(".skill-tag");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      // Show/Hide matching skills
      skillTags.forEach((tag) => {
        if (filter === "all" || tag.getAttribute("data-category") === filter) {
          tag.classList.remove("hidden");
        } else {
          tag.classList.add("hidden");
        }
      });
    });
  });
});
