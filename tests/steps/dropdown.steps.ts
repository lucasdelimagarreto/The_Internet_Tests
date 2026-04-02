import { DropdownPage } from '../pages/DropdownPage';
import { Given, When, Then } from '../support/bdd';

Given('que eu estou na página de dropdown', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);
  await dropdownPage.goto();
});

When('eu seleciono a opção {string}', async ({ page }, option: string) => {
  const dropdownPage = new DropdownPage(page);
  await dropdownPage.selectOptionByLabel(option);
});

Then('a opção {string} deve ficar selecionada', async ({ page }, option: string) => {
  const dropdownPage = new DropdownPage(page);
  await dropdownPage.expectSelected(option);
});
