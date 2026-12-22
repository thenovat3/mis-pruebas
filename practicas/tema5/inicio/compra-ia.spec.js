// Propuesta de un asistente de IA para la prueba de compra, sin revisar.
// Sirve si su asistente no responde o para practicar la revisión. Se revisa en la Parte 3 del Manual Práctico.
const { test, expect } = require('@playwright/test');

test('compra completa de la mochila', async ({ page }) => {
  await page.goto('/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');
  await page.click('#checkout');
  await page.fill('#first-name', 'Ana');
  await page.fill('#last-name', 'Prueba');
  await page.fill('#postal-code', '170150');
  await page.click('#continue');
  await page.click('#finish');
  await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');
});
