# language: pt
Funcionalidade: Dropdown
  História:
    Como usuário, quero selecionar uma opção em uma lista suspensa,
    para refletir corretamente minha escolha no formulário.

  Cenário: Selecionar Option 1
    Dado que eu estou na página de dropdown
    Quando eu seleciono a opção "Option 1"
    Então a opção "Option 1" deve ficar selecionada

  Cenário: Selecionar Option 2
    Dado que eu estou na página de dropdown
    Quando eu seleciono a opção "Option 2"
    Então a opção "Option 2" deve ficar selecionada
