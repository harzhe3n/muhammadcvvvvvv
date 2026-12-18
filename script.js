const header = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  const elevated = window.scrollY > 20;
  header.style.boxShadow = elevated ? "0 8px 30px rgba(23,25,21,.06)" : "none";
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(22px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".about-content, .project, .capabilities article, .contact").forEach((element) => {
  observer.observe(element);
});
