describe('Portfolio Responsive Test', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:8080/')
  })

  it('Verify Responsive Layout', () => {

    cy.viewport(1280, 720)

    cy.get('body').should('be.visible')

    // Positive Assertion
    cy.get('#home').should('be.visible')

    // Negative Assertion
    cy.get('.error-message').should('not.exist')

  })

})