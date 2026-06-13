import { test as base } from '@playwright/test';

export const test = base.extend({
  openNewWindow: async ({ context }, use) => {
    await use(async (action) => {
      const [newPage] = await Promise.all([context.waitForEvent('page'), action()]);
      await newPage.waitForLoadState();
      return newPage;
    });
  },
});

export default { test };
