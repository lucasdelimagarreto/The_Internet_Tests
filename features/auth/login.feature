# language: pt
Funcionalidade: Login
  História:
    Como usuário do sistema, quero autenticar com credenciais válidas e inválidas,
    para acessar a área segura apenas quando meus dados estiverem corretos.

  Cenário: Login com sucesso
    Dado que eu estou na página de login
    Quando eu informo o usuário "tomsmith" e a senha "SuperSecretPassword!"
    Então a área segura deve ser exibida

  Cenário: Login com usuário inválido
    Dado que eu estou na página de login
    Quando eu informo o usuário "usuario-invalido" e a senha "SuperSecretPassword!"
    Então uma mensagem de erro de usuário inválido deve ser exibida

  Cenário: Login com senha inválida
    Dado que eu estou na página de login
    Quando eu informo o usuário "tomsmith" e a senha "senha-invalida"
    Então uma mensagem de erro de senha inválida deve ser exibida

  Cenário: Logout com sucesso
    Dado que eu estou na página de login
    Quando eu informo o usuário "tomsmith" e a senha "SuperSecretPassword!"
    E eu clico em logout
    Então uma mensagem de logout deve ser exibida
