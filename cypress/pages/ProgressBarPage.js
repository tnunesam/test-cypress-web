class ProgressBarPage {
  visitar() {
    cy.visit('https://demoqa.com');
    cy.contains('Widgets').click();
    cy.contains('Progress Bar').click();
  }

  iniciarEPararAntes25() {
    cy.get('#startStopButton').click();
    cy.wait(500);
    cy.get('#startStopButton').click(); // Parar
  }

  validarMenorOuIgual25() {
    cy.get('#progressBar').invoke('text').then(text => {
      const valor = parseInt(text.replace('%', ''));
      expect(valor).to.be.lte(25);
    });
  }

  completarEReiniciar() {
    cy.get('#startStopButton').click();
    cy.get('#resetButton', { timeout: 15000 }).should('be.visible').click();
  }

  validarReset() {
    cy.get('#progressBar').should('contain.text', '0%');
  }
}

export default new ProgressBarPage();