const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 70000,
  expect: {
    timeout: 80000,
  },
  use: {
    baseURL: 'https://opencart.abstracta.us/', // 👈 aquí dentro de use
    headless: false,
    screenshot: 'only-on-failure',
    video: 'on',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
  ],
  reporter: [['html', { open: 'always' }]],
});
