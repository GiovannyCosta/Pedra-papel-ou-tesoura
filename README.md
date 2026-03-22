# 🪨📄✂️ Pedra, Papel e Tesoura

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

Um projeto simples do clássico jogo "Pedra, Papel e Tesoura", desenvolvido com duas interfaces diferentes: uma versão interativa para navegadores Web e uma versão via linha de comando (CLI) rodando no terminal.

## Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend/CLI:** Node.js
- **Dependências:** `prompt-sync` (para capturar entradas do usuário no terminal)

## 🎮 Como Jogar

Você pode escolher jogar pelo navegador (com interface gráfica) ou pelo terminal (modo texto):

### 🌐 Opção 1: Versão Web (Navegador)

Ideal para jogar com uma interface gráfica e acompanhar um placar contínuo.

1. Navegue até a pasta do projeto.
2. Abra o arquivo `index.html` em qualquer navegador web.
3. Clique nos botões **Pedra**, **Papel** ou **Tesoura** para jogar contra o Bot!

### 💻 Opção 2: Versão Terminal (Node.js / CLI)

Ideal para partidas rápidas direto da linha de comando.

**Pré-requisitos:** Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. Clone este repositório ou baixe os arquivos para o seu computador.
2. Abra o terminal na pasta raiz do projeto.
3. Instale as dependências necessárias executando o comando abaixo:
   ```bash
   npm install prompt-sync
   ```
4. Execute o arquivo do jogo com o comando:
    ```bash
    node model.js
    ```
