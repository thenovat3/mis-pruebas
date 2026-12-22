// Tema 7.3: prueba preparada para FALLAR por un problema de la APLICACIÓN.
// Con problem_user, SauceDemo escribe el apellido en el campo del nombre
// y responde «Error: Last Name is required» (defecto intencional de la tienda).
// Cópiela a ui/tests/, haga push, lea el reporte y después bórrela de ui/tests/.
const { test, expect } = require('@playwright/test');

test('compra completa con otro usuario (problem_user)', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('problem_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Ana');
  await page.locator('[data-test="lastName"]').fill('Prueba');
  await page.locator('[data-test="postalCode"]').fill('170150');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
});
