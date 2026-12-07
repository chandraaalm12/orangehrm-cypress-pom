# OrangeHRM QA Automation - Cypress + Page Object Model

Projek akhir Bootcamp QA Engineer Sanbercode.
Otomatisasi pengujian web OrangeHRM (opensource-demo.orangehrmlive.com)
menggunakan Cypress dengan pola Page Object Model.

## Struktur
- cypress/e2e/ : spec files (login, directory, recruitment, quiz3-login)
- cypress/support/ : page objects (loginpage, directorypage, recruitmentpage)
- cypress/fixtures/ : test data (logindata.json, directorydata.json, recruitmentdata.json)

## Cakupan
- 36 test case otomatis: 24 TC projek akhir (3 modul x 8 TC) + 12 TC quiz 3 (login)
- Skenario: positive, negative, validasi form, dan known-bug (characterization test)
- Sinkronisasi API menggunakan cy.intercept + cy.wait
- Test data bersifat self-seeding dengan suffix timestamp (aman di environment shared)

## Cara menjalankan
    npm install
    npx cypress open    (mode interaktif)
    npx cypress run     (mode headless)

## Catatan maintenance test data
Target uji adalah demo publik yang datanya dapat diubah atau di-reset oleh
pengguna lain kapan saja. Jika test berbasis pencarian nama gagal, perbarui
nilai pada cypress/fixtures/directorydata.json dan kolom "hiring" pada
cypress/fixtures/recruitmentdata.json sesuai nama karyawan yang saat itu
benar-benar ada di menu Directory.