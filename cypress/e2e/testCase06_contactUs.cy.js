describe('Test Case 6 - Contact Us Form', () => {
  it('Should send message successfully', () => {
    cy.visit('/');
    cy.contains('Contact us').click();

    cy.get('[data-qa="name"]').type('Thalyta');
    cy.get('[data-qa="email"]').type('thalyta@test.com');
    cy.get('[data-qa="subject"]').type('Dúvida sobre o produto');
    cy.get('[data-qa="message"]').type('Gostaria de saber mais sobre a disponibilidade.');

    cy.get('[data-qa="submit-button"]').click();
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Success! Your details have been submitted successfully.');
    });
  });
});
