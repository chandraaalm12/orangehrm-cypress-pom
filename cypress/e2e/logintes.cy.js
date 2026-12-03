import loginpage from "../support/loginpage"

describe("Verifikasi fungsi login OrangeHRM", () => {
    beforeEach(function () {
        cy.fixture("logindata").as("data")
        loginpage.masukhalamanlogin()
    })

    it("TC01 - Login dengan username dan password valid", function () {
        cy.intercept("GET", "**/api/v2/dashboard/**").as("dashboardApi")
        loginpage.loginlengkap(this.data.valid.username, this.data.valid.password)
        cy.wait("@dashboardApi")
        loginpage.verifikasidashboard()
    })

    it("TC02 - Login dengan username tidak terdaftar", function () {
        loginpage.loginlengkap(this.data.usernameSalah.username, this.data.usernameSalah.password)
        loginpage.verifikasikredensialsalah()
    })

    it("TC03 - Login dengan password salah", function () {
        loginpage.loginlengkap(this.data.passwordSalah.username, this.data.passwordSalah.password)
        loginpage.verifikasikredensialsalah()
    })

    it("TC04 - Login tanpa mengisi username", function () {
        loginpage.masukanpassword(this.data.valid.password)
        loginpage.kliktombollogin()
        loginpage.verifikasirequired()
    })

    it("TC05 - Login tanpa mengisi password", function () {
        loginpage.masukanusername(this.data.valid.username)
        loginpage.kliktombollogin()
        loginpage.verifikasirequired()
    })

    it("TC06 - Login tanpa mengisi kedua field", function () {
        loginpage.kliktombollogin()
        loginpage.verifikasiduarequired()
    })

    it("TC07 - Login menggunakan tombol enter keyboard", function () {
        loginpage.masukanusername(this.data.valid.username)
        loginpage.masukanpassword(this.data.valid.password)
        loginpage.tekanenter()
        loginpage.verifikasidashboard()
    })

    it("TC08 - Navigasi ke halaman lupa password", function () {
        loginpage.kliklupapassword()
        loginpage.verifikasiurlreset()
    })
})