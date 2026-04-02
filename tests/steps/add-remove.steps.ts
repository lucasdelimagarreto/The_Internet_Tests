import { AddRemovePage } from '../pages/AddRemovePage';
import { Given, When, Then } from '../support/bdd';

Given('que eu estou na página de adicionar e remover elementos', async ({ page }) => {
  const addRemovePage = new AddRemovePage(page);
  await addRemovePage.goto();
});

When(/^eu clico no botão Add Element (\d+) vez(?:es)?$/, async ({ page }, times: string) => {
  const addRemovePage = new AddRemovePage(page);
  const amount = Number(times);

  for (let i = 0; i < amount; i += 1) {
    await addRemovePage.addElement();
  }
});

When('eu clico em Delete uma vez', async ({ page }) => {
  const addRemovePage = new AddRemovePage(page);
  await addRemovePage.removeElement();
});

Then('devem existir {int} botões Delete visíveis', async ({ page }, count: number) => {
  const addRemovePage = new AddRemovePage(page);
  await addRemovePage.expectDeleteButtons(count);
});
