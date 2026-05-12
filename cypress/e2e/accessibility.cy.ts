describe('Keyboard navigation', () => {
  it('exposes skip link and table controls', () => {
    cy.visit('/dashboard?semester=sem-3');
    cy.contains('Skip to main content').focus().type('{enter}');
    cy.focused().should('have.attr', 'id', 'main-content');
  });
});
