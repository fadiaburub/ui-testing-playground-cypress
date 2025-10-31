describe('UI Testing Playground - AJAX Data Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/ajax')
    })

    it('Positive: Click button and wait for AJAX-loaded text', () => {
        cy.get('#ajaxButton').should('be.visible').click()

        cy.get('p.bg-success', { timeout: 20000 }) // Selector صحيح للنص
            .should('be.visible')
            .and('contain.text', 'Data loaded with AJAX get request')

    })

    it('Negative: AJAX-loaded text should not exist immediately', () => {
        cy.get('p.bg-success').should('not.exist')
    })

})
