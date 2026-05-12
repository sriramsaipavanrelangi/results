describe('Student results dashboard', () => {
  it('loads and displays semester results', () => {
    cy.visit('/dashboard?semester=sem-3');
    cy.contains('h1', 'Student Results').should('be.visible');
    cy.get('table').should('be.visible');
  });
});
