# 🌐 Site de Perfil — HTML, CSS e JavaScript

Site pessoal simples, construído do zero (sem frameworks) para praticar os fundamentos de front-end — projeto do Bloco 0 (Web) do Ciclo 2.

## O que tem

- **`index.html`** — página inicial com foto, apresentação e cartões de interesses, em layout Flexbox responsivo.
- **`contato.html`** — formulário de contato (nome, e-mail, idade, mensagem) com validação nativa (`required`).
- **`interativo.html`** — demo de manipulação de DOM: contador de cliques atualizado em tempo real.
- **`style.css`** — box model, seletores, Flexbox (menu e galeria de cartões) e media query para responsividade (`@media max-width: 600px`).
- **`script.js`** / **`interativo.js`** — fundamentos de JavaScript (variáveis, funções, condicionais) e manipulação de DOM/eventos (`querySelector`, `addEventListener`).

## Como rodar

Não precisa de servidor nem instalação — é só abrir os arquivos `.html` direto no navegador (ou usar a extensão *Live Server* do VS Code para melhor experiência).

## Conceitos aplicados

- HTML semântico (`header`, `main`, `section`, `footer`, `nav`)
- CSS: seletores (tag/classe/id), box model, Flexbox, responsividade com media queries, unidades `rem`
- JavaScript: variáveis (`let`/`const`), funções, condicionais, seleção de elementos (DOM) e eventos (`click`)
- Formulário HTML com validação nativa

## Tecnologias

- HTML5, CSS3, JavaScript (ES6+) — sem frameworks ou bibliotecas externas

---

*Projeto do Diário Técnico DevOS-Rodrigo — Bloco 0 (Web) / Ciclo 2 — Web e Backend. Continuação natural: [cotacao-cripto](https://github.com/rgoliveira-dev/cotacao-cripto), o projeto que consome uma API pública.*

## Decisões e aprendizados

> Projeto de estudo do meu percurso de transição para engenharia de software. As decisões abaixo foram registradas no meu diário técnico nos dias em que o projeto foi construído.

- **Flexbox é hierarquia: estiliza-se o container, não os filhos.** O `display: flex` vai no pai, que passa a organizar os filhos. Levei um tempo para parar de tentar alinhar elemento por elemento.
- **`justify-content` e `align-items` não são intercambiáveis.** Um age no eixo principal (horizontal por padrão), outro no eixo cruzado. Trocar os dois é o erro que mais me custou tempo no CSS.
- **`gap` no container em vez de `margin` em cada filho.** Uma declaração no pai resolve o espaçamento inteiro e não deixa margem sobrando na ponta.
- **`<div>` para container de layout, e só para isso.** Não existe tag semântica para "caixa que agrupa por motivo visual" — nos outros casos usei `header`, `main`, `section`, `nav` e `footer`, que é o que descreve o conteúdo.
- **`flex-wrap: wrap` como base da responsividade.** Quando não cabe, os cartões quebram para a linha de baixo sozinhos; a media query em `max-width: 600px` só ajusta o que o wrap não resolve.
- **Validação nativa do HTML (`required`, `type="email"`) antes de JavaScript.** O formulário de contato não precisa de script para barrar campo vazio.

### Escopo assumido

É um site estático, sem back-end: o formulário de contato não envia nada. A intenção do projeto era treinar os fundamentos de estrutura, layout e DOM — conectar o formulário a uma API é o passo seguinte, não uma parte faltando por descuido.
