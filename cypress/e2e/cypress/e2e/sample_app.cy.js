describe('UI Testing Playground - Sample App Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/sampleapp')
    })

    it('Positive: Successful login with valid username and password', () => {
        cy.get('input[name="UserName"]').type('Fadi')
        cy.get('input[name="Password"]').type('pwd')
        cy.get('#login').click()
        cy.get('#loginstatus')
            .should('be.visible')
            .and('contain.text', 'Welcome, Fadi')
    })

    it('Negative: Login fails with empty username', () => {
        cy.get('input[name="Password"]').type('pwd')
        cy.get('#login').click()

        cy.get('#loginstatus')
            .should('be.visible')
            .and('contain.text', 'Invalid username/password')
    })

    it('Negative: Login fails with empty password', () => {
        cy.get('input[name="UserName"]').type('Fadi')
        cy.get('#login').click()

        cy.get('#loginstatus')
            .should('be.visible')
            .and('contain.text', 'Invalid username/password')
    })

    it('Negative: Login fails with incorrect password', () => {
        cy.get('input[name="UserName"]').type('Fadi')
        cy.get('input[name="Password"]').type('wrongpwd')
        cy.get('#login').click()

        cy.get('#loginstatus')
            .should('be.visible')
            .and('contain.text', 'Invalid username/password')
    })

})
