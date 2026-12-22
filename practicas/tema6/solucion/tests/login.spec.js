// Tema 6.2: las pruebas de inicio de sesión del Tema 5, ahora con LoginPage.
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('un usuario válido entra y ve el catálogo', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('un usuario bloqueado ve el mensaje de error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar('locked_out_user', 'secret_sauce');
  await expect(login.mensajeError)
    .toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).not.toHaveURL(/inventory/);
});
