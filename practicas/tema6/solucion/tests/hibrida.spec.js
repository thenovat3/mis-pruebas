// Tema 6.4: prueba híbrida. Se prepara por detrás (sesión y carrito, sin pantalla)
// y se verifica en pantalla lo que ve el cliente.
const { test, expect } = require('@playwright/test');
const { CartPage } = require('../pages/CartPage');

test('el carrito preparado por detrás se ve en pantalla', async ({ page, context }) => {
  // 1. La cocina: sesión y carrito, sin pantalla
  await context.addCookies([{ name: 'session-username',
    value: 'standard_user', url: 'https://www.saucedemo.com' }]);
  await page.addInitScript(() =>
    localStorage.setItem('cart-contents', '[4,0]'));
  // 2. La pantalla: lo que ve el cliente
  await page.goto('/cart.html');
  const carrito = new CartPage(page);
  await expect(carrito.productos).toHaveText(
    ['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
});
