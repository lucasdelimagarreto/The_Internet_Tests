import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async expectSecureArea() {
    await expect(this.page).toHaveURL(/.*\/secure/);
    await expect(this.page.locator('#flash')).toContainText('You logged into a secure area!');
  }

  async expectInvalidUsernameError() {
    await expect(this.page.locator('#flash')).toContainText('Your username is invalid!');
  }

  async expectInvalidPasswordError() {
    await expect(this.page.locator('#flash')).toContainText('Your password is invalid!');
  }

  async logout() {
    await this.page.getByRole('link', { name: 'Logout' }).click();
  }

  async expectLogoutMessage() {
    await expect(this.page).toHaveURL(/.*\/login/);
    await expect(this.page.locator('#flash')).toContainText('You logged out of the secure area!');
  }
}
