document.addEventListener("DOMContentLoaded", () => {
  const settings = window.KINHA || {};
  const phone = String(settings.whatsapp || "5527999071217").replace(/\D/g, "");
  const whatsappUrl = message => "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = whatsappUrl(settings.defaultMessage || "Olá, Kinha! Gostaria de solicitar atendimento.");
  });
  document.querySelectorAll("[data-service]").forEach(link => {
    link.href = whatsappUrl("Olá, Kinha! Gostaria de informações sobre " + link.dataset.service.toLowerCase() + ".");
  });
  document.querySelectorAll("[data-phone]").forEach(item=>item.textContent = settings.phoneDisplay || "(27) 99907-1217");
  if (settings.logo) {
    document.querySelectorAll(".brand").forEach(brand => {
      const image = new Image();
      image.alt = "Kinha Despachante Veicular";
      image.className = "brand-image";
      image.onload = () => { brand.replaceChildren(image); };
      image.src = settings.logo;
    });
  }
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("navigation");
  const close = () => {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menu");
    navigation.classList.remove("open");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    if (open) close();
    else {
      menu.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-label", "Fechar menu");
      navigation.classList.add("open");
    }
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = form.nome.value.trim();
    const service = form.servico.value;
    const message = form.mensagem.value.trim();
    if (!service) { form.servico.reportValidity(); return; }
    const text = ["Olá, Kinha!", name ? "Meu nome é " + name + "." : "", "Gostaria de atendimento sobre: " + service + ".", message].filter(Boolean).join("\n");
    window.location.href = whatsappUrl(text);
  });
  document.getElementById("year").textContent = new Date().getFullYear();
});
