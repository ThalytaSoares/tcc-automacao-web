describe('Test Case 9 - Search Product', () => {
  it('Should return results for searched product', () => {
    cy.visit('/products');
    cy.get('#search_product').type('dress');
    cy.get('#submit_search').click();

    cy.contains('Searched Products').should('be.visible');
    cy.get('.productinfo').should('have.length.greaterThan', 0);
  });
});
