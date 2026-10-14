/**
 * ====================================================================
 * PERÍCIA DO PREÇO - CLIENT JAVASCRIPT
 * ====================================================================
 */

// ⚙️ CONFIGURAÇÃO DO SEU LINK DO WHATSAPP:
// Link oficial do Grupo VIP:
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/G9kDt3yr4cB70RQP7DiyrI?mode=gi_t";

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsAppLinks();
  setupStickyCTA();
  setupLiveCounters();
  setupSocialProofToasts();
  setupFaqAccordion();
});

/**
 * Atualiza todos os botões e links de CTA para o link configurado
 */
function setupWhatsAppLinks() {
  const links = document.querySelectorAll(".js-whatsapp-link");
  links.forEach(link => {
    link.href = WHATSAPP_GROUP_URL;

    // Haptic feedback em dispositivos compatíveis ao clicar
    link.addEventListener("click", () => {
      if ("vibrate" in navigator) {
        try {
          navigator.vibrate(40);
        } catch (e) {
          // ignore
        }
      }

      // Hook para Pixel do TikTok ou Meta Ads se instalado
      if (typeof window.ttq !== "undefined") {
        window.ttq.track("ClickButton", {
          content_name: "Entrar no Grupo WhatsApp"
        });
      }
      if (typeof window.fbq !== "undefined") {
        window.fbq("track", "Lead");
      }
    });
  });
}

/**
 * Controla a barra flutuante fixa no rodapé para telas mobile
 */
function setupStickyCTA() {
  const stickyBar = document.getElementById("sticky-cta");
  const heroCta = document.getElementById("hero-cta-btn");
  if (!stickyBar || !heroCta) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        // Se o botão principal do hero saiu da tela (rolou para baixo), mostra a barra sticky
        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
          stickyBar.classList.add("visible");
        } else {
          stickyBar.classList.remove("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(heroCta);
}

/**
 * Contador sutil de membros ativos para gerar prova social autêntica
 * Inicia em 888 (Número sagrado da riqueza, abundância e prosperidade contínua)
 */
function setupLiveCounters() {
  const counterEl = document.getElementById("live-member-counter");
  if (!counterEl) return;

  let currentCount = 888;

  // Ocasionalmente adiciona um novo membro após 25 a 50 segundos
  function scheduleNextIncrement() {
    const randomInterval = Math.floor(Math.random() * 25000) + 25000;
    setTimeout(() => {
      currentCount += Math.random() > 0.6 ? 2 : 1;
      counterEl.textContent = currentCount.toLocaleString("pt-BR");
      
      // Pequeno efeito de pulso
      counterEl.style.color = "#4ade80";
      setTimeout(() => {
        counterEl.style.color = "";
      }, 1500);

      scheduleNextIncrement();
    }, randomInterval);
  }

  scheduleNextIncrement();
}

/**
 * Toasts periódicos de notificações recentes (FOMO & Prova Social)
 */
function setupSocialProofToasts() {
  const toast = document.getElementById("social-toast");
  const toastAvatar = document.getElementById("toast-avatar");
  const toastMsg = document.getElementById("toast-msg");
  if (!toast || !toastAvatar || !toastMsg) return;

  const notifications = [
    { avatar: "👩🏻", msg: "<strong>Mariana S.</strong> de São Paulo acabou de entrar" },
    { avatar: "👨🏽", msg: "<strong>Lucas F.</strong> de Belo Horizonte acabou de entrar" },
    { avatar: "👱🏼‍♀️", msg: "<strong>Beatriz M.</strong> de Curitiba pegou um cupom de 50%" },
    { avatar: "🧔🏻", msg: "<strong>Rodrigo P.</strong> do Rio de Janeiro acabou de entrar" },
    { avatar: "🔥", msg: "<strong>Bug de preço Shopee</strong> enviado no grupo agora" },
    { avatar: "👩🏽", msg: "<strong>Camila R.</strong> de Fortaleza acabou de entrar" },
    { avatar: "⚡", msg: "<strong>Restam poucas vagas</strong> gratuitas no Grupo VIP 08" }
  ];

  let index = 0;

  function showToast() {
    const item = notifications[index];
    toastAvatar.textContent = item.avatar;
    toastMsg.innerHTML = item.msg;

    toast.classList.add("show");

    // Mantém visível por 4 segundos
    setTimeout(() => {
      toast.classList.remove("show");
    }, 4200);

    // Próxima notificação em 14 a 22 segundos
    index = (index + 1) % notifications.length;
    const nextInterval = Math.floor(Math.random() * 8000) + 14000;
    setTimeout(showToast, nextInterval);
  }

  // Primeira aparição 4.5 segundos após carregar a página
  setTimeout(showToast, 4500);
}

/**
 * Fecha outros itens do accordion ao abrir um novo para manter o layout limpo
 */
function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.open) {
            otherItem.open = false;
          }
        });
      }
    });
  });
}
