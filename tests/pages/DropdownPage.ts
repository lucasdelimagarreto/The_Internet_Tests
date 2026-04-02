import { expect, Page } from '@playwright/test';

export class DropdownPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/dropdown');
  }

  async selectOptionByLabel(option: string) {
    await this.page.locator('#dropdown').selectOption({ label: option });
  }

  async expectSelected(option: string) {
    await expect(this.page.locator('#dropdown')).toHaveValue(option === 'Option 1' ? '1' : '2');
  }
}
