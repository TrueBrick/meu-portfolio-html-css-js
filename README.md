# Portfólio · Rodrigo Guimarães Oliveira

Site pessoal com meus projetos, trajetória e contato. Estudante de Engenharia de Software na FIAP, com foco em back-end Python e IA aplicada.

**Site publicado:** https://rgoliveira-dev.github.io/

Começou como exercício de HTML, CSS e JavaScript em agosto de 2026 e foi refeito em dezembro de 2026 como portfólio. A primeira versão continua no repositório, em [`estudos/`](estudos/).

## O que tem no site

Uma página só, dividida em seções:

1. **Abertura:** foto, nome, posicionamento e chamadas para projetos e contato.
2. **Sobre mim:** a passagem da gestão de um negócio próprio para a engenharia de software.
3. **Projetos selecionados:** AquaAlert, API do Relatório de Investimentos, StudyRound e Coletor de PDFs, cada um com problema, solução, tecnologias, minha contribuição, situação atual e links.
4. **Tecnologias e aprendizado:** separado entre o que já usei, o que estou estudando e o que vem a seguir.
5. **Trajetória:** linha do tempo curta, de julho de 2026 ao próximo passo.
6. **Contato:** e-mail com `mailto`, botão de copiar, LinkedIn e GitHub.

## Estrutura

```
index.html              página principal
404.html                página de erro do GitHub Pages
assets/
  css/input.css         fonte do CSS (Tailwind + tokens da paleta)
  css/site.css          CSS gerado pelo build, é ele que o site carrega
  js/main.js            menu do celular, copiar e-mail, animação de entrada
  fonts/                IBM Plex Sans e IBM Plex Mono (arquivos locais)
  img/                  foto, capturas dos projetos, favicon e imagem de compartilhamento
estudos/                primeira versão do site, mantida como registro
.github/workflows/      confere se o site.css está atualizado em cada push
```

## Como rodar

Precisa de Node.js 18 ou mais novo.

```bash
npm install          # instala o Tailwind CSS (só para desenvolvimento)
npm run dev          # recompila o CSS a cada alteração
npm run serve        # em outro terminal: abre o site em http://localhost:8000
```

Antes de publicar:

```bash
npm run build        # gera assets/css/site.css minificado
git add . && git commit -m "..." && git push
```

O GitHub Pages publica a branch `main` direto, sem etapa de build no servidor. Por isso o `site.css` gerado vai no commit. O workflow `css-atualizado.yml` roda o build de novo no GitHub e falha se o arquivo commitado estiver diferente, o que pega o caso de eu mudar uma classe no HTML e esquecer de rodar `npm run build`.

## Decisões de design

### Paleta: "Grafite e sálvia"

Explorei paletas no Coolors a partir de duas referências: a família de azuis grafite da paleta *Midnight Ocean Depths* e o verde sálvia `#A3B18A` de uma paleta de tons de sálvia. Montei duas opções e testei o contraste de cada combinação usada.

| Opção | Cores | Resultado |
|---|---|---|
| **A. Grafite e sálvia (escolhida)** | `#11151C` `#19212E` `#1F4266` `#A3B18A` `#EEF2F5` · [ver no Coolors](https://coolors.co/11151c-19212e-1f4266-a3b18a-eef2f5) | Todas as combinações de texto passam AA; continua a identidade do banner do meu GitHub |
| B. Gelo e azul-marinho | `#F3F5F7` `#FFFFFF` `#0B132B` `#3A506B` `#588157` · [ver no Coolors](https://coolors.co/f3f5f7-ffffff-0b132b-3a506b-588157) | Bonita, mas o verde `#588157` fica em 4,1:1 sobre o fundo e não passa AA em texto pequeno |

Função de cada cor e contraste medido (WCAG):

| Token | Cor | Uso | Contraste |
|---|---|---|---|
| `ink` | `#11151C` | fundo da página | base |
| `panel` | `#19212E` | cartões e blocos | base |
| `ice` | `#EEF2F5` | texto principal | 16,3:1 no fundo, 14,4:1 no cartão |
| `mute` | `#A6AFBA` | texto secundário | 8,2:1 no fundo, 7,3:1 no cartão |
| `sage` | `#A3B18A` | links, destaques, botão principal | 8,0:1 no fundo; texto `ink` sobre o botão 8,0:1 |
| `sage-hi` | `#B9C5A3` | hover e contorno de foco | texto `ink` sobre ele 10,1:1 |
| `steel` | `#8FA7C2` | rótulos e datas | 7,4:1 no fundo |
| `deep` | `#1F4266` | elementos gráficos (tijolos, marcadores) | decorativo |
| `edge` | `#5B6B80` | borda de botões secundários | 3,4:1 (mínimo para componentes é 3:1) |

As cores ficam em variáveis no bloco `@theme` do `input.css`. O Tailwind transforma cada uma em classes como `bg-ink`, `text-sage` e `border-line`.

### Tipografia e detalhes

- **IBM Plex Sans** para texto e **IBM Plex Mono** para rótulos, datas e trechos de código. São as mesmas famílias do banner do meu GitHub. Os arquivos ficam no próprio repositório, então o site não depende do Google Fonts.
- O único elemento gráfico é a escada de tijolos, que também está no banner do GitHub e no favicon.
- Sem partículas, efeito de digitação ou animação contínua. A única animação é a entrada suave das seções, desligada para quem pede menos movimento no sistema.

### Conteúdo

- Nenhuma barra de porcentagem, contador ou depoimento. Tecnologias aparecem em três grupos: usei em projetos, estudando agora e próximos estudos.
- Cada projeto diz o tipo (individual, em grupo, protótipo, MVP) e a situação real. O AquaAlert credita a equipe inteira. O StudyRound informa que a base foi criada com apoio do Google AI Studio e que login, sincronização e testes ainda não existem.
- Só o AquaAlert tem botão de demonstração, porque é o único com versão publicada e acessível.
- As imagens dos projetos são capturas reais: o simulador do AquaAlert, a documentação gerada pelo FastAPI e a tela do StudyRound rodando localmente. O Coletor de PDFs não tem interface, então aparece só o fluxo descrito no README dele.

### Formulário de contato

A versão anterior tinha um formulário que não enviava nada. Troquei por contato direto: link `mailto`, botão de copiar o e-mail com mensagem de sucesso ou de falha e links para LinkedIn e GitHub. Assim não preciso de serviço externo nem de chave de API, e ninguém recebe uma confirmação falsa de envio. O formulário antigo continua em `estudos/` com aviso de que é um exercício e o botão desativado.

## Técnicas aplicadas e como estudar o código

Sugestão de ordem de leitura:

1. **`index.html` de cima para baixo.** Repare nas tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`), no link "Pular para o conteúdo", nos `aria-labelledby` que ligam cada seção ao seu título e no uso de `dl`/`dt`/`dd` para os pares "Problema / Solução".
2. **`assets/css/input.css`.** O bloco `@theme` define os tokens; `@layer components` cria classes reaproveitadas (`.btn`, `.tag`, `.link`); o final mostra como esconder o menu e preparar a animação só quando o `<html>` tem a classe `js`.
3. **Classes do Tailwind no HTML.** Grid e Flexbox aparecem como `grid md:grid-cols-2`, `flex flex-wrap gap-3`. O prefixo `md:` aplica a regra a partir de 768 px (mobile first); `max-md:` aplica só abaixo disso.
4. **`assets/js/main.js`.** Três blocos independentes: menu acessível (`aria-expanded`, tecla Esc, fechar ao escolher um link), cópia do e-mail com `async/await` e `try/catch`, e `IntersectionObserver` para a entrada das seções.

Pontos que vale testar com as próprias mãos:

- Navegue só com a tecla Tab e veja o contorno de foco em cada link e botão.
- Desative o JavaScript no navegador: o menu aparece aberto, o botão de copiar some e todo o conteúdo continua visível.
- Ative "reduzir movimento" no sistema operacional: as seções aparecem sem animação.
- Mude uma classe no HTML sem rodar `npm run build` e veja o estilo faltar. É por isso que o build existe.

## Validação

Feita em 2 de dezembro de 2026:

- **Responsividade:** 390 px (celular), 820 px (tablet) e 1440 px (desktop), sem rolagem horizontal.
- **Interações:** menu abre, fecha com Esc e devolve o foco ao botão; copiar e-mail mostra "E-mail copiado." e, simulando falha, mostra a mensagem de erro.
- **Sem JavaScript:** conteúdo completo e menu visível.
- **axe-core 4 (WCAG 2.1 AA + boas práticas):** 0 violações na página principal e na página de exercícios.
- **Lighthouse (local):** 100 em desempenho, acessibilidade, boas práticas e SEO, no celular e no desktop.
- **PageSpeed Insights no site publicado:** 100 nas quatro categorias no celular (FCP 0,9 s, LCP 0,9 s, CLS 0) e no desktop. A primeira medição deu 91 no celular por causa da mudança de layout do menu; a correção está em *Decisões e aprendizados*.
- **Console:** sem erros.

## Decisões e aprendizados

- **Tailwind compilado, não o CDN.** O CDN do Tailwind serve para testar e manda para o navegador um script que gera o CSS em tempo real. O build local gera só as classes usadas, e o `site.css` final ficou com cerca de 23 KB.
- **Classes escritas por inteiro.** O Tailwind lê os arquivos como texto e só gera o que encontra. Uma classe montada no JavaScript, como `"text-" + cor`, nunca seria gerada. Por isso o script só liga e desliga atributos (`data-open`, `hidden`) e quem decide a aparência é o CSS.
- **Melhoria progressiva sem a página pular.** Na primeira versão, a classe `js` era colocada pelo `main.js`, que carrega com `defer`. No celular o menu aparecia aberto e depois recolhia, e o PageSpeed acusou mudança de layout (CLS 0,19). Agora um script curto no `<head>` coloca a classe antes da primeira pintura e a retira se o `main.js` não carregar, então nada fica escondido se o script falhar.
- **Grid precisa de `min-w-0`.** O bloco de código JSON estourava a largura no celular, porque um item de grid não encolhe abaixo do conteúdo. A correção foi `[&>*]:min-w-0` nos containers dos projetos.
- **Caminhos relativos.** Todos os arquivos são chamados como `assets/...`, sem barra no começo, para funcionar tanto em `rgoliveira-dev.github.io/` quanto num subdiretório.

## Pendências

- Trocar a captura do StudyRound quando ele tiver uma versão publicada.
- Versão em inglês do site, quando houver demanda.
