# language: pt
Funcionalidade: Checkboxes
  História:
    Como usuário, quero marcar e desmarcar checkboxes,
    para registrar corretamente minhas seleções.

  Cenário: Marcar checkbox desmarcado
    Dado que eu estou na página de checkboxes
    Quando eu marco o checkbox 1
    Então o checkbox 1 deve permanecer marcado

  Cenário: Desmarcar checkbox previamente marcado
    Dado que eu estou na página de checkboxes
    Quando eu desmarco o checkbox 2
    Então o checkbox 2 deve permanecer desmarcado
