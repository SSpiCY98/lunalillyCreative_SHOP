document.addEventListener("DOMContentLoaded", () => {
  // Hero fade-in
  const hero = document.querySelector(".hero-content");
  if (hero) {
    hero.style.opacity = 0;
    hero.style.transform = "translateY(10px)";
    setTimeout(() => {
      hero.style.transition = "opacity .9s ease, transform .9s ease";
      hero.style.opacity = 1;
      hero.style.transform = "translateY(0)";
    }, 200);
  }

  // hover scale handled by CSS; intersection observer for sections
  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("fade-in");
    });
  }, { threshold: 0.2 });
  sections.forEach(s => { s.classList.add("hidden"); observer.observe(s); });
});
