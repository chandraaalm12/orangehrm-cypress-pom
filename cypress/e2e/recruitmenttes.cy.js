import loginpage from "../support/loginpage"
import recruitmentpage from "../support/recruitmentpage"

describe("Verifikasi fungsi recruitment OrangeHRM", () => {
    beforeEach(function () {
        cy.fixture("recruitmentdata").as("data")
        cy.fixture("logindata").then((login) => {
            loginpage.masukhalamanlogin()
            loginpage.loginlengkap(login.valid.username, login.valid.password)
            loginpage.verifikasidashboard()
            recruitmentpage.bukarecruitment()
        })
    })

    it("TC01 - Membuat vacancy baru dengan data valid", function () {
        const nama = this.data.vacancyValid.nama + " " + Date.now()
        cy.intercept("POST", "**/api/v2/recruitment/vacancies").as("saveVacancy")
        recruitmentpage.buatvacancy(nama, this.data.vacancyValid.hiring)
        cy.wait("@saveVacancy")
        recruitmentpage.verifikasitersimpan(nama)
    })

    it("TC02 - Vacancy baru tampil di daftar vacancy", function () {
        const nama = this.data.vacancyValid.nama + " " + Date.now()
        cy.intercept("POST", "**/api/v2/recruitment/vacancies").as("saveVacancy")
        recruitmentpage.buatvacancy(nama, this.data.vacancyValid.hiring)
        cy.wait("@saveVacancy")
        recruitmentpage.bukavacancies()
        cy.contains(nama).should("be.visible")
    })

    it("TC03 - Known bug TR_003 vacancy dengan nama angka tetap tersimpan", function () {
        const nama = this.data.vacancyAngka.nama + Date.now()
        cy.intercept("POST", "**/api/v2/recruitment/vacancies").as("saveVacancy")
        recruitmentpage.buatvacancy(nama, this.data.vacancyAngka.hiring)
        cy.wait("@saveVacancy")
        recruitmentpage.verifikasitersimpan(nama)
    })

    it("TC04 - Simpan vacancy tanpa job title ditolak sistem", function () {
        recruitmentpage.bukavacancies()
        recruitmentpage.klikadd()
        recruitmentpage.isifield("Vacancy Name", "Tanpa Job Title")
        recruitmentpage.kliksave()
        recruitmentpage.verifikasirequired()
    })

    it("TC05 - Simpan vacancy tanpa vacancy name ditolak sistem", function () {
        recruitmentpage.bukavacancies()
        recruitmentpage.klikadd()
        recruitmentpage.pilihjobtitlepertama()
        recruitmentpage.kliksave()
        recruitmentpage.verifikasirequired()
    })

    it("TC06 - Menambahkan kandidat dengan data valid", function () {
        const namaVacancy = this.data.vacancyValid.nama + " " + Date.now()
        const email = this.data.kandidatValid.email.replace("@", Date.now() + "@")
        cy.intercept("POST", "**/api/v2/recruitment/vacancies").as("saveVacancy")
        cy.intercept("POST", "**/api/v2/recruitment/candidates").as("saveCandidate")
        recruitmentpage.buatvacancy(namaVacancy, this.data.vacancyValid.hiring)
        cy.wait("@saveVacancy")
        recruitmentpage.balikkekandidat()
        recruitmentpage.klikaddkandidat()
        recruitmentpage.isinamakandidat(this.data.kandidatValid.depan, this.data.kandidatValid.belakang)
        recruitmentpage.isiemail(email)
        recruitmentpage.pilihvacancy(namaVacancy)
        recruitmentpage.kliksave()
        cy.wait("@saveCandidate")
        recruitmentpage.verifikasisaved()
    })

    it("TC07 - Known bug RECRUIT_CANDIDATE_VACANCY_003 kandidat tanpa vacancy tetap tersimpan", function () {
        const email = this.data.kandidatValid.email.replace("@", Date.now() + "@")
        cy.intercept("POST", "**/api/v2/recruitment/candidates").as("saveCandidate")
        recruitmentpage.klikaddkandidat()
        recruitmentpage.isinamakandidat(this.data.kandidatValid.depan, this.data.kandidatValid.belakang)
        recruitmentpage.isiemail(email)
        recruitmentpage.kliksave()
        cy.wait("@saveCandidate")
        recruitmentpage.verifikasisaved()
    })

    it("TC08 - Known bug RECRUIT_CANDIDATE_NAME_004 kandidat nama angka tetap tersimpan", function () {
        const namaVacancy = this.data.vacancyValid.nama + " " + Date.now()
        const email = this.data.kandidatAngka.email.replace("@", Date.now() + "@")
        cy.intercept("POST", "**/api/v2/recruitment/vacancies").as("saveVacancy")
        cy.intercept("POST", "**/api/v2/recruitment/candidates").as("saveCandidate")
        recruitmentpage.buatvacancy(namaVacancy, this.data.vacancyValid.hiring)
        cy.wait("@saveVacancy")
        recruitmentpage.balikkekandidat()
        recruitmentpage.klikaddkandidat()
        recruitmentpage.isinamakandidat(this.data.kandidatAngka.depan, this.data.kandidatAngka.belakang)
        recruitmentpage.isiemail(email)
        recruitmentpage.pilihvacancy(namaVacancy)
        recruitmentpage.kliksave()
        cy.wait("@saveCandidate")
        recruitmentpage.verifikasisaved()
    })
})