(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll("main > section, main > header, main article, main figure, main .service-card, main .price-group");

  if ("IntersectionObserver" in window && !reducedMotion) {
    revealItems.forEach(function (item, index) {
      item.classList.add("motion-reveal");
      item.style.setProperty("--reveal-delay", Math.min(index % 4, 3) * 45 + "ms");
    });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  var progress = document.querySelector(".site-progress span");
  var backToTop = document.querySelector(".back-to-top");
  function updateScrollState() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var amount = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    if (progress) progress.style.transform = "scaleX(" + amount + ")";
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 650);
  }
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  var courseGate = document.querySelector("[data-course-gate]");
  var courseContent = document.querySelector("[data-course-content]");
  var courseLabel = document.querySelector("[data-course-audience-label]");
  document.querySelectorAll("[data-course-audience]").forEach(function (button) {
    button.addEventListener("click", function () {
      var professional = button.getAttribute("data-course-audience") === "professional";
      if (courseLabel) courseLabel.textContent = professional ? "CONTEÚDO PARA PROFISSIONAIS" : "CONTEÚDO PARA QUEM QUER COMEÇAR";
      if (courseGate) courseGate.hidden = true;
      if (courseContent) {
        courseContent.hidden = false;
        courseContent.focus({ preventScroll: true });
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  });
  var courseReset = document.querySelector("[data-course-reset]");
  if (courseReset) {
    courseReset.addEventListener("click", function () {
      if (courseContent) courseContent.hidden = true;
      if (courseGate) courseGate.hidden = false;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  var hairForm = document.querySelector(".hair-history-form");
  if (hairForm) {
    hairForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var coloracao = hairForm.querySelector('input[name="coloracao"]:checked');
      var quimica = hairForm.querySelector('input[name="outra_quimica"]:checked');
      if (!coloracao || !quimica) return;
      var message = [
        "Olá, vim através da página de Mechas e gostaria de fazer um orçamento para o Método Iluminar.",
        "",
        "Meu histórico capilar:",
        "• Seu cabelo tem coloração? " + coloracao.value,
        "• Você faz alguma outra química? " + quimica.value,
        "",
        "Posso enviar fotos atuais do meu cabelo?"
      ].join("\n");
      window.open("https://wa.me/5527992435508?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    });
  }

  var courseVideo = document.querySelector(".course-video-frame video");
  if (courseVideo && "IntersectionObserver" in window) {
    var videoObserver = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      if (entry && entry.isIntersecting && entry.intersectionRatio >= 0.55) {
        courseVideo.muted = false;
        var playAttempt = courseVideo.play();
        if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});
      } else {
        courseVideo.pause();
      }
    }, { threshold: [0, 0.55, 0.9] });
    videoObserver.observe(courseVideo);
  }
})();
