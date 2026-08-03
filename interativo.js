const titulo = document.querySelector("#titulo");
const btn = document.querySelector("#btn");

let contador = 0;

btn.addEventListener("click", () => {
    contador = contador + 1;
    titulo.textContent = `Você clicou ${contador} vezes`;
});