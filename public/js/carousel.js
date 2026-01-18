document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel").forEach(carousel => {
    const items = carousel.querySelectorAll(".carousel-item");
    const prevBtn = carousel.querySelector(".prev");
    const nextBtn = carousel.querySelector(".next");

    if (items.length === 0) return;

    let index = 0;
    const AUTOPLAY_MS = 4000;
    let timer = null;

    function showSlide(i) {
      index = (i + items.length) % items.length;
      items.forEach((item, idx) => {
        item.style.display = idx === index ? "block" : "none";
      });
    }

    function start() {
      stop();
      timer = setInterval(() => showSlide(index + 1), AUTOPLAY_MS);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (nextBtn) nextBtn.onclick = () => {
      showSlide(index + 1);
      start();
    };

    if (prevBtn) prevBtn.onclick = () => {
      showSlide(index - 1);
      start();
    };

    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("touchstart", stop, { passive: true });
    carousel.addEventListener("touchend", start, { passive: true });

    showSlide(0);
    start();
  });
});
