// Tema 6.3: la prueba del carrito tal como la reorganizó el asistente de IA, SIN REVISAR.
// Compárela con la del Tema 5: ¿mismo nombre?, ¿mismas tres aserciones a la vista?
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test('carrito funciona', async ({ page }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await catalogo.agregarMochila();
  await expect(catalogo.contadorCarrito).toHaveText('1');
  await catalogo.abrirCarrito();
  await carrito.verificarCarrito();
});
