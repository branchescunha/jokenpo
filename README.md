# Jokenpo

Jokenpo é uma aplicação web moderna do clássico jogo pedra, papel e tesoura, desenvolvida com foco em experiência do usuário, interatividade e design profissional.

O projeto transforma um jogo simples em uma experiência completa, com interface dinâmica, feedback visual, estatísticas de desempenho e histórico persistente, proporcionando uma navegação fluida e envolvente diretamente no navegador.

## Demonstração

Interface do projeto:

![Jokenpo](./prints/jokenpo-print-1.png)
![Jokenpo](./prints/jokenpo-print-2.png)

## Funcionalidades

- Jogo completo contra a máquina com lógica automatizada
- Escolha entre:
  - Pedra
  - Papel
  - Tesoura
- Feedback visual com animações:
  - Vitória
  - Derrota
  - Empate
- Sistema de pontuação em tempo real (Jogador vs Máquina)
- Exibição da escolha do jogador e da máquina
- Simulação de “pensamento” da máquina (delay visual)
- Painel de estatísticas:
  - Total de rodadas
  - Vitórias
  - Empates
  - Taxa de aproveitamento (%)
- Histórico de partidas com:
  - Resultado de cada rodada
  - Destaque para a rodada mais recente
- Limite inteligente de histórico para performance
- Persistência de dados utilizando LocalStorage
- Controles do sistema:
  - Novo jogo (zera placar)
  - Limpar histórico
  - Resetar todos os dados
- Regra do jogo exibida na interface
- Layout responsivo para diferentes dispositivos
- Interface moderna com identidade visual própria

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- LocalStorage

## Estrutura do projeto

```txt
jokenpo/
├── index.html
├── style.css
├── scripts.js
├── prints/
│   ├── jokenpo-print-1.png
│   └── jokenpo-print-2.png
└── README.md
```

## Autor

André Vinícius Branches Cunha