describe('Test Case 10 - Verify Subscription in Home Page', () => {
  it('Should subscribe successfully', () => {
    cy.visit('/');
    cy.scrollTo('bottom');

    cy.contains('Subscription').should('be.visible');
    cy.get('#susbscribe_email').type(`user${Date.now()}@test.com`);
    cy.get('#subscribe').click();

    cy.contains('You have been successfully subscribed!').should('be.visible');
  });
});
