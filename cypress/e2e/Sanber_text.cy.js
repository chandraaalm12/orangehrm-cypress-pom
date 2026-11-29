describe ("Verifikasi fungsi login",() =>{
    it("TC01 - Login dengan Id dan Password Valid", () => {
        cy.visit("https://www.saucedemo.com/")
        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("secret_sauce")
        cy.get("#login-button").click()
    })
})