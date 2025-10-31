describe('UI Testing Playground - Dynamic ID Page', () => {
    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/dynamicid')
    })

    it('Positive: Click button using stable selector', () => {
        cy.get('button.btn-primary').contains('Button with Dynamic ID').click()
        cy.get('button.btn-primary').contains('Button with Dynamic ID').should('exist')
    })

    it('Negative: Avoid using dynamic ID', () => {
        cy.get('#b842d8d4-36bb-14f2-18e2-120c597b7371').should('not.exist')
    })
})
