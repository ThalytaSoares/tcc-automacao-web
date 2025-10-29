describe('Test Case 4 - Logout User', () => {
  it('Should logout successfully', () => {
    cy.visit('/');
    cy.contains('Signup / Login').click();
    cy.get('[data-qa="login-email"]').type('thalyta8746572764@gmail.com');
    cy.get('[data-qa="login-password"]').type('123456');
    cy.get('[data-qa="login-button"]').click();

    cy.contains('Logged in as').should('be.visible');
    cy.contains('Logout').click();
    cy.url().should('include', 'login');
  });
});
