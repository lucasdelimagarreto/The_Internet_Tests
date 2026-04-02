// Generated from: features\ui\add-remove.feature
import { test } from "playwright-bdd";

test.describe('Adicionar e remover elementos', () => {

  test('Adicionar dois elementos', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de adicionar e remover elementos', null, { page }); 
    await When('eu clico no botão Add Element 2 vezes', null, { page }); 
    await Then('devem existir 2 botões Delete visíveis', null, { page }); 
  });

  test('Remover um elemento existente', async ({ Given, When, Then, And, page }) => { 
    await Given('que eu estou na página de adicionar e remover elementos', null, { page }); 
    await When('eu clico no botão Add Element 1 vez', null, { page }); 
    await And('eu clico em Delete uma vez', null, { page }); 
    await Then('devem existir 0 botões Delete visíveis', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\ui\\add-remove.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de adicionar e remover elementos","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando eu clico no botão Add Element 2 vezes","stepMatchArguments":[{"group":{"start":30,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":9,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então devem existir 2 botões Delete visíveis","stepMatchArguments":[{"group":{"start":14,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":12,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de adicionar e remover elementos","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando eu clico no botão Add Element 1 vez","stepMatchArguments":[{"group":{"start":30,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"E eu clico em Delete uma vez","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Então devem existir 0 botões Delete visíveis","stepMatchArguments":[{"group":{"start":14,"value":"0","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end