describe('Test Case 1 - Register User', () => {

  it('Should register a new user successfully', () => {
    cy.visit('/');
    cy.contains('Signup / Login').click();

    const randomEmail = `thalyta${Date.now()}@test.com`;

    cy.get('[data-qa="signup-name"]').type('Thalyta');
    cy.get('[data-qa="signup-email"]').type(randomEmail);
    cy.get('[data-qa="signup-button"]').click();

    cy.get('b').should('contain.text', 'Enter Account Information');
  });

});
