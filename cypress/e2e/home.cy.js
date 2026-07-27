describe('Portfolio Home Page', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:8080/')
  })

  it('Verify Website Loads Successfully', () => {

    cy.title().should('eq', 'Swera Zahid | Software Quality Assurance Intern')

    cy.get('#home').should('be.visible')

    cy.contains('Hire Me').should('be.visible')

    // Negative Assertion
    cy.get('.error-message').should('not.exist')

  })

})