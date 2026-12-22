// Page Object del catálogo de productos de SauceDemo.
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.botonMochila = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.contadorCarrito = page.locator('[data-test="shopping-cart-badge"]');
    this.enlaceCarrito = page.locator('[data-test="shopping-cart-link"]');
  }

  async agregarMochila() {
    await this.botonMochila.click();
  }

  async abrirCarrito() {
    await this.enlaceCarrito.click();
  }
}

module.exports = { InventoryPage };
