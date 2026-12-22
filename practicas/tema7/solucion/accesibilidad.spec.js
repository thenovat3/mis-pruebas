// Tema 7.4: prueba de accesibilidad con axe. Va en ui/tests/accesibilidad.spec.js.
// Revisa la pantalla de inicio de sesión contra las reglas WCAG de nivel A y AA.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('el inicio de sesión cumple WCAG A y AA', async ({ page }) => {
  await page.goto('/');
  const resultado = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  expect(resultado.violations).toEqual([]);
});
