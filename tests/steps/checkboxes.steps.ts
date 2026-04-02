import { CheckboxesPage } from '../pages/CheckboxesPage';
import { Given, When, Then } from '../support/bdd';

Given('que eu estou na página de checkboxes', async ({ page }) => {
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.goto();
});

When('eu marco o checkbox {int}', async ({ page }, index: number) => {
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.markCheckbox(index);
});

When('eu desmarco o checkbox {int}', async ({ page }, index: number) => {
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.unmarkCheckbox(index);
});

Then('o checkbox {int} deve permanecer marcado', async ({ page }, index: number) => {
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.expectChecked(index);
});

Then('o checkbox {int} deve permanecer desmarcado', async ({ page }, index: number) => {
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.expectUnchecked(index);
});
