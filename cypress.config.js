const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
    // TAMBAHKAN BARIS DI BAWAH INI BIAR NGGAK STUCK 60 DETIK LAGI
    pageLoadTimeout: 10000 
  },
});
