describe('Error handling', () => {
  it('shows retry on API failure scenario', () => {
    cy.visit('/dashboard?semester=sem-3', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('mock-api-scenario', 'network');
      },
    });
    cy.get('[role="alert"]').should('contain', 'Unable to load results');
  });
});
