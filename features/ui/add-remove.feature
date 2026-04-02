# language: pt
Funcionalidade: Adicionar e remover elementos
  História:
    Como usuário, quero adicionar e remover botões dinamicamente,
    para validar o comportamento de componentes criados em tempo de execução.

  Cenário: Adicionar dois elementos
    Dado que eu estou na página de adicionar e remover elementos
    Quando eu clico no botão Add Element 2 vezes
    Então devem existir 2 botões Delete visíveis

  Cenário: Remover um elemento existente
    Dado que eu estou na página de adicionar e remover elementos
    Quando eu clico no botão Add Element 1 vez
    E eu clico em Delete uma vez
    Então devem existir 0 botões Delete visíveis
