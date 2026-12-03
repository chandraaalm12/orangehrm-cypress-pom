import loginpage from "../support/loginpage"
import directorypage from "../support/directorypage"

describe("Verifikasi fungsi directory OrangeHRM", () => {
    beforeEach(function () {
        cy.fixture("directorydata").as("data")
        cy.intercept("GET", "**/api/v2/directory/employees*").as("directoryApi")
        cy.fixture("logindata").then((login) => {
            loginpage.masukhalamanlogin()
            loginpage.loginlengkap(login.valid.username, login.valid.password)
            loginpage.verifikasidashboard()
            directorypage.bukadirectory()
        })
    })

    it("TC01 - Cari karyawan dengan nama valid", function () {
        directorypage.isinama(this.data.namaValid)
        directorypage.pilihsaran(this.data.namaValid)
        directorypage.kliksearch()
        cy.wait("@directoryApi")
        directorypage.verifikasikartu(this.data.namaValid)
    })

    it("TC02 - Cari karyawan dengan nama tidak terdaftar", function () {
        directorypage.isinama(this.data.namaFiktif)
        directorypage.verifikasinorecord()
    })

    it("TC03 - Filter karyawan berdasarkan job title", function () {
        directorypage.pilihjobtitle(this.data.jobTitle)
        directorypage.kliksearch()
        cy.wait("@directoryApi")
        directorypage.verifikasikartu(this.data.jobTitle)
    })

    it("TC04 - Filter kombinasi nama dan job title", function () {
        directorypage.isinama(this.data.namaParsial)
        directorypage.pilihsaran(this.data.namaParsialLengkap)
        directorypage.pilihjobtitle(this.data.jobTitleKombinasi)
        directorypage.kliksearch()
        cy.wait("@directoryApi")
        directorypage.verifikasikartu(this.data.namaParsialLengkap)
    })

    it("TC05 - Reset mengembalikan form ke kondisi default", function () {
        directorypage.isinama("Test")
        directorypage.pilihjobtitle(this.data.jobTitleKontradiktif)
        directorypage.klikreset()
        directorypage.verifikasiformreset()
    })

    it("TC06 - Pencarian dengan karakter spesial ditolak", function () {
        directorypage.isinama(this.data.spesial)
        directorypage.verifikasinorecord()
    })

    it("TC07 - Filter karyawan berdasarkan lokasi", function () {
        directorypage.pilihlokasi(this.data.lokasi)
        directorypage.kliksearch()
        cy.wait("@directoryApi")
        directorypage.verifikasikartu(this.data.lokasi)
    })

    it("TC08 - Pencarian nama tanpa memilih saran ditandai Invalid", function () {
        directorypage.isinama(this.data.namaValid)
        directorypage.pilihjobtitle(this.data.jobTitleKontradiktif)
        directorypage.kliksearch()
        directorypage.verifikasifieldinvalid()
    })
})