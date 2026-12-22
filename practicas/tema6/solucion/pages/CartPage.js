// Page Object del carrito de SauceDemo.
class CartPage {
  constructor(page) {
    this.page = page;
    // Solo los nombres dentro de la lista del carrito: el catálogo también los muestra.
    this.productos = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    this.botonCheckout = page.locator('[data-test="checkout"]');
  }

  async irAPagar() {
    await this.botonCheckout.click();
  }
}

module.exports = { CartPage };
