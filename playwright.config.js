// Configuración de Playwright para el curso.
// No es necesario modificar este archivo durante las prácticas.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './ui/tests',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reportes/ui', open: 'never' }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
