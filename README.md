<p align="center">
  <img src="./src/img/readme/trinca-banner.png" alt="TRINCA — Arena do Caos" width="100%">
</p>
<p align="center">
  <strong>Pedra, papel e tesoura transformado em uma arena rápida, responsiva e cheia de personalidade.</strong>
</p>

<p align="center">
  <a href="https://trincacaos.netlify.app/"><strong>Jogar agora</strong></a>
  ·
  <a href="https://github.com/GiovannyCosta/Pedra-papel-ou-tesoura">Repositório</a>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-323330?style=flat-square&logo=javascript&logoColor=F7DF1E">
  <img alt="Testes" src="https://img.shields.io/badge/testes-node%3Atest-c9ff3d?style=flat-square&logo=node.js&logoColor=111">
</p>

## Sobre

TRINCA — Arena do Caos é uma releitura do clássico Pedra, Papel e Tesoura. O jogador enfrenta um bot com escolhas balanceadas por ciclos embaralhados, efeitos sonoros, reações visuais e dois formatos de partida.

## Modos de jogo

- **Corrida até 10:** vence quem alcançar dez pontos primeiro.
- **Modo infinito:** o placar continua sem limite e a escala de progresso acompanha o maior resultado.

## Recursos

- Interface responsiva para celular, tablet e desktop.
- Controles por clique ou pelas teclas `1`, `2` e `3`.
- Intervalo de segurança entre jogadas para evitar cliques repetidos.
- Histórico dos últimos rounds e indicador de sequência.
- Sons, animações, reações do bot e celebrações especiais.
- Controle para ativar ou desativar o áudio.
- Respeito à preferência de redução de movimento do sistema.

## Executando localmente

Clone o projeto e abra o arquivo `index.html` no navegador. Não há etapa de build para a interface web.

```bash
git clone https://github.com/GiovannyCosta/Pedra-papel-ou-tesoura.git
cd Pedra-papel-ou-tesoura
```

Para executar a versão de terminal:

```bash
npm install
node model.js
```

## Testes

Os testes usam o executor nativo do Node.js e cobrem as regras da partida, empates, validação das jogadas, ciclo balanceado do bot e escala do modo infinito.

```bash
npm test
```

Para validar sintaxe e testes em um único comando:

```bash
npm run check
```

## Estrutura principal

```text
src/
  css/hand.css          Estilos e responsividade
  img/                  Ícones e banner do projeto
  js/game-core.js       Regras testáveis do jogo
  js/main.js            Interface, animações e áudio
  sounds/               Efeitos sonoros
tests/
  game-core.test.js     Testes unitários
```

## Publicação

O projeto está disponível no Netlify:

**https://trincacaos.netlify.app/**

<p align="center">
    Desenvolvido com ✂️🪨📄 e dedicação  por <strong>Giovanny Costa  | Arghata</strong>.
</p>
