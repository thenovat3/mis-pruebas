// Tema 6.1: la prueba del carrito del Tema 5 con la dirección VIEJA del botón de la mochila.
// Simula que la tienda cambió el atributo del botón. Cópiela sobre ui/tests/carrito.spec.js.
const { test, expect } = require('@playwright/test');

test('agregar la mochila deja un producto en el carrito', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});
