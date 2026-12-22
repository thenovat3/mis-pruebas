// Tema 7.3: prueba preparada para FALLAR por un problema de la PRUEBA.
// Busca el botón de la mochila con su dirección vieja (la del Tema 6.1).
// Cópiela a ui/tests/, haga push, lea el reporte y después bórrela de ui/tests/.
const { test, expect } = require('@playwright/test');

test('agregar la mochila con la dirección vieja del botón', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});
