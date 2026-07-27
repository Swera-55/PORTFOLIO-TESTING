describe('Portfolio Navigation', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:8080/')
  })

  it('Verify Navigation Menu', () => {

    cy.get('a[href="#about"]').first().click()
    cy.get('#about').should('be.visible')

    cy.get('a[href="#projects"]').first().click()
    cy.get('#projects').should('be.visible')

    cy.get('a[href="#contact"]').first().click()
    cy.get('#contact').should('be.visible')


    // Negative Assertion
    cy.get('.page-error').should('not.exist')

  })

})