import { expect, Page } from '@playwright/test';

export class CheckboxesPage {
  constructor(private readonly page: Page) {}

  checkbox(index: number) {
    return this.page.locator('input[type="checkbox"]').nth(index - 1);
  }

  async goto() {
    await this.page.goto('/checkboxes');
  }

  async markCheckbox(index: number) {
    await this.checkbox(index).check();
  }

  async unmarkCheckbox(index: number) {
    await this.checkbox(index).uncheck();
  }

  async expectChecked(index: number) {
    await expect(this.checkbox(index)).toBeChecked();
  }

  async expectUnchecked(index: number) {
    await expect(this.checkbox(index)).not.toBeChecked();
  }
}
