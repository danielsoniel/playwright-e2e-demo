import { test, expect } from '../fixtures/test';
import { customer } from '../data/users';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.openCart();
    await cartPage.checkout();
  });

  test('customer can complete an order @smoke', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation(customer);
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await checkoutPage.finish();
  });

  test('order total = subtotal + tax', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(customer);
    const { subtotal, tax, total } = await checkoutPage.totals();
    expect(subtotal).toBeCloseTo(29.99 + 9.99, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const requiredFields = [
    { field: 'first name', data: { ...customer, firstName: '' }, message: 'First Name is required' },
    { field: 'last name', data: { ...customer, lastName: '' }, message: 'Last Name is required' },
    { field: 'postal code', data: { ...customer, postalCode: '' }, message: 'Postal Code is required' },
  ];

  for (const { field, data, message } of requiredFields) {
    test(`validation: missing ${field}`, async ({ checkoutPage }) => {
      await checkoutPage.fillInformation(data);
      await expect(checkoutPage.error).toContainText(message);
    });
  }
});
