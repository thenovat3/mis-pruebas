// Tema 6.3: el carrito del Tema 5 reorganizado; mismas tres aserciones.
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test('agregar la mochila deja un producto en el carrito', async ({ page }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await catalogo.agregarMochila();
  await expect(catalogo.contadorCarrito).toHaveText('1');
  await catalogo.abrirCarrito();
  await expect(page).toHaveURL(/cart/);
  await expect(carrito.productos).toHaveText('Sauce Labs Backpack');
});
