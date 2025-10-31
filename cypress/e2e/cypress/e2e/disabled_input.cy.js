describe('UI Testing Playground - Disabled Input', () => {

  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/disabledinput')
  })

  it('Positive: Should show "Input Enabled..." after 5 seconds without typing', () => {
    // نتأكد أن الحقل ظاهر في البداية
    cy.get('#inputField').should('be.visible')

    // نضغط الزر لتفعيل العملية
    cy.get('#enableButton').click()

    // ننتظر ظهور الرسالة بعد التأخير (حتى 6 ثوانٍ)
    cy.get('#opstatus', { timeout: 6000 })
      .should('contain.text', 'Input Enabled')
  })

  it('Positive: Should show "Value changed to: ..." after typing value', () => {
    // نبدأ العملية
    cy.get('#enableButton').click()

    // ننتظر حتى يظهر "Input Enabled..." للتأكد من تفعيل الحقل
    cy.get('#opstatus', { timeout: 6000 })
      .should('contain.text', 'Input Enabled')

    // نكتب في الحقل بعد التفعيل
    cy.get('#inputField')
      .should('be.visible')
      .clear()
      .type('Cypress Test')
      .blur() // لازم blur حتى يُفعّل onchange

    // نتحقق من ظهور النص الصحيح
    cy.get('#opstatus', { timeout: 4000 })
      .should('contain.text', 'Value changed to: Cypress Test')
  })

  it('Negative: Input should be visible but not show status initially', () => {
    // الحقل ظاهر مباشرة
    cy.get('#inputField').should('be.visible')

    // النص الابتدائي لا يحتوي على "Input Enabled" أو "Value changed"
    cy.get('#opstatus')
      .should('not.contain.text', 'Input Enabled')
      .and('not.contain.text', 'Value changed')
  })

})
