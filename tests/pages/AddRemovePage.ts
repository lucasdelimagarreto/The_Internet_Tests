import { expect, Page } from '@playwright/test';

export class AddRemovePage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/add_remove_elements/');
  }

  async addElement() {
    await this.page.getByRole('button', { name: 'Add Element' }).click();
  }

  async removeElement() {
    await this.page.getByRole('button', { name: 'Delete' }).click();
  }

  async expectDeleteButtons(count: number) {
    await expect(this.page.getByRole('button', { name: 'Delete' })).toHaveCount(count);
  }
}
