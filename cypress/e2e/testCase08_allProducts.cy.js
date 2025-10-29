describe('Test Case 8 - Verify All Products and Product Detail Page', () => {
  it('Should open product list and view detail', () => {
    cy.visit('/');
    cy.contains('Products').click();

    cy.url().should('include', '/products');
    cy.get('.features_items').should('be.visible');
    cy.contains('View Product').first().click();

    cy.get('.product-information').should('be.visible');
  });
});
