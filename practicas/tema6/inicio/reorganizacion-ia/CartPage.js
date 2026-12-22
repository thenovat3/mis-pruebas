// Tema 6.3: parte de una reorganización propuesta por un asistente de IA, SIN REVISAR.
// Funciona, pero la verificación quedó escondida dentro del Page Object.
const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    // Solo los nombres dentro de la lista del carrito: el catálogo también los muestra.
    this.productos = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    this.botonCheckout = page.locator('[data-test="checkout"]');
  }

  async verificarCarrito() {
    await expect(this.page).toHaveURL(/cart/);
    await expect(this.productos).toHaveText('Sauce Labs Backpack');
  }

  async irAPagar() {
    await this.botonCheckout.click();
  }
}

module.exports = { CartPage };
