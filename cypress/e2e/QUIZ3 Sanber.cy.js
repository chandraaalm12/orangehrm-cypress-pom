describe("Verifikasi fungsi login OrangeHRM", () => {

    it("TC01 - Login berhasil", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("Admin");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.contains("Dashboard").should("be.visible");
    });

    it("TC02 - Login gagal username salah", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("FakeUser");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.contains("Invalid credentials").should("be.visible");
    });

    it("TC03 - Login gagal password salah", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("Admin");
        cy.get("[name='password']").type("wrongpass");
        cy.get("button[type='submit']").click();
        cy.contains("Invalid credentials").should("be.visible");
    });

    it("TC04 - Login gagal username kosong", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.contains("Required").should("be.visible");
    });

    it("TC05 - Login gagal password kosong", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("Admin");
        cy.get("button[type='submit']").click();
        cy.contains("Required").should("be.visible");
    });

    it("TC06 - Login gagal kedua field kosong", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("button[type='submit']").click();
        cy.contains("Required").should("exist");
    });

    it("TC07 - Login dengan spasi username", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type(" Admin ");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.url().should("include", "/auth/login");
    });

    it("TC08 - Login karakter spesial ditolak", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("@#$%^&*()");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.contains("Invalid credentials").should("be.visible");
    });

    it("TC09 - Login tekan enter keyboard", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("Admin{enter}");
        cy.get("[name='password']").type("admin123{enter}");
        cy.contains("Dashboard").should("be.visible");
    });

    it("TC10 - Navigasi ke halaman lupa password", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.contains("Forgot your password?").click();
        cy.url().should("include", "requestPasswordResetCode");
        cy.contains("Reset Password").should("be.visible");
    });

    it("TC11 - Kirim request reset code user numeric", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode", { waitUntil: 'domcontentloaded' });
        cy.get("[name='username']").type("1");
        cy.get("button[type='submit']").click();
        cy.url().should("include", "sendPasswordReset"); 
    });

    it("TC12 - Cari karyawan dengan nama tidak terdaftar", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        cy.get("[name='username']").type("Admin");
        cy.get("[name='password']").type("admin123");
        cy.get("button[type='submit']").click();
        cy.contains("Dashboard").should("be.visible");
        cy.contains("Directory").click();
        cy.get("[placeholder='Type for hints...']").type("Anggit Ganteng Sekali");
        cy.get("button[type='submit']").click();
        cy.contains("Invalid").should("be.visible");
    });
    

});