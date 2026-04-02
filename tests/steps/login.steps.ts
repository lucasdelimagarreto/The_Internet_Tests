import { LoginPage } from '../pages/LoginPage';
import { Given, When, Then } from '../support/bdd';

Given('que eu estou na página de login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
});

When('eu informo o usuário {string} e a senha {string}', async ({ page }, username: string, password: string) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
});

Then('a área segura deve ser exibida', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.expectSecureArea();
});

Then('uma mensagem de erro de usuário inválido deve ser exibida', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.expectInvalidUsernameError();
});

Then('uma mensagem de erro de senha inválida deve ser exibida', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.expectInvalidPasswordError();
});

When('eu clico em logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.logout();
});

Then('uma mensagem de logout deve ser exibida', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.expectLogoutMessage();
});
