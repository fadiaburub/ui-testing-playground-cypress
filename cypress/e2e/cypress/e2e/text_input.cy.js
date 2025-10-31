describe('UI Testing Playground - Text Input Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/textinput')
    })

    it('Positive: Enter text and button name changes', () => {
        // نكتب نص في الـ textbox
        cy.get('#newButtonName')
          .should('be.visible')
          .type('test') // emulate real keyboard input

        // نضغط الزر
        cy.get('#updatingButton')
          .should('be.visible')
          .click()

        // نتحقق أن اسم الزر تغير للنص المكتوب
        cy.get('#updatingButton')
          .should('contain.text', 'test')
    })

    it('Negative: Button name should not change if textbox is empty', () => {
        // نتأكد أن textbox فارغ
        cy.get('#newButtonName')
          .should('have.value', '')

        // نضغط الزر بدون إدخال نص
        cy.get('#updatingButton')
          .click()

        // نتحقق أن اسم الزر لم يتغير (يبقى النص الافتراضي)
        cy.get('#updatingButton')
          .should('contain.text', "Button That Should Change it's Name Based on Input Value")
    })

})
