describe('UI Testing Playground - Load Delays Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/loaddelay')
    })


    it('Positive: Click button that appears after delay', () => {
        // ننتظر الزر الأزرق حتى يظهر (حتى 10 ثواني)
        cy.get('button.btn-primary', { timeout: 10000 })
            .should('be.visible')
            .click() 


        cy.get('button.btn-primary')
            .should('exist')
            .and('be.visible')
    })


it('Negative: Button should not be clickable immediately', () => {
    // نلتقط أي خطأ يحدث عند محاولة الضغط على الزر قبل ظهوره
      //هذا هو ما نريد اختباره في السيناريو السلبي: الزر لا يمكن الضغط عليه قبل Delay.
   //تحققنا أن سبب الفشل هو أن الزر غير قابل للنقر.
   //و return false منع Cypress من اعتبار هذا الخطأ فشل الاختبار
    cy.on('fail', (err) => {
        expect(err.message).to.include('is being covered')
        // نوقف الخطأ لأنه مقصود هنا
        return false
    })

    // محاولة الضغط على الزر فور فتح الصفحة
    cy.get('button.btn-primary', { timeout: 1000 }).click()
})


})
