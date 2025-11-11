document.addEventListener("DOMContentLoaded", () => {
  // Scroll suave para botones
  document.querySelectorAll("button[data-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Navbar dinámica
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 80);
  });

  // Animación de secciones
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.15 });

  document.querySelectorAll("section").forEach(sec => observer.observe(sec));

  // Botones "Ver más"
  document.querySelectorAll(".ver-mas").forEach(btn => {
    btn.addEventListener("click", () => {
      const info = btn.nextElementSibling;
      if (info && info.classList.contains("extra-info")) {
        info.classList.toggle("active");
        btn.textContent = info.classList.contains("active") ? "Ver menos" : "Ver más";
      }
    });
  });

  // Menú hamburguesa
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    toggle.classList.toggle("active");
  });
});
