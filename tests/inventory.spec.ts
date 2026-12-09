import { test, expect } from '../fixtures/test';

test.describe('Inventory', () => {
  test('shows the full product catalogue', async ({ loggedIn }) => {
    await expect(loggedIn.items).toHaveCount(6);
  });

  test('sorts products by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.names();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('sorts products by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts products by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('every product has a name, a price and an image', async ({ loggedIn, page }) => {
    const count = await loggedIn.items.count();
    for (let i = 0; i < count; i++) {
      const item = loggedIn.items.nth(i);
      await expect(item.getByTestId('inventory-item-name')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(/^\$\d+\.\d{2}$/);
    }
    // Broken images are a classic visual defect: check that each one actually loaded.
    const brokenImages = await page.locator('img.inventory_item_img').evaluateAll((imgs) =>
      (imgs as HTMLImageElement[]).filter((img) => !img.complete || img.naturalWidth === 0).length,
    );
    expect(brokenImages).toBe(0);
  });
});
