const { defineConfig } = require("cypress")

module.exports = defineConfig({
    e2e: {
        pageLoadTimeout: 60000,
        defaultCommandTimeout: 15000,
        requestTimeout: 20000,
        responseTimeout: 30000,
        setupNodeEvents(on, config) {
            return config
        },
    },
})