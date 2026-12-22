// Tema 6.1: una propuesta típica de un asistente de IA para reparar carrito-roto.spec.js, SIN REVISAR.
// Pasa en verde, pero tiene dos problemas que usted debe encontrar (vea el Manual Práctico, Parte 1).
const { test, expect } = require('@playwright/test');

test('agregar la mochila deja un producto en el carrito', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(3000); // por si la página tarda
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});
