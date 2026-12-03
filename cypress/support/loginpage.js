class loginpage {
    masukhalamanlogin() {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    }

    masukanusername(username) {
        cy.get("[name='username']").clear().type(username)
    }

    masukanpassword(password) {
        cy.get("[name='password']").clear().type(password)
    }

    kliktombollogin() {
        cy.get("button[type='submit']").click()
    }

    loginlengkap(username, password) {
        this.masukanusername(username)
        this.masukanpassword(password)
        this.kliktombollogin()
    }

    tekanenter() {
        cy.get("[name='password']").type("{enter}")
    }

    kliklupapassword() {
        cy.contains("Forgot your password?").click()
    }

    verifikasidashboard() {
        cy.contains("Dashboard").should("be.visible")
    }

    verifikasikredensialsalah() {
        cy.contains("Invalid credentials").should("be.visible")
    }

    verifikasirequired() {
        cy.contains("Required").should("be.visible")
    }

    verifikasiduarequired() {
        cy.get(".oxd-input-field-error-message").should("have.length", 2)
    }

    verifikasiurlreset() {
        cy.url().should("include", "requestPasswordResetCode")
    }
}

export default new loginpage()