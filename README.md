# Escala de vigilantes

Página que monta a escala de um posto de vigilância com três vigilantes em rodízio, pensada para consulta rápida no celular.

## O que faz
- Recebe uma data de início e lista os 30 dias seguintes, com a ordem do 1º, 2º e 3º vigilante em cada dia.
- Mantém três rodízios separados: segunda a sexta, sábados e domingos.
- Tem uma tela de ajuste para escolher quem começa em cada um dos três rodízios.
- Guarda esse ajuste no navegador, então ele continua na próxima visita.
- Destaca sábados e domingos na tabela.

## Como fiz
- HTML, CSS e JavaScript puros, sem build.
- A escala é calculada, não digitada: o código conta quantos dias de cada tipo passaram desde uma data base (1º de janeiro de 2026) até a data escolhida e aplica `(giros + deslocamento) % 3` para achar o vigilante da vez. Assim qualquer data dá o mesmo resultado, sem guardar a escala pronta.
- A lista de vigilantes é um array no início de `js/script.js`.
- O ajuste inicial usa `localStorage`.
- Viewport e tabela pensados para tela de celular.
- Limitação conhecida: o cálculo não considera feriados nem trocas pontuais.

## Tecnologias
`HTML` `CSS` `JavaScript`

## Como rodar
Abra o `index.html` no navegador, escolha a data de início e toque em "Ver Escala Mensal".

## Acesse
https://ricardovsantos.github.io/usp_escala_seguranca/

## Autor
Ricardo Vieira dos Santos · [Portfólio](https://portifolio.ricardosantosdev.tech) · [LinkedIn](https://www.linkedin.com/in/ricardo-santos-0ba84b384)
