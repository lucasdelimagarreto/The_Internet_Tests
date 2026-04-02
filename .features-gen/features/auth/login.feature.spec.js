// Generated from: features\auth\login.feature
import { test } from "playwright-bdd";

test.describe('Login', () => {

  test('Login com sucesso', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de login', null, { page }); 
    await When('eu informo o usuário "tomsmith" e a senha "SuperSecretPassword!"', null, { page }); 
    await Then('a área segura deve ser exibida', null, { page }); 
  });

  test('Login com usuário inválido', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de login', null, { page }); 
    await When('eu informo o usuário "usuario-invalido" e a senha "SuperSecretPassword!"', null, { page }); 
    await Then('uma mensagem de erro de usuário inválido deve ser exibida', null, { page }); 
  });

  test('Login com senha inválida', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de login', null, { page }); 
    await When('eu informo o usuário "tomsmith" e a senha "senha-invalida"', null, { page }); 
    await Then('uma mensagem de erro de senha inválida deve ser exibida', null, { page }); 
  });

  test('Logout com sucesso', async ({ Given, When, Then, And, page }) => { 
    await Given('que eu estou na página de login', null, { page }); 
    await When('eu informo o usuário "tomsmith" e a senha "SuperSecretPassword!"', null, { page }); 
    await And('eu clico em logout', null, { page }); 
    await Then('uma mensagem de logout deve ser exibida', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\auth\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de login","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando eu informo o usuário \"tomsmith\" e a senha \"SuperSecretPassword!\"","stepMatchArguments":[{"group":{"start":21,"value":"\"tomsmith\"","children":[{"start":22,"value":"tomsmith","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"SuperSecretPassword!\"","children":[{"start":43,"value":"SuperSecretPassword!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então a área segura deve ser exibida","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de login","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando eu informo o usuário \"usuario-invalido\" e a senha \"SuperSecretPassword!\"","stepMatchArguments":[{"group":{"start":21,"value":"\"usuario-invalido\"","children":[{"start":22,"value":"usuario-invalido","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"SuperSecretPassword!\"","children":[{"start":51,"value":"SuperSecretPassword!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então uma mensagem de erro de usuário inválido deve ser exibida","stepMatchArguments":[]}]},
  {"pwTestLine":18,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de login","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando eu informo o usuário \"tomsmith\" e a senha \"senha-invalida\"","stepMatchArguments":[{"group":{"start":21,"value":"\"tomsmith\"","children":[{"start":22,"value":"tomsmith","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"senha-invalida\"","children":[{"start":43,"value":"senha-invalida","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então uma mensagem de erro de senha inválida deve ser exibida","stepMatchArguments":[]}]},
  {"pwTestLine":24,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":25,"gherkinStepLine":23,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de login","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"Quando eu informo o usuário \"tomsmith\" e a senha \"SuperSecretPassword!\"","stepMatchArguments":[{"group":{"start":21,"value":"\"tomsmith\"","children":[{"start":22,"value":"tomsmith","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"SuperSecretPassword!\"","children":[{"start":43,"value":"SuperSecretPassword!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"E eu clico em logout","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Então uma mensagem de logout deve ser exibida","stepMatchArguments":[]}]},
]; // bdd-data-end