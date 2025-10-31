describe('UI Testing Playground - Progress Bar Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/progressbar')
    })

    it('Positive: Start and stop the progress bar', () => {

        cy.get('#startButton')
          .should('be.visible')
          .click()


        cy.wait(5000)


        cy.get('#stopButton')
          .should('be.visible')
          .click()


cy.get('#result')
  .should('contain.text', 'Result:')
  .and('contain.text', 'duration:')
  .and('not.contain.text', 'n/a')
    })

    it('Negative: Clicking Start again resets progress and result', () => {

        cy.get('#startButton').click()
        cy.wait(2000)
        cy.get('#stopButton').click()
        cy.get('#result').should('not.contain.text', 'n/a')


        cy.get('#startButton').click()


        cy.get('#progressBar')
          .should('have.attr', 'style')
          .and('include', 'width: 25%')

        cy.get('#result')
          .should('contain.text', 'Result: n/a')
          .and('contain.text', 'duration: n/a')
    })

})
