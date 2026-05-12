describe('Dark mode', () => {
  it('toggles theme preference', () => {
    cy.visit('/dashboard');
    cy.get('button[aria-label="Toggle dark mode"]').click();
    cy.get('html').should('have.class', 'dark');
  });
});
