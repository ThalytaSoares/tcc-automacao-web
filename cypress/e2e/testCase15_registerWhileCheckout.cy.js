describe('Test Case 15 - Place Order: Login, Checkout and Payment', () => {
  it('Should login, add product to cart, checkout and complete payment', () => {

    // Acessa a página inicial
    cy.visit('/');

    // Faz login com credenciais válidas
    cy.contains('Signup / Login').click();
    cy.get('[data-qa="login-email"]').should('be.visible').type('thalyta8746572764@gmail.com');
    cy.get('[data-qa="login-password"]').type('123456');
    cy.get('[data-qa="login-button"]').click();

    // Verifica se login foi bem-sucedido
    cy.contains('Logged in as').should('contain', 'Thalyta');

    // Acessa página de produtos e adiciona um item ao carrinho
    cy.visit('/products');
    cy.contains('Add to cart').first().click();

    // Vai até o carrinho
    cy.contains('View Cart').click();

    // Valida o carrinho e vai para o checkout
    cy.url().should('include', '/view_cart');
    cy.contains('Proceed To Checkout').should('be.visible').click();

    // Avança para a tela de pagamento
    cy.contains('Place Order').should('be.visible').click();

    // Preenche os dados de pagamento
    cy.get('[data-qa="name-on-card"]').should('be.visible').type('Thalyta Soares');
    cy.get('[data-qa="card-number"]').type('4111111111111111'); // Visa genérico
    cy.get('[data-qa="cvc"]').type('123');
    cy.get('[data-qa="expiry-month"]').type('12');
    cy.get('[data-qa="expiry-year"]').type('2028');

    // Clica em "Pay and Confirm Order"
    cy.contains('Pay and Confirm Order').click();
    
     cy.wait(5000);

    // Verifica se o pedido foi confirmado (aceita variações de texto)
    cy.contains(/(Congratulations|Order Placed|Your order has been placed successfully)/i, { timeout: 10000 })
      .should('be.visible');
  });
});
