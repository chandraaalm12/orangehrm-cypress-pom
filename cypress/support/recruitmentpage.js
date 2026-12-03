class recruitmentpage {
    bukarecruitment() {
        cy.contains("Recruitment").click()
    }

    bukavacancies() {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewJobVacancy")
    }

    klikadd() {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addJobVacancy")
    }

    isifield(label, nilai) {
        cy.contains("label", label).parents(".oxd-input-group").find("input").clear().type(nilai)
    }

    pilihjobtitlepertama() {
        cy.contains("label", "Job Title").parents(".oxd-input-group").find(".oxd-select-text-input").click()
        cy.get(".oxd-select-option").eq(1).click()
    }

    pilihjobtitlekedua() {
        cy.contains("label", "Job Title").parents(".oxd-input-group").find(".oxd-select-text-input").click()
        cy.get(".oxd-select-option").eq(2).click()
    }

    isihiringmanager(nama) {
        cy.contains("label", "Hiring Manager").parents(".oxd-input-group").find("input").type(nama)
        cy.get(".oxd-autocomplete-option").contains(nama).click()
        cy.contains("label", "Hiring Manager").parents(".oxd-input-group").find("input").should(($input) => {
            const nilai = $input.val().replace(/\s+/g, " ").trim()
            expect(nilai).to.eq(nama)
        })
    }

    kliksave() {
        cy.get("button[type='submit']").click()
    }

    verifikasitersimpan(nama) {
        cy.contains("Edit Vacancy").should("be.visible")
        cy.contains("label", "Vacancy Name").parents(".oxd-input-group").find("input").should("include.value", nama)
    }

    verifikasisaved() {
        cy.contains("Successfully Saved").should("be.visible")
    }

    verifikasirequired() {
        cy.contains("Required").should("be.visible")
    }

    klikaddkandidat() {
        cy.get("button").contains("Add").click()
    }

    isinamakandidat(depan, belakang) {
        cy.get("[placeholder='First Name']").clear().type(depan)
        cy.get("[placeholder='Last Name']").clear().type(belakang)
    }

    isiemail(email) {
        cy.contains("label", "Email").parents(".oxd-input-group").find("input").clear().type(email)
    }

    pilihvacancy(nama) {
        cy.contains("label", "Vacancy").parents(".oxd-input-group").find(".oxd-select-text-input").click()
        cy.get(".oxd-select-option").contains(nama).click()
    }

    buatvacancy(nama, hiring) {
        this.bukavacancies()
        this.klikadd()
        this.isifield("Vacancy Name", nama)
        this.pilihjobtitlepertama()
        this.isihiringmanager(hiring)
        this.kliksave()
    }

    balikkekandidat() {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates")
    }
}

export default new recruitmentpage()