describe('UI Testing Playground - Alerts', () => {

  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/alerts')
  })

  //  Positive Test 1: Verify Alert button message
  it('Positive: Should display correct alert message for Alert button', () => {
    cy.on('window:alert', (message) => {
      expect(message).to.contain('Today is a working day.')
    })

    cy.get('#alertButton').click()
  })

  // Negative Test 1: Should fail if alert text is incorrect
  it('Negative: Should not display incorrect text for Alert button', () => {
    cy.on('window:alert', (message) => {
      expect(message).not.to.contain('Weekend')
    })

    cy.get('#alertButton').click()
  })

  // Positive Test 2: Confirm button - click OK
  it('Positive: Should display "Yes" after confirming', () => {
    cy.on('window:confirm', (message) => {
      expect(message).to.contain('Today is Friday.')
      return true // simulate clicking OK
    })

    cy.on('window:alert', (message) => {
      expect(message).to.contain('Yes')
    })

    cy.get('#confirmButton').click()
  })

  // Positive Test 3: Confirm button - click Cancel
  it('Positive: Should display "No" after cancelling', () => {
    cy.on('window:confirm', (message) => {
      expect(message).to.contain('Today is Friday.')
      return false // simulate clicking Cancel
    })

    cy.on('window:alert', (message) => {
      expect(message).to.contain('No')
    })

    cy.get('#confirmButton').click()
  })

  //  Negative Test 2: Should not display unrelated message after confirm
  it('Negative: Should not show unrelated text after confirm', () => {
    cy.on('window:confirm', () => true)

    cy.on('window:alert', (message) => {
      expect(message).not.to.contain('Maybe')
    })

    cy.get('#confirmButton').click()
  })

  //  Positive Test 4: Prompt button - enter "cats"
  it('Positive: Should display user value "cats" in prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('cats')
      cy.on('window:alert', (message) => {
        expect(message).to.contain('User value: cats')
      })
      cy.get('#promptButton').click()
    })
  })

  //  Positive Test 5: Prompt button - enter "dogs"
  it('Positive: Should display user value "dogs" in prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('dogs')
      cy.on('window:alert', (message) => {
        expect(message).to.contain('User value: dogs')
      })
      cy.get('#promptButton').click()
    })
  })

  // Positive Test 6: Prompt button - click Cancel (no answer)
  it('Positive: Should display "no answer" when user cancels prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(null) // simulate Cancel
      cy.on('window:alert', (message) => {
        expect(message).to.contain('User value: no answer')
      })
      cy.get('#promptButton').click()
    })
  })

  //  Negative Test 3: Should not show wrong user value
  it('Negative: Should not show "User value: cats" when dogs entered', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('dogs')
      cy.on('window:alert', (message) => {
        expect(message).not.to.contain('User value: cats')
      })
      cy.get('#promptButton').click()
    })
  })

})
