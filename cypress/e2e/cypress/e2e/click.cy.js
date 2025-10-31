describe('UI Testing Playground - Click Page', () => {

    beforeEach(() => {
        cy.visit('https://uitestingplayground.com/click')
    })

    it('Positive: Click button and check it turns green', () => {
        // نضغط الزر الأزرق باستخدام click الطبيعي
        cy.get('#badButton')
          .should('be.visible')
          .click({ force: true }) // force:true يحاكي physical click للتغلب على DOM click ignore

        // نتحقق أن الزر أصبح أخضر
        cy.get('#badButton')
          .should('have.class', 'btn-success')
          .and('contain.text', 'Button That Ignores DOM Click Event')
    })

    it('Negative: Button should not be green before click', () => {
        cy.get('#badButton')
          .should('have.class', 'btn-primary')
          .and('contain.text', 'Button That Ignores DOM Click Event')
    })

})
