describe('Test Case 3 - Login User with incorrect email and password', () => {
  it('Should display error message', () => {
    cy.visit('/');
    cy.contains('Signup / Login').click();

    cy.get('[data-qa="login-email"]').type('thalyta8746572764@gmail.com');
    cy.get('[data-qa="login-password"]').type('1234');
    cy.get('[data-qa="login-button"]').click();

    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});
