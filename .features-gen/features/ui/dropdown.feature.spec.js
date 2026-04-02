// Generated from: features\ui\dropdown.feature
import { test } from "playwright-bdd";

test.describe('Dropdown', () => {

  test('Selecionar Option 1', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de dropdown', null, { page }); 
    await When('eu seleciono a opção "Option 1"', null, { page }); 
    await Then('a opção "Option 1" deve ficar selecionada', null, { page }); 
  });

  test('Selecionar Option 2', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de dropdown', null, { page }); 
    await When('eu seleciono a opção "Option 2"', null, { page }); 
    await Then('a opção "Option 2" deve ficar selecionada', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\ui\\dropdown.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de dropdown","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando eu seleciono a opção \"Option 1\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Option 1\"","children":[{"start":22,"value":"Option 1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então a opção \"Option 1\" deve ficar selecionada","stepMatchArguments":[{"group":{"start":8,"value":"\"Option 1\"","children":[{"start":9,"value":"Option 1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":12,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de dropdown","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando eu seleciono a opção \"Option 2\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Option 2\"","children":[{"start":22,"value":"Option 2","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então a opção \"Option 2\" deve ficar selecionada","stepMatchArguments":[{"group":{"start":8,"value":"\"Option 2\"","children":[{"start":9,"value":"Option 2","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end