describe('UI Testing Playground - Hidden Layers Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/hiddenlayers')
    })

    it('Positive: Click green button once and check blue button appears', () => {
        // نضغط الزر الأخضر
        cy.get('#greenButton').click()

        // نتحقق أن الزر الأزرق ظهر
        cy.get('#blueButton')
            .should('exist')
            .and('be.visible')
            .and('have.class', 'btn-primary')
    })

    it('Negative: Prevent interacting with green button twice', () => {
        // نضغط الزر الأخضر
        cy.get('#greenButton').click()

        // محاولة الضغط مرة ثانية على الزر الأخضر لن تفعل شيئًا لأن الزر الأزرق فوقه
        cy.get('#greenButton').click({ force: true })

        // التأكد أن الزر الأزرق هو العنصر الظاهر والقابل للتفاعل
        cy.get('#blueButton')
            .should('exist')
            .and('be.visible')
            .and('have.class', 'btn-primary')
    })

})
