describe('Portfolio Contact Form', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:8080/')
  })

  it('Verify Contact Form with Valid Data', () => {

    cy.get('#contact').scrollIntoView()

    cy.get('#contact').should('be.visible')

    // Check contact form exists
    cy.get('form').should('exist')

    // Negative Assertion
    cy.get('.error-message').should('not.exist')

  })

})