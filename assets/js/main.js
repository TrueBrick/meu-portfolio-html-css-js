// Interações do site. Tudo aqui é melhoria: sem JavaScript o conteúdo
// continua completo, o menu aparece aberto e o e-mail segue clicável.

// Avisa o script do <head> que este arquivo carregou. Sem este aviso,
// a classe "js" é retirada e o menu e as seções aparecem sem depender do script.
window.siteReady = true;
document.documentElement.classList.add("js");

// ---------------------------------------------------------------
// 1. Menu no celular
// ---------------------------------------------------------------
const botaoMenu = document.querySelector("[data-nav-toggle]");
const menu = document.querySelector("#menu");
const rotuloMenu = document.querySelector("[data-nav-label]");

function abrirMenu(abrir) {
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  rotuloMenu.textContent = abrir ? "Fechar" : "Menu";
  if (abrir) {
    menu.setAttribute("data-open", "");
  } else {
    menu.removeAttribute("data-open");
  }
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    const estaAberto = botaoMenu.getAttribute("aria-expanded") === "true";
    abrirMenu(!estaAberto);
  });

  // Fecha ao escolher um link (a página rola até a seção)
  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) abrirMenu(false);
  });

  // Fecha com Esc e devolve o foco ao botão
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") {
      abrirMenu(false);
      botaoMenu.focus();
    }
  });
}

// ---------------------------------------------------------------
// 2. Copiar e-mail, com retorno de sucesso ou falha
// ---------------------------------------------------------------
const botaoCopiar = document.querySelector("[data-copy]");
const statusCopia = document.querySelector("[data-copy-status]");

// Só mostra o botão se o navegador permite copiar por script
if (botaoCopiar && statusCopia && navigator.clipboard && window.isSecureContext) {
  botaoCopiar.hidden = false;
  let temporizador;

  botaoCopiar.addEventListener("click", async () => {
    const email = botaoCopiar.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      statusCopia.textContent = "E-mail copiado.";
    } catch (erro) {
      statusCopia.textContent = "Não foi possível copiar. Selecione o endereço acima.";
    }
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      statusCopia.textContent = "";
    }, 4000);
  });
}

// ---------------------------------------------------------------
// 3. Entrada suave das seções ao rolar a página
//    (o CSS ignora a animação para quem pede menos movimento)
// ---------------------------------------------------------------
const blocos = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  blocos.forEach((bloco) => observador.observe(bloco));
} else {
  blocos.forEach((bloco) => bloco.classList.add("is-visible"));
}
