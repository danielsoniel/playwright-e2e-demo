import { test, expect } from '../fixtures/test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart', () => {
  test('adding items updates the cart badge @smoke', async ({ loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');
    await loggedIn.addToCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toHaveText('2');
  });

  test('removing an item updates the badge and the cart', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.openCart();
    await cartPage.expectItems([BIKE_LIGHT]);
  });

  test('cart content survives a page reload', async ({ loggedIn, page, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await page.reload();
    await expect(loggedIn.cartBadge).toHaveText('1');
    await loggedIn.openCart();
    await cartPage.expectItems([BACKPACK]);
  });

  test('badge disappears when the cart is emptied', async ({ loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toBeHidden();
  });
});
