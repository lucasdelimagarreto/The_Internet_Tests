// Generated from: features\ui\checkboxes.feature
import { test } from "playwright-bdd";

test.describe('Checkboxes', () => {

  test('Marcar checkbox desmarcado', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de checkboxes', null, { page }); 
    await When('eu marco o checkbox 1', null, { page }); 
    await Then('o checkbox 1 deve permanecer marcado', null, { page }); 
  });

  test('Desmarcar checkbox previamente marcado', async ({ Given, When, Then, page }) => { 
    await Given('que eu estou na página de checkboxes', null, { page }); 
    await When('eu desmarco o checkbox 2', null, { page }); 
    await Then('o checkbox 2 deve permanecer desmarcado', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\ui\\checkboxes.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de checkboxes","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando eu marco o checkbox 1","stepMatchArguments":[{"group":{"start":20,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":9,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então o checkbox 1 deve permanecer marcado","stepMatchArguments":[{"group":{"start":11,"value":"1","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":12,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Dado que eu estou na página de checkboxes","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando eu desmarco o checkbox 2","stepMatchArguments":[{"group":{"start":23,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":15,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então o checkbox 2 deve permanecer desmarcado","stepMatchArguments":[{"group":{"start":11,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
]; // bdd-data-end