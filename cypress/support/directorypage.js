class directorypage {
    bukadirectory() {
        cy.contains("Directory").click()
    }

    isinama(nama) {
        cy.get("[placeholder='Type for hints...']").clear().type(nama)
    }

    pilihsaran(nama) {
        cy.contains(nama).click()
    }

    pilihjobtitle(judul) {
        cy.get(".oxd-select-text-input").eq(0).click()
        cy.get(".oxd-select-option").contains(judul).click()
    }

    pilihlokasi(lokasi) {
        cy.get(".oxd-select-text-input").eq(1).click()
        cy.get(".oxd-select-option").contains(lokasi).click()
    }

    kliksearch() {
        cy.get("button[type='submit']").click()
    }

    klikreset() {
        cy.get("button[type='reset']").click()
    }

    verifikasikartu(nama) {
        cy.contains(nama).should("be.visible")
    }

    verifikasiinvalid() {
        cy.contains("Invalid").should("be.visible")
    }

    verifikasinorecord() {
        cy.contains("No Records Found").should("be.visible")
    }

    verifikasiformreset() {
        cy.get("[placeholder='Type for hints...']").should("have.value", "")
        cy.get(".oxd-select-text-input").eq(0).should("contain.text", "-- Select --")
    }

    verifikasifieldinvalid() {
        cy.get("[placeholder='Type for hints...']").parents(".oxd-input-group").find(".oxd-input-field-error-message").should("be.visible").and("contain.text", "Invalid")
    }
}

export default new directorypage()