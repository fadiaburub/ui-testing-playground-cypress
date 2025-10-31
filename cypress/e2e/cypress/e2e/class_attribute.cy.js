describe('UI Testing Playground - Class Attribute Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/classattr')
    })

    it('Click blue primary button and handle alert', () => {
        // نضغط على الزر الأزرق باستخدام class ثابت
        cy.get('button.btn-primary').click()

        cy.on('window:alert', (text) => {
            expect(text).to.eq('Primary button pressed')
        })
    })

    it('Ensure other buttons do not trigger alert', () => {
        // الزر الأخضر
        cy.get('button.btn-success').click()
        // لا ينبغي أن يظهر alert
        cy.on('window:alert', (text) => {
            throw new Error('Unexpected alert: ' + text)
        })

        // الزر الأصفر
        cy.get('button.btn-warning').click()
        // لا ينبغي أن يظهر alert
        cy.on('window:alert', (text) => {
            throw new Error('Unexpected alert: ' + text)
        })
    })

})
