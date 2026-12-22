// Prueba de humo: comprueba que el entorno de Playwright funciona.
// Se ejecuta en la práctica del Tema 1 con: npm run test:ui
const { test, expect } = require('@playwright/test');

test('la tienda de demostración abre y muestra el inicio de sesión', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
