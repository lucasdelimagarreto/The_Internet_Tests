import { expect } from '@playwright/test';
import { test, createBdd } from 'playwright-bdd';

export { test, expect };
export const { Given, When, Then } = createBdd(test);
