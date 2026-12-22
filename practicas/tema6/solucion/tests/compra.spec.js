// Tema 6.3: la compra del Tema 5 reorganizada; mismas dos aserciones.
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('compra completa de la mochila', async ({ page }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  const pago = new CheckoutPage(page);
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await catalogo.agregarMochila();
  await catalogo.abrirCarrito();
  await carrito.irAPagar();
  await pago.completarDatos('Ana', 'Prueba', '170150');
  await expect(pago.total).toHaveText('Total: $32.39');
  await pago.finalizar();
  await expect(pago.mensajeFinal).toHaveText('Thank you for your order!');
});
