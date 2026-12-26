document.documentElement.classList.add("js-enabled");

/*
 * CONFIGURAÇÃO DO CONTATO
 * Informe o número de WhatsApp que receberá as solicitações, com código do país e DDD.
 * Exemplo de formato: 5535999999999 (55 + DDD + número, somente dígitos).
 * Deixe vazio até ter o número correto. Não publique com número de exemplo.
 */
const CONTACT_WHATSAPP = "";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const contactForm = document.getElementById("contactForm");
const feedbackOverlay = document.getElementById("feedbackOverlay");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");
const feedbackIcon = document.getElementById("feedbackIcon");
const modalWhatsappLink = document.getElementById("modalWhatsappLink");
const modalClose = document.getElementById("modalClose");
const modalDismiss = document.getElementById("modalDismiss");
const anaPortrait = document.getElementById("anaPortrait");
const portraitPlaceholder = document.getElementById("portraitPlaceholder");

// Menu adaptado para telas menores.
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      mainNav.classList.remove("is-open");
    });
  });
}

// Anima os elementos quando entram na área visível da tela.
const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Barra fina de progresso da leitura.
const scrollProgress = document.getElementById("scrollProgress");
let scrollTicking = false;
function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollProgress);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollProgress();

// Volta ao início real do documento, sem depender do posicionamento do header sticky.
const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

// Mostra o espaço de foto com monograma até que assets/ana-flavia.jpg seja adicionado.
if (anaPortrait && portraitPlaceholder) {
  anaPortrait.addEventListener("load", () => {
    portraitPlaceholder.hidden = true;
  });
  anaPortrait.addEventListener("error", () => {
    anaPortrait.hidden = true;
    portraitPlaceholder.hidden = false;
  });
  if (anaPortrait.complete && anaPortrait.naturalWidth > 0) portraitPlaceholder.hidden = true;
}

function openFeedback({ title, message, whatsappUrl = "", warning = false }) {
  feedbackTitle.textContent = title;
  feedbackText.textContent = message;
  feedbackIcon.classList.toggle("is-warning", warning);
  feedbackIcon.innerHTML = warning
    ? '<span class="warning-symbol">!</span>'
    : '<svg viewBox="0 0 48 48"><path d="m13 24 7 7 16-16"/></svg>';
  modalWhatsappLink.hidden = !whatsappUrl;
  if (whatsappUrl) modalWhatsappLink.href = whatsappUrl;
  feedbackOverlay.classList.add("is-visible");
  feedbackOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeFeedback() {
  feedbackOverlay.classList.remove("is-visible");
  feedbackOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

modalClose.addEventListener("click", closeFeedback);
modalDismiss.addEventListener("click", closeFeedback);
feedbackOverlay.addEventListener("click", (event) => {
  if (event.target === feedbackOverlay) closeFeedback();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && feedbackOverlay.classList.contains("is-visible")) closeFeedback();
});

// Envia o visitante para o WhatsApp com uma mensagem pronta; o envio só é concluído no WhatsApp.
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const whatsappMessage = [
      "Olá, Ana Flávia! Gostaria de conversar sobre serviços contábeis.",
      "",
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      `Como posso ajudar: ${message}`
    ].join("\n");

    if (!CONTACT_WHATSAPP || !/^\d{12,13}$/.test(CONTACT_WHATSAPP)) {
      openFeedback({
        title: "Só falta configurar o contato!",
        message: "O formulário está pronto. Para ativar o envio, informe o WhatsApp da Ana no início do arquivo script.js, na variável CONTACT_WHATSAPP, usando apenas números e incluindo 55 + DDD.",
        warning: true
      });
      return;
    }

    const whatsappUrl = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;

    openFeedback({
      title: "Sua mensagem está pronta!",
      message: whatsappWindow
        ? "O WhatsApp foi aberto com seus dados preenchidos. Revise as informações e toque em enviar para concluir o contato. Ana poderá retornar assim que receber sua mensagem."
        : "Seu navegador bloqueou a abertura automática do WhatsApp. Use o botão abaixo para abrir a conversa, revisar os dados e concluir o envio.",
      whatsappUrl
    });
  });
}

// Ano automático no rodapé.
const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();
