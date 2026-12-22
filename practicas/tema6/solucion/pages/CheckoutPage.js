// Page Object del pago (datos de envío, resumen y confirmación).
class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.nombre = page.locator('[data-test="firstName"]');
    this.apellido = page.locator('[data-test="lastName"]');
    this.codigoPostal = page.locator('[data-test="postalCode"]');
    this.botonContinuar = page.locator('[data-test="continue"]');
    this.total = page.locator('[data-test="total-label"]');
    this.botonFinalizar = page.locator('[data-test="finish"]');
    this.mensajeFinal = page.locator('[data-test="complete-header"]');
  }

  async completarDatos(nombre, apellido, codigoPostal) {
    await this.nombre.fill(nombre);
    await this.apellido.fill(apellido);
    await this.codigoPostal.fill(codigoPostal);
    await this.botonContinuar.click();
  }

  async finalizar() {
    await this.botonFinalizar.click();
  }
}

module.exports = { CheckoutPage };
