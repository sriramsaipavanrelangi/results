describe('Semester selection', () => {
  it('updates results after selecting a semester', () => {
    cy.visit('/dashboard?semester=sem-3');
    cy.get('#semester-select').select('sem-2');
    cy.contains('Applied Physics').should('be.visible');
  });
});
