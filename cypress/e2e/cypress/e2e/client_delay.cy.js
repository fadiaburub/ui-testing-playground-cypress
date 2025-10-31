describe('UI Testing Playground - Client Side Delay Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/clientdelay')
    })

    it('Positive: Click button and wait for client-side calculated text', () => {
        cy.get('#ajaxButton').should('be.visible').click()


        cy.contains('Data calculated on the client side', { timeout: 20000 })
          .should('be.visible')
    })

    it('Negative: Client-side text should not exist immediately', () => {
        cy.contains('Data calculated on the client side').should('not.exist')
    })

})
