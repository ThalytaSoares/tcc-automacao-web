describe('Test Case 5 - Register User with existing email', () => {
  it('Should show email already exists message', () => {
    cy.visit('/');
    cy.contains('Signup / Login').click();

    cy.get('[data-qa="signup-name"]').type('Thalyta');
    cy.get('[data-qa="signup-email"]').type('thalyta8746572764@gmail.com');
    cy.get('[data-qa="signup-button"]').click();

    cy.contains('Email Address already exist!').should('be.visible');
  });
});
